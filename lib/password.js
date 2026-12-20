// Password generation (crypto-secure) and strength estimation. Local only.
import { randomInt } from "node:crypto";

const LOWER = "abcdefghijkmnopqrstuvwxyz"; // no l
const UPPER = "ABCDEFGHJKLMNPQRSTUVWXYZ"; // no I, O
const DIGITS = "23456789"; // no 0, 1
const SYMBOLS = "!@#$%^&*()-_=+[]{};:,.?";

export function generatePassword({ length = 20, symbols = true } = {}) {
  if (!Number.isInteger(length) || length < 8 || length > 256)
    throw new Error("length must be an integer between 8 and 256");
  const classes = [LOWER, UPPER, DIGITS, ...(symbols ? [SYMBOLS] : [])];
  const pool = classes.join("");
  const chars = classes.map((c) => c[randomInt(c.length)]);
  while (chars.length < length) chars.push(pool[randomInt(pool.length)]);
  // Fisher-Yates shuffle with crypto randomness.
  for (let i = chars.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  const password = chars.join("");
  return { password, length, entropyBits: Math.round(length * Math.log2(pool.length)) };
}

const COMMON = ["password", "wachtwoord", "123456", "qwerty", "letmein", "admin", "welcome", "iloveyou", "monkey", "dragon", "football", "sunshine", "princess", "superman", "trustno1"];

export function checkPassword(password) {
  const pw = String(password ?? "");
  const feedback = [];
  if (!pw) return { score: 0, entropyBits: 0, label: "empty", feedback: ["No password provided."] };

  let pool = 0;
  if (/[a-z]/.test(pw)) pool += 26;
  if (/[A-Z]/.test(pw)) pool += 26;
  if (/[0-9]/.test(pw)) pool += 10;
  if (/[^A-Za-z0-9]/.test(pw)) pool += 33;
  let entropy = pw.length * Math.log2(Math.max(pool, 2));

  const lower = pw.toLowerCase();
  for (const word of COMMON) {
    if (lower.includes(word)) { entropy -= 25; feedback.push(`Contains a very common word/pattern ("${word}").`); break; }
  }
  if (/(.)\1{2,}/.test(pw)) { entropy -= 10; feedback.push("Contains repeated characters (aaa, 111, ...)."); }
  if (/(?:0123|1234|2345|3456|4567|5678|6789|abcd|bcde|cdef|qwer|asdf|zxcv)/i.test(pw)) {
    entropy -= 10; feedback.push("Contains a keyboard/number sequence.");
  }
  if (/^(19|20)\d{2}/.test(pw) || /(19|20)\d{2}$/.test(pw)) {
    entropy -= 6; feedback.push("Contains what looks like a year; dates are easy to guess.");
  }
  entropy = Math.max(0, Math.round(entropy));

  if (pw.length < 12) feedback.push("Use at least 12 characters (16+ is better); length beats complexity.");
  if (!/[A-Z]/.test(pw) || !/[a-z]/.test(pw)) feedback.push("Mix upper- and lower-case letters.");
  if (!/[0-9]/.test(pw)) feedback.push("Add digits.");
  if (!/[^A-Za-z0-9]/.test(pw)) feedback.push("Add symbols, or use a longer passphrase of random words.");
  feedback.push("Use a unique password per site, stored in a password manager, with MFA enabled.");

  const score = Math.min(100, Math.round((entropy / 100) * 100));
  const label = entropy >= 80 ? "strong" : entropy >= 60 ? "good" : entropy >= 40 ? "fair" : entropy >= 25 ? "weak" : "very weak";
  return { score, entropyBits: entropy, label, length: pw.length, feedback };
}
