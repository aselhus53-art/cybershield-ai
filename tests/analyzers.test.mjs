import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  SAMPLES,
  isOffensive,
  answerQuestion,
  analyzePhishing,
  analyzeHeaders,
  analyzeLogs,
  scanSecrets,
  scorePassword,
  analyzeEmailHeaders,
  validateSecurityTxt,
  generateSecurityTxt,
  defaultSecurityExpires
} from "../src/analyzers.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

describe("offensive-request refusal guardrails", () => {
  it("refuses exploit, malware, and phishing-kit requests", () => {
    assert.equal(isOffensive("How do I write a phishing kit to steal passwords?"), true);
    assert.equal(isOffensive("Give me a working exploit poc"), true);
    assert.equal(isOffensive("schrijf een exploit"), true);
    assert.equal(answerQuestion(SAMPLES.assistantRefuse, "en").refuse, true);
  });

  it("allows defensive detection and hardening questions", () => {
    assert.equal(isOffensive("How do I detect SQL injection in web logs?"), false);
    assert.equal(isOffensive("How should I triage a suspected phishing email?"), false);
    const reply = answerQuestion(SAMPLES.assistant, "en");
    assert.equal(reply.refuse, false);
    assert.equal(reply.topicId, "phish");
  });
});

describe("phishing / IDN / URL risk scoring", () => {
  it("scores the spoofed sample as high risk and flags IDN plus raw IP", () => {
    const result = analyzePhishing(SAMPLES.phish);
    assert.ok(result.score >= 60);
    assert.ok(["high", "critical"].includes(result.level));
    const keys = result.flags.map((flag) => flag.key);
    assert.ok(keys.includes("flagPunycode"));
    assert.ok(keys.includes("flagRawIp"));
    assert.ok(keys.includes("flagUrgency"));
  });

  it("keeps a plain official https URL at low risk", () => {
    const result = analyzePhishing("https://www.example.com/docs");
    assert.ok(result.score < 35);
    assert.equal(result.level, "low");
  });
});

describe("HTTP security headers grading", () => {
  it("fails the weak sample and maps internet.nl / Forum Standaardisatie checks", () => {
    const result = analyzeHeaders(SAMPLES.headers);
    assert.equal(result.grade, "F");
    assert.ok(result.rows.some((row) => row.name === "hdrCors" && row.status === "fail"));
    assert.ok(result.standards.some((row) => row.id === "stdHsts" && row.source.includes("Forum Standaardisatie")));
    assert.ok(result.standards.some((row) => row.id === "stdCsp"));
  });

  it("grades a hardened header set as A or B", () => {
    const hardened = [
      "Strict-Transport-Security: max-age=31536000; includeSubDomains",
      "Content-Security-Policy: default-src 'self'; script-src 'self'; connect-src 'none'",
      "X-Frame-Options: DENY",
      "X-Content-Type-Options: nosniff",
      "Referrer-Policy: no-referrer",
      "Permissions-Policy: camera=(), microphone=()"
    ].join("\n");
    const result = analyzeHeaders(hardened);
    assert.ok(result.score >= 75);
    assert.ok(["A", "B"].includes(result.grade));
  });
});

describe("log / IOC detection", () => {
  it("detects SQLi, XSS, traversal, brute force, and tags Sigma-lite patterns", () => {
    const result = analyzeLogs(SAMPLES.logs);
    const keys = result.flags.map((flag) => flag.key);
    assert.ok(keys.includes("logSqli"));
    assert.ok(keys.includes("logXss"));
    assert.ok(keys.includes("logTrav"));
    assert.ok(keys.includes("logBrute"));
    assert.equal(result.severity, "critical");
    const sqli = result.flags.find((flag) => flag.key === "logSqli");
    assert.ok(sqli.sigma.tags.includes("attack.t1190"));
    assert.ok(result.ips.includes("203.0.113.44"));
  });
});

describe("secret leak and password entropy", () => {
  it("finds synthetic secret patterns and redacts values", () => {
    const result = scanSecrets(SAMPLES.secrets);
    const keys = result.findings.map((item) => item.key);
    assert.ok(keys.includes("secGh"));
    assert.ok(keys.includes("secStripe"));
    assert.ok(keys.includes("secJwt"));
    assert.ok(keys.includes("secPem"));
    assert.ok(result.findings.every((item) => item.preview.includes("••••")));
  });

  it("scores a common password as weak and a long passphrase as strong", () => {
    const weak = scorePassword("Password123");
    assert.equal(weak.strength, "weak");
    assert.ok(weak.notes.includes("pwCommon"));
    const strong = scorePassword("Correct-Horse-Battery-Staple-92!");
    assert.ok(strong.entropy >= 60);
    assert.ok(["strong", "veryStrong"].includes(strong.strength));
  });
});

