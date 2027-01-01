// Run on Node.js >= 22.12 with --experimental-strip-types. No network or database.
import assert from "node:assert/strict";
import sharp from "sharp";
import { kernTexture } from "../src/server/kernTexture.ts";

const red = await sharp({ create: { width: 640, height: 320, channels: 3, background: "#ff0000" } })
  .png()
  .toBuffer();
for (const [requested, w] of [
  [480, 240],
  [240, 240],
  [144, 144],
  [120, 120],
]) {
  const { width, height, pixels } = await kernTexture(red, false, requested);
  assert.equal(width, w);
  assert.equal(height, w / 2);
  const data = Buffer.from(pixels, "base64");
  assert.equal(data.length, width * height * 2);
  assert.equal(data.readUInt16LE(0), 0xf800);
}
const { width, height, pixels } = await kernTexture(red, true, 36);
assert.equal(width, 36);
assert.equal(height, 36);
const avatar = Buffer.from(pixels, "base64");
const alpha = avatar.subarray(36 * 36 * 2);
assert.equal(alpha.length, 36 * 36);
assert.equal(alpha[0], 0);
assert.equal(alpha[18 * 36 + 18], 255);
assert.equal(alpha[alpha.length - 1], 0);
await assert.rejects(kernTexture(Buffer.from("invalid"), false, 120));
console.log("Kern RGB565 media and circular avatar conversion passed");
