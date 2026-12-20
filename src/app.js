import {
  SAMPLES,
  analyzePhishing,
  analyzeHeaders,
  analyzeLogs,
  scanSecrets,
  scorePassword,
  analyzeEmailHeaders,
  validateSecurityTxt,
  generateSecurityTxt,
  defaultSecurityExpires,
  answerQuestion,
  logsToJson,
  logsToMarkdown
} from "./analyzers.js";
import { LANGS, I18N, translate } from "./i18n.js";

const STORAGE_KEY = "cybershield-ai-ui-v2";
const TABS = ["assistant", "phishing", "headers", "email", "logs", "secrets", "securitytxt", "about"];

const state = {
  lang: "en",
  tab: "assistant",
  chat: [],
  phishInput: "",
  headersInput: "",
  emailInput: "",
  logsInput: "",
  secretsInput: "",
  stxtInput: "",
  stxtMode: "validate",
  lastPhish: null,
  lastHeaders: null,
  lastEmail: null,
  lastLogs: null,
  lastSecrets: null,
  lastPassword: null,
  lastStxt: null,
  generatedStxt: "",
  empty: { phish: null, headers: null, email: null, logs: null, secrets: null, password: null, stxt: null }
};

function t(key) {
  return translate(state.lang, key);
}

function $(id) {
  return document.getElementById(id);
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function paintMeter(root, score) {
  const span = root && root.querySelector(".meter > span");
  if (span) span.style.width = clamp(score, 0, 100) + "%";
}

function saveUi() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      lang: state.lang,
      tab: state.tab,
      chat: state.chat.slice(-40),
      phishInput: state.phishInput,
      headersInput: state.headersInput,
      logsInput: state.logsInput
    }));
  } catch {
    /* storage may be blocked */
  }
}

function loadUi() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const data = JSON.parse(raw);
    if (LANGS.indexOf(data.lang) !== -1) state.lang = data.lang;
    if (TABS.indexOf(data.tab) !== -1) state.tab = data.tab;
    if (Array.isArray(data.chat)) state.chat = data.chat.slice(-40);
    if (typeof data.phishInput === "string") state.phishInput = data.phishInput;
    if (typeof data.headersInput === "string") state.headersInput = data.headersInput;
    if (typeof data.logsInput === "string") state.logsInput = data.logsInput;
  } catch {
    /* ignore corrupt storage */
  }
}

function applyI18n() {
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.getAttribute("data-i18n"));
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
  });
  document.querySelectorAll(".lang-switch [data-lang]").forEach((btn) => {
    btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === state.lang ? "true" : "false");
  });
  const toggle = $("password-toggle");
  if (toggle) {
    toggle.textContent = $("password-input").type === "password" ? t("showPassword") : t("hidePassword");
  }
  renderChips();
  renderChat();
  if (state.lastPhish) renderPhish(state.lastPhish);
  else if (state.empty.phish) $("phish-results").innerHTML = '<p class="empty">' + escapeHtml(t(state.empty.phish)) + "</p>";
  if (state.lastHeaders) renderHeaders(state.lastHeaders);
  else if (state.empty.headers) $("headers-results").innerHTML = '<p class="empty">' + escapeHtml(t(state.empty.headers)) + "</p>";
  if (state.lastEmail) renderEmail(state.lastEmail);
  else if (state.empty.email) $("email-results").innerHTML = '<p class="empty">' + escapeHtml(t(state.empty.email)) + "</p>";
  if (state.lastLogs) renderLogs(state.lastLogs);
  else if (state.empty.logs) $("logs-results").innerHTML = '<p class="empty">' + escapeHtml(t(state.empty.logs)) + "</p>";
  if (state.lastSecrets) renderSecrets(state.lastSecrets);
  else if (state.empty.secrets) $("secrets-results").innerHTML = '<p class="empty">' + escapeHtml(t(state.empty.secrets)) + "</p>";
  if (state.lastPassword) renderPassword(state.lastPassword);
  else if (state.empty.password) $("password-results").innerHTML = '<p class="empty">' + escapeHtml(t(state.empty.password)) + "</p>";
  if (state.lastStxt) renderStxt(state.lastStxt);
  else if (state.empty.stxt) $("stxt-results").innerHTML = '<p class="empty">' + escapeHtml(t(state.empty.stxt)) + "</p>";
}

