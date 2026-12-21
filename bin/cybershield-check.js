#!/usr/bin/env node
// cybershield-check — defensive security checks from your terminal.
// Zero dependencies, local-first. Exit codes: 0 ok, 1 findings, 2 usage error.
import { readFile, readdir, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { gradeHeaders, parseHeadersText, fixSnippetBlocks } from "../lib/headers.js";
import { analyzePhishing } from "../lib/phishing.js";
import { scanText, SECRET_GUIDANCE } from "../lib/secrets.js";
import { validateSecurityTxt, generateSecurityTxt } from "../lib/securitytxt.js";
import { generatePassword, checkPassword } from "../lib/password.js";
import { hashData } from "../lib/hash.js";
import { analyzeEmailHeaders } from "../lib/email.js";
import { analyzeLogs } from "../lib/logs.js";

const VERSION = "1.0.5";

const HELP = `cybershield-check v${VERSION} — defensive security toolkit CLI
Local-first, zero dependencies, zero telemetry. Web version (offline PWA):
  https://aselhus53-art.github.io/cybershield-ai/

Usage: cybershield-check <command> [options] [--json]

Commands:
  headers <url>                 Grade a site's security response headers
  headers --file <headers.txt>  Grade headers from a file (offline)
  phishing <text-or-url>        Heuristic phishing risk score (0-100)
  phishing --file <msg.txt>     Score a saved message/URL from a file
  secrets <path...>             Scan files/directories for exposed secrets
  securitytxt <url>             Validate a site's security.txt (RFC 9116)
  securitytxt --file <file>     Validate a local security.txt
  securitytxt generate --contact <uri> [--expires <date>] [--encryption <url>]
                       [--languages "en, nl"] [--canonical <url>] [--policy <url>]
  password --generate [--length 20] [--no-symbols]
  password --check              Read a password from stdin and rate it (never echoed)
  hash <text> [--algo sha256|sha384|sha512]
  hash --file <path> [--algo ...]
  email --file <headers.txt>    Check SPF/DKIM/DMARC + From/Return-Path alignment
  logs --file <log.txt>         Triage logs with MITRE ATT&CK tags

Global options:
  --json        Machine-readable JSON output
  --help, -h    Show help (per command: cybershield-check <command> --help)
  --version     Print version

Exit codes: 0 = ok, 1 = findings above threshold / validation failed, 2 = usage error

Examples:
  npx cybershield-check headers https://example.org
  npx cybershield-check phishing "URGENT verify your account: http://paypa1-secure.example.xyz/login"
  npx cybershield-check secrets ./src
  npx cybershield-check securitytxt https://example.org
  npx cybershield-check password --generate --length 24
`;

const COMMAND_HELP = {
  headers: "Usage: cybershield-check headers <url> | --file <headers.txt> [--json]\nGrades CSP, HSTS, X-Content-Type-Options, framing, Referrer-Policy,\nPermissions-Policy (+ cross-origin isolation bonus). Exit 1 if score < 60.",
  phishing: "Usage: cybershield-check phishing <text-or-url> | --file <file> [--json]\nDeterministic heuristic score 0-100. Exit 1 if score >= 50.",
  secrets: "Usage: cybershield-check secrets <path...> [--json]\nScans files/directories (skips node_modules, .git, binaries, files > 1 MB).\nValues are masked in output. Files > 1 MB are reported as skipped (never silently treated as clean). Exit 1 if any secret is found or any file was skipped.",
  securitytxt: "Usage: cybershield-check securitytxt <url> | --file <file> [--json]\n       cybershield-check securitytxt generate --contact <uri> [--expires <date>]\n         [--encryption <url>] [--languages \"en, nl\"] [--canonical <url>] [--policy <url>]\nValidates/generates RFC 9116 security.txt. Exit 1 if invalid/expired.",
  password: "Usage: cybershield-check password --generate [--length 20] [--no-symbols] [--json]\n       echo -n 'my password' | cybershield-check password --check [--json]\n--check reads stdin and never echoes the password. Exit 1 if entropy < 40 bits.",
  hash: "Usage: cybershield-check hash <text> [--algo sha256|sha384|sha512] [--json]\n       cybershield-check hash --file <path> [--algo ...] [--json]",
  email: "Usage: cybershield-check email --file <headers.txt> [--json]\nParses Authentication-Results (SPF/DKIM/DMARC) and From/Return-Path alignment.\nExit 1 on any failure.",
  logs: "Usage: cybershield-check logs --file <log.txt> [--json]\nClassifies events with MITRE ATT&CK tags (T1110, T1078, T1136, T1059.001,\nT1562.001, T1041, ...). Exit 1 if severity is HIGH or CRITICAL.",
};

function parseArgs(argv) {
  const positional = [];
  const flags = {};
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--json") flags.json = true;
    else if (arg === "--help" || arg === "-h") flags.help = true;
    else if (arg === "--version" || arg === "-v") flags.version = true;
    else if (arg.startsWith("--")) {
      const [name, inline] = arg.slice(2).split("=", 2);
      if (inline !== undefined) flags[name] = inline;
      else if (i + 1 < argv.length && !argv[i + 1].startsWith("--") && needsValue(name)) flags[name] = argv[++i];
      else flags[name] = true;
    } else positional.push(arg);
  }
  return { positional, flags };
}
const VALUE_FLAGS = new Set(["file", "algo", "length", "contact", "expires", "encryption", "languages", "canonical", "policy"]);
function needsValue(name) { return VALUE_FLAGS.has(name); }

