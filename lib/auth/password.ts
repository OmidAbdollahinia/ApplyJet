import "server-only";

import crypto from "node:crypto";

const keyLength = 64;
const derive = (password: string, salt: Buffer, length: number, options: crypto.ScryptOptions) => new Promise<Buffer>((resolve, reject) => {
  crypto.scrypt(password, salt, length, options, (error, value) => error ? reject(error) : resolve(value));
});

export async function hashPassword(password: string) {
  const salt = crypto.randomBytes(16);
  const derived = await derive(password, salt, keyLength, { N: 16_384, r: 8, p: 1 });
  return `scrypt$16384$8$1$${salt.toString("base64url")}$${derived.toString("base64url")}`;
}

export async function verifyPassword(password: string, encoded: string) {
  const [algorithm, n, r, p, saltValue, hashValue] = encoded.split("$");
  if (algorithm !== "scrypt" || !n || !r || !p || !saltValue || !hashValue) return false;
  const expected = Buffer.from(hashValue, "base64url");
  const derived = await derive(password, Buffer.from(saltValue, "base64url"), expected.length, {
    N: Number(n),
    r: Number(r),
    p: Number(p),
  });
  return expected.length === derived.length && crypto.timingSafeEqual(expected, derived);
}