function setTab(tab) {
  if (TABS.indexOf(tab) === -1) tab = "assistant";
  state.tab = tab;
  TABS.forEach((name) => {
    const btn = $("tab-" + name);
    const panel = $("panel-" + name);
    const on = name === tab;
    btn.setAttribute("aria-selected", on ? "true" : "false");
    btn.setAttribute("tabindex", on ? "0" : "-1");
    panel.classList.toggle("is-active", on);
    if (on) panel.removeAttribute("hidden");
    else panel.setAttribute("hidden", "");
  });
  saveUi();
}

function renderChips() {
  const chips = [
    ["chipOwasp", "qOwasp"],
    ["chipPhish", "qPhish"],
    ["chipIr", "qIr"],
    ["chipLinux", "qLinux"],
    ["chipMfa", "qMfa"],
    ["chipSoc", "qSoc"]
  ];
  $("quick-chips").innerHTML = chips.map((pair) => {
    return '<button type="button" class="chip" data-question="' + escapeHtml(t(pair[1])) + '">' + escapeHtml(t(pair[0])) + "</button>";
  }).join("");
}

function renderChat() {
  const log = $("chat-log");
  if (!state.chat.length) {
    log.innerHTML = '<p class="empty">' + escapeHtml(t("welcome")) + "</p>";
    return;
  }
  log.innerHTML = state.chat.map((msg) => {
    const cls = msg.role === "user" ? "user" : (msg.refuse ? "bot refuse" : "bot");
    const who = msg.role === "user" ? t("you") : t("assistant");
    return '<div class="bubble ' + cls + '" dir="auto"><span class="who">' + escapeHtml(who) + "</span>" + escapeHtml(chatText(msg)) + "</div>";
  }).join("");
  log.scrollTop = log.scrollHeight;
}

function chatText(msg) {
  if (!msg || msg.role === "user") return msg && msg.text ? msg.text : "";
  if (msg.refuse) return t("refuseTitle") + "\n" + t("refuseBody");
  if (msg.empty) return t("emptyChat");
  if (msg.fallback) return t("fallback");
  if (msg.topicId) {
    const reply = answerQuestion(msg.query || "", state.lang);
    if (reply.text) return reply.text;
  }
  return msg.text || "";
}

function sendChat(text) {
  const q = String(text || "").trim();
  if (!q) return;
  const reply = answerQuestion(q, state.lang);
  state.chat.push({ role: "user", text: q });
  state.chat.push({
    role: "bot",
    query: q,
    text: reply.text,
    refuse: reply.refuse,
    empty: reply.empty,
    fallback: reply.fallback,
    topicId: reply.topicId
  });
  $("chat-input").value = "";
  renderChat();
  saveUi();
}

function scoreCard(score, level, extra) {
  return (
    '<div class="score-card"><div class="score-top"><div><div class="hint">' +
    escapeHtml(t("riskScore")) +
    '</div><div class="score-value">' +
    escapeHtml(String(score)) +
    '/100</div></div><span class="badge ' +
    escapeHtml(level) +
    '">' +
    escapeHtml(t(level)) +
    '</span></div><div class="meter" aria-hidden="true"><span></span></div>' +
    (extra || "") +
    "</div>"
  );
}

function standardsBlock(result) {
  if (!result || !result.standards) return "";
  let html = '<div class="grade-grid"><strong>' + escapeHtml(t("standardsMap")) + "</strong>";
  html += result.standards.map((row) => {
    return '<div class="grade-row"><div><strong>' + escapeHtml(t(row.id)) + "</strong><p>" + escapeHtml(row.source) + '</p></div><span class="badge ' + escapeHtml(row.status) + '">' + escapeHtml(t(row.status) || row.status) + "</span></div>";
  }).join("");
  if (result.standardsNote) html += '<p class="hint">' + escapeHtml(t(result.standardsNote)) + "</p>";
  html += "</div>";
  return html;
}