function out(flags, data, human) {
  if (flags.json) console.log(JSON.stringify(data, null, 2));
  else console.log(human);
}
function usageError(message) {
  console.error(`Error: ${message}\nRun "cybershield-check --help" for usage.`);
  process.exit(2);
}

async function fetchWithTimeout(url, options = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    return await fetch(url, { redirect: "follow", ...options, signal: controller.signal,
      headers: { "user-agent": `cybershield-check/${VERSION}` } });
  } finally { clearTimeout(timer); }
}

async function readStdin() {
  const chunks = [];
  for await (const chunk of process.stdin) chunks.push(chunk);
  return Buffer.concat(chunks).toString("utf8");
}

// ---------------- commands ----------------

async function cmdHeaders({ positional, flags }) {
  let headersObj, source;
  if (flags.file) {
    source = flags.file;
    headersObj = parseHeadersText(await readFile(flags.file, "utf8"));
  } else if (positional[0]) {
    source = positional[0];
    const url = /^https?:\/\//i.test(source) ? source : `https://${source}`;
    let parsed;
    try { parsed = new URL(url); } catch { usageError(`invalid URL: "${source}" — expected e.g. https://example.org`); }
    if (!/^https?:$/.test(parsed.protocol) || !parsed.hostname.includes("."))
      usageError(`invalid URL: "${source}" — expected e.g. https://example.org`);
    let res;
    try { res = await fetchWithTimeout(url); }
    catch (e) { usageError(`could not fetch ${url} (${e.name === "AbortError" ? "timed out after 15s" : e.message}). Check the URL and your network connection.`); }
    headersObj = {};
    res.headers.forEach((v, k) => { headersObj[k] = v; });
    source = `${url} (HTTP ${res.status})`;
    await res.body?.cancel().catch(() => {});
  } else usageError("headers needs a <url> or --file <headers.txt>");

  const result = gradeHeaders(headersObj);
  const snippets = fixSnippetBlocks(result.fixSnippets);
  const human = [
    `Security headers for ${source}`,
    `Score: ${result.score}/100  Grade: ${result.grade}`,
    "",
    ...result.findings.map((f) => `  [${f.status.toUpperCase().padEnd(13)}] ${f.header} (+${f.points}) — ${f.message}`),
    ...(result.fixSnippets.length
      ? ["", "Fix snippets (generic):", ...result.fixSnippets.map((l) => `  ${l}`),
         "", "Nginx:", ...snippets.nginx.split("\n").map((l) => `  ${l}`)]
      : ["", "No fixes needed. Nice work."]),
  ].join("\n");
  out(flags, { command: "headers", source, ...result, fixSnippetBlocks: snippets }, human);
  process.exit(result.score < 60 ? 1 : 0);
}

async function cmdPhishing({ positional, flags }) {
  const text = flags.file ? await readFile(flags.file, "utf8") : positional.join(" ");
  if (!text.trim()) usageError("phishing needs <text-or-url> or --file <file>");
  const result = analyzePhishing(text);
  const human = [
    `Phishing risk: ${result.score}/100 (${result.severity})`,
    ...(result.urls.length ? [`URLs found: ${result.urls.join(", ")}`] : []),
    "",
    ...(result.findings.length
      ? result.findings.map((f) => `  [+${String(f.points).padStart(2)}] ${f.message}`)
      : ["  No signals detected."]),
    "",
    "Next steps:",
    ...result.nextSteps.map((s) => `  - ${s}`),
  ].join("\n");
  out(flags, { command: "phishing", ...result }, human);
  process.exit(result.score >= 50 ? 1 : 0);
}

