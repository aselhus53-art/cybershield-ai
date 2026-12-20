import { createHash } from "node:crypto";

export const SUPPORTED_ALGOS = ["sha256", "sha384", "sha512"];

export function hashData(data, algo = "sha256") {
  const normalized = String(algo).toLowerCase().replace("-", "");
  if (!SUPPORTED_ALGOS.includes(normalized))
    throw new Error(`unsupported algorithm "${algo}" (use sha256, sha384 or sha512)`);
  return { algo: normalized, digest: createHash(normalized).update(data).digest("hex") };
}