function renderPhish(result) {
  let html = scoreCard(result.score, result.level);
  html += '<div class="flag-list"><strong>' + escapeHtml(t("flags")) + "</strong>";
  if (!result.flags.length) html += '<p class="empty">' + escapeHtml(t("noFlags")) + "</p>";
  else {
    html += "<ul>" + result.flags.map((flag) => {
      return '<li class="flag-item"><span class="badge ' + escapeHtml(flag.severity) + '">' + escapeHtml(t(flag.severity)) + "</span> <strong>" + escapeHtml(t(flag.key)) + "</strong> " + escapeHtml(flag.detail) + "</li>";
    }).join("") + "</ul>";
  }
  html += "</div>";
  if (result.urls.length) {
    html += '<div class="extract"><strong>' + escapeHtml(t("extracted")) + "</strong><ul>" + result.urls.map((u) => "<li>" + escapeHtml(u) + "</li>").join("") + "</ul></div>";
  }
  html += '<div class="steps"><strong>' + escapeHtml(t("steps")) + "</strong><ol>" + result.steps.map((key) => "<li>" + escapeHtml(t(key)) + "</li>").join("") + "</ol></div>";
  $("phish-results").innerHTML = html;
  paintMeter($("phish-results"), result.score);
}

function snippetBlock(titleKey, code) {
  return (
    '<div class="snippet"><div class="snippet-head"><strong>' +
    escapeHtml(t(titleKey)) +
    '</strong><button type="button" class="btn" data-copy="' +
    escapeHtml(code) +
    '">' +
    escapeHtml(t("copy")) +
    "</button></div><pre>" +
    escapeHtml(code) +
    "</pre></div>"
  );
}

function renderHeaders(result) {
  let html = '<div class="score-card"><div class="score-top"><div><div class="hint">' + escapeHtml(t("grade")) + '</div><div class="score-value">' + escapeHtml(result.grade) + '</div></div><span class="badge ' + (result.score >= 75 ? "low" : result.score >= 50 ? "medium" : "high") + '">' + escapeHtml(String(result.score)) + "/100</span></div></div>";
  html += '<div class="grade-grid">' + result.rows.map((row) => {
    return '<div class="grade-row"><div><strong>' + escapeHtml(t(row.name)) + "</strong><p>" + escapeHtml(t(row.note)) + (row.value ? " — " + escapeHtml(row.value) : "") + '</p></div><span class="badge ' + escapeHtml(row.status) + '">' + escapeHtml(t(row.status)) + "</span></div>";
  }).join("") + "</div>";
  html += standardsBlock(result);
  html += snippetBlock("nginx", result.snippets.nginx);
  html += snippetBlock("apache", result.snippets.apache);
  html += '<p class="hint">' + escapeHtml(t("cloudflareHint")) + "</p>";
  html += snippetBlock("cloudflare", result.snippets.cloudflare);
  $("headers-results").innerHTML = html;
}

function renderEmail(result) {
  let html = scoreCard(result.score, result.verdict, '<p class="hint">' + escapeHtml(t("verdict")) + ": " + escapeHtml(t(result.verdict)) + "</p>");
  html += '<div class="grade-grid"><strong>' + escapeHtml(t("authResults")) + "</strong>";
  [["stdSpf", result.auth.spf], ["stdDkim", result.auth.dkim], ["stdDmarc", result.auth.dmarc]].forEach((pair) => {
    html += '<div class="grade-row"><div><strong>' + escapeHtml(t(pair[0])) + "</strong></div><span class=\"badge " + escapeHtml(pair[1]) + "\">" + escapeHtml(t(pair[1]) || pair[1]) + "</span></div>";
  });
  html += "</div>";
  html += '<div class="extract"><strong>' + escapeHtml(t("alignment")) + "</strong><p>From: " + escapeHtml(result.from.email || "—") + "</p><p>Return-Path: " + escapeHtml(result.returnPath.email || "—") + "</p><p>Reply-To: " + escapeHtml(result.replyTo.email || "—") + "</p><p>DKIM d=: " + escapeHtml(result.dkim.domain || "—") + "</p><p>SPF: " + escapeHtml(result.alignment.spfAligned ? t("mailAligned") : t("mailNotAligned")) + " · DKIM: " + escapeHtml(result.alignment.dkimAligned ? t("mailAligned") : t("mailNotAligned")) + "</p></div>";
  if (result.hops.length) {
    html += '<div class="extract"><strong>' + escapeHtml(t("hopChain")) + "</strong><ol>" + result.hops.map((hop) => {
      return "<li>#" + hop.index + " from " + escapeHtml(hop.from || "—") + " by " + escapeHtml(hop.by || "—") + (hop.ip ? " [" + escapeHtml(hop.ip) + "]" : "") + (hop.date ? " · " + escapeHtml(hop.date) : "") + "</li>";
    }).join("") + "</ol></div>";
  }
  html += '<div class="flag-list"><strong>' + escapeHtml(t("flags")) + "</strong>";
  if (!result.flags.length) html += '<p class="empty">' + escapeHtml(t("noFlags")) + "</p>";
  else {
    html += "<ul>" + result.flags.map((flag) => {
      return '<li class="flag-item"><span class="badge ' + escapeHtml(flag.severity) + '">' + escapeHtml(t(flag.severity)) + "</span> <strong>" + escapeHtml(t(flag.key)) + "</strong> " + escapeHtml(flag.detail) + "</li>";
    }).join("") + "</ul>";
  }
  html += "</div>";
  html += standardsBlock(result);
  html += '<div class="steps"><strong>' + escapeHtml(t("steps")) + "</strong><ol>" + result.steps.map((key) => "<li>" + escapeHtml(t(key)) + "</li>").join("") + "</ol></div>";
  $("email-results").innerHTML = html;
  paintMeter($("email-results"), result.score);
}