const SKIP_DIRS = new Set(["node_modules", ".git", ".hg", ".svn", "dist", "build", "coverage", "vendor"]);
const BINARY_EXT = new Set([".png", ".jpg", ".jpeg", ".gif", ".webp", ".ico", ".pdf", ".zip", ".gz", ".tgz", ".exe", ".dll", ".so", ".dylib", ".woff", ".woff2", ".ttf", ".mp3", ".mp4", ".bin", ".class", ".jar"]);

async function collectFiles(target, acc, skipped) {
  const st = await stat(target);
  if (st.isDirectory()) {
    for (const entry of await readdir(target)) {
      if (SKIP_DIRS.has(entry)) continue;
      await collectFiles(path.join(target, entry), acc, skipped);
    }
  } else if (st.isFile()) {
    if (BINARY_EXT.has(path.extname(target).toLowerCase())) return; // binary by extension: not a secret-bearing text file
    if (st.size > 1024 * 1024) {
      skipped.push({ file: target, size: st.size, reason: `file larger than 1 MB (${(st.size / 1048576).toFixed(1)} MB) — not scanned` });
      return;
    }
    acc.push(target);
  }
}

async function cmdSecrets({ positional, flags }) {
  if (!positional.length) usageError("secrets needs at least one <path>");
  const files = [];
  const skipped = [];
  for (const target of positional) {
    if (!existsSync(target)) usageError(`path not found: ${target}`);
    await collectFiles(target, files, skipped);
  }
  const findings = [];
  let scanned = 0;
  for (const file of files) {
    const buf = await readFile(file);
    if (buf.includes(0)) continue; // binary
    scanned++;
    findings.push(...scanText(buf.toString("utf8"), file));
  }
  const skipLines = skipped.length
    ? ["", `WARNING: ${skipped.length} file(s) were SKIPPED and NOT scanned (result is not a clean bill of health):`,
       ...skipped.map((k) => `  [SKIPPED] ${k.file} — ${k.reason}`)]
    : [];
  const human = (findings.length
    ? [
        `Found ${findings.length} potential secret(s) in ${scanned} scanned file(s):`,
        ...findings.map((f) => `  [${f.severity}] ${f.file}:${f.line} ${f.type} — ${f.masked}`),
        "",
        ...SECRET_GUIDANCE.map((g) => `  - ${g}`),
      ]
    : [`No exposed secrets found in ${scanned} scanned file(s).`]
  ).concat(skipLines).join("\n");
  out(flags, { command: "secrets", scannedFiles: scanned, skippedFiles: skipped, findings, guidance: SECRET_GUIDANCE }, human);
  process.exit(findings.length || skipped.length ? 1 : 0);
}

async function cmdSecurityTxt({ positional, flags }) {
  if (positional[0] === "generate") {
    if (!flags.contact) usageError("securitytxt generate needs --contact <uri>");
    let content;
    try {
      content = generateSecurityTxt({
        contact: flags.contact, expires: flags.expires, encryption: flags.encryption,
        languages: flags.languages, canonical: flags.canonical, policy: flags.policy,
      });
    } catch (e) { usageError(e.message); }
    out(flags, { command: "securitytxt generate", content }, content.trimEnd());
    return;
  }
  let text, source;
  if (flags.file) {
    source = flags.file;
    text = await readFile(flags.file, "utf8");
  } else if (positional[0]) {
    let url = /^https?:\/\//i.test(positional[0]) ? positional[0] : `https://${positional[0]}`;
    if (!/security\.txt$/i.test(url)) url = url.replace(/\/?$/, "/.well-known/security.txt");
    source = url;
    let res = await fetchWithTimeout(url);
    if (!res.ok && url.includes("/.well-known/")) {
      const fallback = url.replace("/.well-known/security.txt", "/security.txt");
      const res2 = await fetchWithTimeout(fallback);
      if (res2.ok) { res = res2; source = fallback; }
    }
    if (!res.ok) {
      out(flags, { command: "securitytxt", source, valid: false, errors: [`HTTP ${res.status} fetching ${source}`] },
        `No security.txt found at ${source} (HTTP ${res.status}).`);
      process.exit(1);
    }
    text = await res.text();
  } else usageError("securitytxt needs a <url>, --file <file>, or the generate subcommand");

  const result = validateSecurityTxt(text);
  const human = [
    `security.txt for ${source}`,
    `Valid: ${result.valid ? "yes" : "NO"}  Score: ${result.score}/100  Grade: ${result.grade}`,
    ...result.errors.map((e) => `  [ERROR] ${e}`),
    ...result.warnings.map((w) => `  [warn]  ${w}`),
    ...(result.expires ? [`  Expires: ${result.expires}`] : []),
  ].join("\n");
  out(flags, { command: "securitytxt", source, ...result }, human);
  process.exit(result.valid ? 0 : 1);
}