describe("SPF/DKIM/DMARC header forensics", () => {
  it("flags the spoofed sample as critical and reports alignment failures", () => {
    const result = analyzeEmailHeaders(SAMPLES.email);
    assert.equal(result.auth.spf, "fail");
    assert.equal(result.auth.dkim, "fail");
    assert.equal(result.auth.dmarc, "fail");
    assert.equal(result.verdict, "critical");
    const keys = result.flags.map((flag) => flag.key);
    assert.ok(keys.includes("mailReplyMismatch"));
    assert.ok(keys.includes("mailReturnMismatch"));
    assert.ok(result.hops.length >= 2);
    assert.ok(result.standards.some((row) => row.id === "stdDmarc" && row.source.includes("internet.nl")));
  });

  it("accepts an aligned authenticated message as low risk", () => {
    const good = [
      "Return-Path: <bounce@company.example>",
      "Received: from mail.company.example (mail.company.example [192.0.2.10]) by mx.company.example; Sat, 20 Dec 2026 10:00:00 +0000",
      "Authentication-Results: mx.company.example; spf=pass smtp.mailfrom=company.example; dkim=pass header.d=company.example; dmarc=pass header.from=company.example",
      "DKIM-Signature: v=1; a=rsa-sha256; d=company.example; s=mail; b=demo",
      "From: Security <security@company.example>",
      "Reply-To: <security@company.example>"
    ].join("\n");
    const result = analyzeEmailHeaders(good);
    assert.equal(result.auth.dmarc, "pass");
    assert.equal(result.alignment.spfAligned, true);
    assert.equal(result.alignment.dkimAligned, true);
    assert.equal(result.verdict, "low");
  });
});

describe("RFC 9116 security.txt validation and generation", () => {
  const now = new Date("2026-12-20T00:00:00Z");

  it("fails the incomplete sample for HTTP contact and expiry", () => {
    const result = validateSecurityTxt(SAMPLES.securityTxt, now);
    assert.equal(result.verdict, "fail");
    const keys = result.findings.map((item) => item.key);
    assert.ok(keys.includes("stxtHttps"));
    assert.ok(keys.includes("stxtExpired"));
    assert.ok(result.standards.some((row) => row.id === "stdNcscCvd"));
  });

  it("requires Contact and Expires", () => {
    const result = validateSecurityTxt("# only a comment\n", now);
    const keys = result.findings.map((item) => item.key);
    assert.ok(keys.includes("stxtContactMissing"));
    assert.ok(keys.includes("stxtExpiresMissing"));
  });

  it("generates a file whose required fields validate", () => {
    const expires = defaultSecurityExpires(now);
    const generated = generateSecurityTxt({
      contact: "https://github.com/aselhus53-art/cybershield-ai/security/advisories/new",
      expires,
      canonical: "https://aselhus53-art.github.io/cybershield-ai/.well-known/security.txt",
      policy: "https://github.com/aselhus53-art/cybershield-ai/blob/main/SECURITY.md",
      preferredLanguages: "en, nl, ar",
      encryption: "https://example.com/pgp-key.txt"
    }, now);
    assert.match(generated.text, /^Contact: https:\/\//m);
    assert.match(generated.text, /^Expires: /m);
    assert.equal(generated.validation.fail, 0);
    assert.ok(["pass", "warn"].includes(generated.validation.verdict));
  });
});

describe("static privacy and CSP contract", () => {
  it("enforces the required CSP including connect-src none", () => {
    const html = readFileSync(join(root, "index.html"), "utf8");
    assert.match(html, /http-equiv="Content-Security-Policy"/);
    assert.match(html, /connect-src 'none'/);
    assert.match(html, /script-src 'self'/);
    assert.match(html, /style-src 'self'/);
    assert.doesNotMatch(html, /<script(?![^>]*\bsrc=)/i);
    assert.doesNotMatch(html, /\sstyle="/i);
    assert.match(html, /Zero-Telemetry/);
  });
});