function renderLogs(result) {
  let html = '<div class="score-card"><div class="score-top"><strong>' + escapeHtml(t("severity")) + '</strong><span class="badge ' + escapeHtml(result.severity) + '">' + escapeHtml(t(result.severity)) + "</span></div></div>";
  html += '<div class="flag-list"><strong>' + escapeHtml(t("flags")) + "</strong>";
  if (!result.flags.length) html += '<p class="empty">' + escapeHtml(t("noFlags")) + "</p>";
  else {
    html += "<ul>" + result.flags.map((flag) => {
      const sigma = flag.sigma ? " · " + flag.sigma.tags.join(", ") : "";
      return '<li class="flag-item"><span class="badge ' + escapeHtml(flag.severity) + '">' + escapeHtml(t(flag.severity)) + "</span> <strong>" + escapeHtml(t(flag.key)) + "</strong> ×" + escapeHtml(String(flag.count || 1)) + escapeHtml(sigma) + (flag.detail ? " — " + escapeHtml(flag.detail) : "") + "</li>";
    }).join("") + "</ul>";
  }
  html += "</div>";
  html += '<div class="extract"><strong>' + escapeHtml(t("uniqueIps")) + "</strong><p>" + escapeHtml(result.ips.join(", ") || "—") + "</p><strong>" + escapeHtml(t("uniquePaths")) + "</strong><p>" + escapeHtml(result.paths.join(", ") || "—") + "</p></div>";
  if (result.hits.length) {
    html += '<div class="extract"><strong>' + escapeHtml(t("matches")) + "</strong><ul>" + result.hits.map((hit) => {
      return "<li>" + escapeHtml(t(hit.key)) + " · " + escapeHtml(t("lineLabel")) + " " + escapeHtml(String(hit.line)) + ": <span class=\"mono-block\">" + escapeHtml(hit.text) + "</span></li>";
    }).join("") + "</ul></div>";
  }
  html += '<div class="steps"><strong>' + escapeHtml(t("steps")) + "</strong><ol>" + result.steps.map((key) => "<li>" + escapeHtml(t(key)) + "</li>").join("") + "</ol></div>";
  $("logs-results").innerHTML = html;
}

function renderSecrets(result) {
  let html = '<div class="flag-list"><strong>' + escapeHtml(t("secretsFound")) + "</strong>";
  if (!result.findings.length) html += '<p class="empty">' + escapeHtml(t("noSecrets")) + "</p>";
  else {
    html += "<ul>" + result.findings.map((item) => {
      return "<li><strong>" + escapeHtml(t(item.key)) + "</strong> " + escapeHtml(item.preview) + " — " + escapeHtml(t("redacted")) + "</li>";
    }).join("") + "</ul>";
  }
  html += "</div>";
  if (result.steps.length) {
    html += '<div class="steps"><strong>' + escapeHtml(t("steps")) + "</strong><ol>" + result.steps.map((key) => "<li>" + escapeHtml(t(key)) + "</li>").join("") + "</ol></div>";
  }
  $("secrets-results").innerHTML = html;
}

