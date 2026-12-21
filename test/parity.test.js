// UI <-> CLI scoring parity (v1.0.4): extract the pure analyzer blocks from
// app.js (between PARITY markers) and assert identical scores to lib/.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import { analyzePhishing } from "../lib/phishing.js";
import { gradeHeaders, parseHeadersText } from "../lib/headers.js";

const appSrc = readFileSync(new URL("../app.js", import.meta.url), "utf8");
function extract(name) {
  const begin = appSrc.indexOf(`/* PARITY-BEGIN: ${name}`);
  const end = appSrc.indexOf(`/* PARITY-END: ${name} */`);
  assert.ok(begin > -1 && end > begin, `parity block ${name} found`);
  return appSrc.slice(begin, end);
}
const sandbox = { console, URL };
sandbox.LANG = "en";
sandbox.L3 = (ar, en) => en;
vm.createContext(sandbox);
vm.runInContext(extract("phishing") + "\n" + extract("headers"), sandbox);

const PHISH_CASES = [
  "http://ing-bank-secure-verify.xyz/login",
  "https://xn--digid-9ua.example/inloggen",
  "http://belastingdienst-teruggave.top@185.220.101.47/verify",
  "URGENT: Your PayPal account has been suspended! Unusual activity detected. Verify now within 24 hours or your account will be closed. Confirm your identity and enter your password here: http://paypal-secure-verify.xn--paypa1-7ya.top@185.220.101.47/login",
  "Hi team, the meeting notes are ready on our intranet: https://intranet.example.com/notes/weekly. No action needed — read them whenever you have time this week. Thanks!",
  "Dear customer, your invoice is attached as invoice.zip — download: https://files.example.com/invoice.zip",
  "عاجل: تحقق من حسابك فوراً وأدخل كلمة المرور http://185.220.101.47/login",
  "Beste klant, dringend: verifieer uw account, voer uw wachtwoord in via http://digid-verify.top/login",
  "See https://example.org and https://www.ing.nl for details.",
  "No links here, just a friendly hello.",
];
test("parity: UI phishing score === CLI phishing score", () => {
  for (const input of PHISH_CASES) {
    const ui = sandbox.analyzePhishing(input).score;
    const cli = analyzePhishing(input).score;
    assert.equal(ui, cli, `score mismatch for: ${input.slice(0, 60)} (UI ${ui} vs CLI ${cli})`);
  }
});
test("parity: brand impersonation counted once (ING URL)", () => {
  assert.equal(analyzePhishing("http://ing-bank-secure-verify.xyz/login").score, 75);
  assert.equal(sandbox.analyzePhishing("http://ing-bank-secure-verify.xyz/login").score, 75);
});
test("parity: raw IP gets no subdomain penalty", () => {
  const r = analyzePhishing("http://185.220.101.47/login");
  assert.ok(!r.findings.some((f) => /subdomain/i.test(f.id + f.message)));
  const ui = sandbox.analyzePhishing("http://185.220.101.47/login");
  assert.equal(ui.score, r.score);
});

const HEADER_CASES = [
  "",
  "X-Content-Type-Options: nosniff\nCache-Control: no-store",
  "Content-Security-Policy: default-src 'self'; frame-ancestors 'none'\nStrict-Transport-Security: max-age=63072000; includeSubDomains; preload\nX-Content-Type-Options: nosniff\nReferrer-Policy: strict-origin-when-cross-origin\nPermissions-Policy: camera=()\nCross-Origin-Opener-Policy: same-origin\nCross-Origin-Embedder-Policy: require-corp\nCross-Origin-Resource-Policy: same-origin",
  "Content-Security-Policy: default-src * 'unsafe-inline' 'unsafe-eval'\nStrict-Transport-Security: max-age=300\nReferrer-Policy: unsafe-url",
];
test("parity: UI headers score/grade === CLI headers score/grade", () => {
  for (const input of HEADER_CASES) {
    const map = parseHeadersText(input);
    const cli = gradeHeaders(map);
    const ui = sandbox.gradeHeadersUI(map);
    assert.equal(ui.score, cli.score, `headers score mismatch (UI ${ui.score} vs CLI ${cli.score})`);
    assert.equal(ui.grade, cli.grade);
  }
});