async function cmdPassword({ flags }) {
  if (flags.generate) {
    const length = flags.length !== undefined ? Number(flags.length) : 20;
    let result;
    try { result = generatePassword({ length, symbols: !flags["no-symbols"] }); }
    catch (e) { usageError(e.message); }
    out(flags, { command: "password generate", ...result },
      `${result.password}\n(length ${result.length}, ~${result.entropyBits} bits of entropy)`);
    return;
  }
  if (flags.check) {
    const input = await readStdin();
    const password = input.replace(/\r?\n$/, "");
    const result = checkPassword(password);
    const human = [
      `Password strength: ${result.label} (score ${result.score}/100, ~${result.entropyBits} bits entropy, length ${result.length})`,
      ...result.feedback.map((f) => `  - ${f}`),
    ].join("\n");
    out(flags, { command: "password check", ...result }, human);
    process.exit(result.entropyBits < 40 ? 1 : 0);
  }
  usageError("password needs --generate or --check");
}

async function cmdHash({ positional, flags }) {
  const algo = flags.algo || "sha256";
  let data, source;
  if (flags.file) { data = await readFile(flags.file); source = flags.file; }
  else if (positional.length) { data = positional.join(" "); source = "text input"; }
  else usageError("hash needs <text> or --file <path>");
  let result;
  try { result = hashData(data, algo); } catch (e) { usageError(e.message); }
  out(flags, { command: "hash", source, ...result }, `${result.digest}  (${result.algo}, ${source})`);
}

async function cmdEmail({ flags }) {
  if (!flags.file) usageError("email needs --file <headers.txt>");
  const result = analyzeEmailHeaders(await readFile(flags.file, "utf8"));
  const human = [
    `Email authentication verdict: ${result.verdict}`,
    `  SPF: ${result.spf ?? "unknown"}  DKIM: ${result.dkim ?? "unknown"}  DMARC: ${result.dmarc ?? "unknown"}`,
    ...result.findings.map((f) => `  [${f.status.toUpperCase()}] ${f.check}: ${f.message}${f.fix ? `\n         Fix: ${f.fix}` : ""}`),
  ].join("\n");
  out(flags, { command: "email", source: flags.file, ...result }, human);
  process.exit(result.findings.some((f) => f.status === "fail") ? 1 : 0);
}

async function cmdLogs({ flags }) {
  if (!flags.file) usageError("logs needs --file <log.txt>");
  const result = analyzeLogs(await readFile(flags.file, "utf8"));
  const human = [
    `Log triage: ${result.eventCount} event(s) in ${result.totalLines} line(s) — severity ${result.severity}`,
    ...(Object.keys(result.byTechnique).length
      ? [`  Techniques: ${Object.entries(result.byTechnique).map(([k, v]) => `${k} x${v}`).join(", ")}`] : []),
    ...result.events.map((e) => `  [${e.severity}] line ${e.line} ${e.technique} ${e.name}: ${e.excerpt}`),
    ...result.notes.map((n) => `  Note: ${n}`),
  ].join("\n");
  out(flags, { command: "logs", source: flags.file, ...result }, human);
  process.exit(["HIGH", "CRITICAL"].includes(result.severity) ? 1 : 0);
}

// ---------------- main ----------------

const [command, ...rest] = process.argv.slice(2);
const parsed = parseArgs(rest);

if (!command || command === "--help" || command === "-h" || command === "help") {
  console.log(HELP);
  process.exit(command ? 0 : 2);
}
if (command === "--version" || command === "-v" || command === "version") {
  console.log(VERSION);
  process.exit(0);
}

const COMMANDS = {
  headers: cmdHeaders, phishing: cmdPhishing, secrets: cmdSecrets,
  securitytxt: cmdSecurityTxt, password: cmdPassword, hash: cmdHash,
  email: cmdEmail, logs: cmdLogs,
};

if (!COMMANDS[command]) usageError(`unknown command "${command}"`);
if (parsed.flags.help) { console.log(COMMAND_HELP[command]); process.exit(0); }
if (parsed.flags.version) { console.log(VERSION); process.exit(0); }

COMMANDS[command](parsed).catch((err) => {
  console.error(`Error: ${err.message}`);
  process.exit(2);
});