function renderPassword(result) {
  let html = '<div class="score-card"><div class="score-top"><div><div class="hint">' + escapeHtml(t("strength")) + '</div><div class="score-value">' + escapeHtml(t(result.strength)) + '</div></div><span class="badge ' + (result.strength === "weak" ? "high" : result.strength === "fair" ? "medium" : "low") + '">' + escapeHtml(String(result.entropy)) + " " + escapeHtml(t("bits")) + "</span></div><p>" + escapeHtml(t("entropy")) + ": " + escapeHtml(String(result.entropy)) + " " + escapeHtml(t("bits")) + "</p></div>";
  html += '<div class="steps"><ol>' + result.notes.map((key) => "<li>" + escapeHtml(t(key)) + "</li>").join("") + "</ol></div>";
  $("password-results").innerHTML = html;
}

function renderStxt(result) {
  const level = result.verdict === "pass" ? "low" : result.verdict === "warn" ? "medium" : "high";
  let html = '<div class="score-card"><div class="score-top"><strong>' + escapeHtml(t("verdict")) + '</strong><span class="badge ' + escapeHtml(result.verdict) + '">' + escapeHtml(t(result.verdict)) + "</span></div><p>" + escapeHtml(String(result.fail)) + " fail · " + escapeHtml(String(result.warn)) + " warn</p></div>";
  html += '<div class="flag-list"><strong>' + escapeHtml(t("flags")) + "</strong><ul>" + result.findings.map((item) => {
    return '<li class="flag-item"><span class="badge ' + escapeHtml(item.status) + '">' + escapeHtml(t(item.status)) + "</span> <strong>" + escapeHtml(t(item.key)) + "</strong> " + escapeHtml(item.detail) + "</li>";
  }).join("") + "</ul></div>";
  html += standardsBlock(result);
  if (state.generatedStxt) html += snippetBlock("stxtTitle", state.generatedStxt);
  $("stxt-results").innerHTML = html;
  void level;
}

function downloadBlob(filename, content, type) {
  const blob = new Blob([content], { type: type || "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function buildReportObject() {
  return {
    title: t("reportTitle"),
    language: state.lang,
    generated: new Date().toISOString(),
    author: "Aseel Al-Rusabi, Gouda, Netherlands",
    privacy: "zero-telemetry; connect-src none; analysis stays in the browser",
    chat: state.chat,
    phish: state.lastPhish,
    headers: state.lastHeaders,
    email: state.lastEmail,
    logs: state.lastLogs,
    secrets: state.lastSecrets,
    password: state.lastPassword ? { strength: state.lastPassword.strength, entropy: state.lastPassword.entropy } : null,
    securityTxt: state.lastStxt
  };
}

function downloadMarkdownReport() {
  const lines = [];
  lines.push("# " + t("reportTitle"));
  lines.push("");
  lines.push("- Language: " + state.lang);
  lines.push("- Generated: " + new Date().toISOString());
  lines.push("- Author: Aseel Al-Rusabi, Gouda, Netherlands");
  lines.push("- Privacy: zero-telemetry, connect-src 'none'");
  lines.push("");
  let any = false;
  if (state.chat.length) {
    any = true;
    lines.push("## " + t("reportChat"));
    state.chat.forEach((msg) => {
      lines.push("- **" + (msg.role === "user" ? t("you") : t("assistant")) + ":** " + msg.text.replace(/\n/g, " "));
    });
    lines.push("");
  }
  if (state.lastPhish) {
    any = true;
    lines.push("## " + t("reportPhish"));
    lines.push("- Score: " + state.lastPhish.score + "/100 (" + state.lastPhish.level + ")");
    state.lastPhish.flags.forEach((flag) => lines.push("- " + t(flag.key) + (flag.detail ? ": " + flag.detail : "")));
    lines.push("");
  }
  if (state.lastHeaders) {
    any = true;
    lines.push("## " + t("reportHeaders"));
    lines.push("- Grade: " + state.lastHeaders.grade + " (" + state.lastHeaders.score + "/100)");
    state.lastHeaders.rows.forEach((row) => lines.push("- " + t(row.name) + ": " + row.status));
    lines.push("");
  }
  if (state.lastEmail) {
    any = true;
    lines.push("## " + t("reportEmail"));
    lines.push("- Verdict: " + state.lastEmail.verdict + " (" + state.lastEmail.score + "/100)");
    lines.push("- SPF/DKIM/DMARC: " + state.lastEmail.auth.spf + "/" + state.lastEmail.auth.dkim + "/" + state.lastEmail.auth.dmarc);
    state.lastEmail.flags.forEach((flag) => lines.push("- " + t(flag.key) + (flag.detail ? ": " + flag.detail : "")));
    lines.push("");
  }
  if (state.lastLogs) {
    any = true;
    lines.push(logsToMarkdown(state.lastLogs, t));
  }
  if (state.lastSecrets) {
    any = true;
    lines.push("## " + t("reportSecrets"));
    if (!state.lastSecrets.findings.length) lines.push("- " + t("noSecrets"));
    state.lastSecrets.findings.forEach((item) => lines.push("- " + t(item.key) + ": " + item.preview));
    lines.push("");
  }
  if (state.lastPassword) {
    any = true;
    lines.push("## " + t("reportPassword"));
    lines.push("- " + t("strength") + ": " + t(state.lastPassword.strength));
    lines.push("- " + t("entropy") + ": " + state.lastPassword.entropy + " " + t("bits"));
    lines.push("");
  }
  if (state.lastStxt) {
    any = true;
    lines.push("## " + t("reportStxt"));
    lines.push("- Verdict: " + state.lastStxt.verdict);
    state.lastStxt.findings.forEach((item) => lines.push("- " + item.status + ": " + t(item.key)));
    lines.push("");
  }
  if (!any) lines.push(t("reportNone"));
  lines.push("");
  lines.push(t("reportFooter"));
  downloadBlob("cybershield-ai-report.md", lines.join("\n"), "text/markdown;charset=utf-8");
}

function copyText(text, btn) {
  function done() {
    if (!btn) return;
    const original = btn.textContent;
    btn.textContent = t("copied");
    setTimeout(() => { btn.textContent = original; }, 1200);
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done).catch(() => {
      fallbackCopy(text);
      done();
    });
  } else {
    fallbackCopy(text);
    done();
  }
}

function fallbackCopy(text) {
  const area = document.createElement("textarea");
  area.value = text;
  document.body.appendChild(area);
  area.select();
  try { document.execCommand("copy"); } catch { /* ignore */ }
  area.remove();
}

function setStxtMode(mode) {
  state.stxtMode = mode === "generate" ? "generate" : "validate";
  $("stxt-validate-pane").hidden = state.stxtMode !== "validate";
  $("stxt-generate-pane").hidden = state.stxtMode !== "generate";
  $("stxt-mode-validate").setAttribute("aria-pressed", state.stxtMode === "validate" ? "true" : "false");
  $("stxt-mode-generate").setAttribute("aria-pressed", state.stxtMode === "generate" ? "true" : "false");
  if (state.stxtMode === "generate" && !$("stxt-expires").value) {
    $("stxt-expires").value = defaultSecurityExpires();
  }
}

function fillStxtExample() {
  $("stxt-contact").value = "https://github.com/aselhus53-art/cybershield-ai/security/advisories/new";
  $("stxt-expires").value = defaultSecurityExpires();
  $("stxt-canonical").value = "https://aselhus53-art.github.io/cybershield-ai/.well-known/security.txt";
  $("stxt-policy").value = "https://github.com/aselhus53-art/cybershield-ai/blob/main/SECURITY.md";
  $("stxt-languages").value = "en, nl, ar";
  $("stxt-encryption").value = "";
  $("stxt-ack").value = "";
  $("stxt-hiring").value = "";
}

function bindEmpty(runId, inputId, sampleId, clearId, sampleValue, analyze, render, lastKey, emptyKey, resultsId) {
  $(runId).addEventListener("click", () => {
    const value = $(inputId).value;
    state[inputId === "phish-input" ? "phishInput" : inputId === "headers-input" ? "headersInput" : inputId === "email-input" ? "emailInput" : inputId === "logs-input" ? "logsInput" : "secretsInput"] = value;
    if (!String(value).trim()) {
      state[lastKey] = null;
      state.empty[emptyKey] = "needInput";
      $(resultsId).innerHTML = '<p class="empty">' + escapeHtml(t("needInput")) + "</p>";
      return;
    }
    state.empty[emptyKey] = null;
    state[lastKey] = analyze(value);
    render(state[lastKey]);
    saveUi();
  });
  $(sampleId).addEventListener("click", () => {
    $(inputId).value = typeof sampleValue === "function" ? sampleValue() : sampleValue;
  });
  $(clearId).addEventListener("click", () => {
    $(inputId).value = "";
    $(resultsId).innerHTML = "";
    state[lastKey] = null;
    state.empty[emptyKey] = null;
    saveUi();
  });
}

function bind() {
  document.querySelectorAll(".lang-switch [data-lang]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.lang = btn.getAttribute("data-lang");
      applyI18n();
      saveUi();
    });
  });

  $("tablist").addEventListener("click", (event) => {
    const btn = event.target.closest("[data-tab]");
    if (btn) setTab(btn.getAttribute("data-tab"));
  });
  $("tablist").addEventListener("keydown", (event) => {
    const keys = ["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp", "Home", "End"];
    if (keys.indexOf(event.key) === -1) return;
    event.preventDefault();
    const focused = event.target.closest("[data-tab]");
    let idx = TABS.indexOf(focused ? focused.getAttribute("data-tab") : state.tab);
    if (idx < 0) idx = TABS.indexOf(state.tab);
    const rtl = state.lang === "ar";
    if (event.key === "Home") idx = 0;
    else if (event.key === "End") idx = TABS.length - 1;
    else if (event.key === "ArrowDown" || event.key === (rtl ? "ArrowLeft" : "ArrowRight")) idx = (idx + 1) % TABS.length;
    else idx = (idx - 1 + TABS.length) % TABS.length;
    setTab(TABS[idx]);
    $("tab-" + TABS[idx]).focus();
  });

  $("quick-chips").addEventListener("click", (event) => {
    const chip = event.target.closest("[data-question]");
    if (chip) sendChat(chip.getAttribute("data-question"));
  });

  $("chat-form").addEventListener("submit", (event) => {
    event.preventDefault();
    sendChat($("chat-input").value);
  });
  $("chat-input").addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendChat($("chat-input").value);
    }
  });
  $("chat-clear").addEventListener("click", () => {
    state.chat = [];
    renderChat();
    saveUi();
  });
  $("chat-sample").addEventListener("click", () => {
    $("chat-input").value = SAMPLES.assistant;
    $("chat-input").focus();
  });
  $("chat-refuse-sample").addEventListener("click", () => {
    $("chat-input").value = SAMPLES.assistantRefuse;
    $("chat-input").focus();
  });

  bindEmpty("phish-run", "phish-input", "phish-sample", "phish-clear", () => t("samplePhish"), analyzePhishing, renderPhish, "lastPhish", "phish", "phish-results");
  bindEmpty("headers-run", "headers-input", "headers-sample", "headers-clear", SAMPLES.headers, analyzeHeaders, renderHeaders, "lastHeaders", "headers", "headers-results");
  bindEmpty("email-run", "email-input", "email-sample", "email-clear", SAMPLES.email, analyzeEmailHeaders, renderEmail, "lastEmail", "email", "email-results");
  bindEmpty("logs-run", "logs-input", "logs-sample", "logs-clear", SAMPLES.logs, analyzeLogs, renderLogs, "lastLogs", "logs", "logs-results");
  bindEmpty("secrets-run", "secrets-input", "secrets-sample", "secrets-clear", SAMPLES.secrets, scanSecrets, renderSecrets, "lastSecrets", "secrets", "secrets-results");

  $("logs-export-json").addEventListener("click", () => {
    if (!state.lastLogs) {
      $("logs-results").innerHTML = '<p class="empty">' + escapeHtml(t("needInput")) + "</p>";
      return;
    }
    downloadBlob("cybershield-ai-logs.json", logsToJson(state.lastLogs), "application/json;charset=utf-8");
  });
  $("logs-export-md").addEventListener("click", () => {
    if (!state.lastLogs) {
      $("logs-results").innerHTML = '<p class="empty">' + escapeHtml(t("needInput")) + "</p>";
      return;
    }
    downloadBlob("cybershield-ai-logs.md", logsToMarkdown(state.lastLogs, t), "text/markdown;charset=utf-8");
  });

  $("password-sample").addEventListener("click", () => {
    $("password-input").value = SAMPLES.password;
  });
  $("password-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const pw = $("password-input").value;
    if (!pw) {
      state.lastPassword = null;
      state.empty.password = "needPassword";
      $("password-results").innerHTML = '<p class="empty">' + escapeHtml(t("needPassword")) + "</p>";
      return;
    }
    state.empty.password = null;
    state.lastPassword = scorePassword(pw);
    renderPassword(state.lastPassword);
  });
  $("password-toggle").addEventListener("click", () => {
    const input = $("password-input");
    input.type = input.type === "password" ? "text" : "password";
    $("password-toggle").textContent = input.type === "password" ? t("showPassword") : t("hidePassword");
  });

  $("stxt-mode-validate").addEventListener("click", () => setStxtMode("validate"));
  $("stxt-mode-generate").addEventListener("click", () => setStxtMode("generate"));
  $("stxt-sample").addEventListener("click", () => {
    $("stxt-input").value = SAMPLES.securityTxt;
  });
  $("stxt-clear").addEventListener("click", () => {
    $("stxt-input").value = "";
    $("stxt-results").innerHTML = "";
    state.lastStxt = null;
    state.generatedStxt = "";
    state.empty.stxt = null;
  });
  $("stxt-run").addEventListener("click", () => {
    const value = $("stxt-input").value;
    state.stxtInput = value;
    if (!value.trim()) {
      state.lastStxt = null;
      state.empty.stxt = "needInput";
      $("stxt-results").innerHTML = '<p class="empty">' + escapeHtml(t("needInput")) + "</p>";
      return;
    }
    state.generatedStxt = "";
    state.empty.stxt = null;
    state.lastStxt = validateSecurityTxt(value);
    renderStxt(state.lastStxt);
  });
  $("stxt-fill").addEventListener("click", fillStxtExample);
  $("stxt-generate-pane").addEventListener("submit", (event) => {
    event.preventDefault();
    const contact = $("stxt-contact").value.trim();
    if (!contact) {
      state.empty.stxt = "needContact";
      $("stxt-results").innerHTML = '<p class="empty">' + escapeHtml(t("needContact")) + "</p>";
      return;
    }
    const generated = generateSecurityTxt({
      contact,
      expires: $("stxt-expires").value.trim() || defaultSecurityExpires(),
      encryption: $("stxt-encryption").value.trim(),
      canonical: $("stxt-canonical").value.trim(),
      policy: $("stxt-policy").value.trim(),
      preferredLanguages: $("stxt-languages").value.trim(),
      acknowledgments: $("stxt-ack").value.trim(),
      hiring: $("stxt-hiring").value.trim()
    });
    state.generatedStxt = generated.text;
    state.lastStxt = generated.validation;
    state.empty.stxt = null;
    renderStxt(state.lastStxt);
  });
  $("stxt-download").addEventListener("click", () => {
    if (!state.generatedStxt) {
      $("stxt-generate-pane").requestSubmit();
    }
    if (state.generatedStxt) downloadBlob("security.txt", state.generatedStxt, "text/plain;charset=utf-8");
  });

  $("export-btn").addEventListener("click", downloadMarkdownReport);
  $("export-json-btn").addEventListener("click", () => {
    downloadBlob("cybershield-ai-report.json", JSON.stringify(buildReportObject(), null, 2), "application/json;charset=utf-8");
  });

  document.body.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-copy]");
    if (btn) copyText(btn.getAttribute("data-copy"), btn);
  });

  $("phish-input").addEventListener("input", () => {
    state.phishInput = $("phish-input").value;
    saveUi();
  });
  $("headers-input").addEventListener("input", () => {
    state.headersInput = $("headers-input").value;
    saveUi();
  });
  $("logs-input").addEventListener("input", () => {
    state.logsInput = $("logs-input").value;
    saveUi();
  });
}

function init() {
  loadUi();
  $("phish-input").value = state.phishInput;
  $("headers-input").value = state.headersInput;
  $("logs-input").value = state.logsInput;
  $("stxt-expires").value = defaultSecurityExpires();
  bind();
  applyI18n();
  setTab(state.tab);
  setStxtMode("validate");
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}

void I18N;
