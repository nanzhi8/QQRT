// Kern ABI 2 takes little-endian RGB565 and an optional separate alpha plane.
// Keep image decoding on the server. Do not send account credentials to the guest.
import sharp from "sharp";

export async function kernTexture(input: Buffer, avatar: boolean, edge: number) {
  const size = avatar ? 36 : Math.min(240, Math.max(1, edge));
  const { data, info } = await sharp(input, { limitInputPixels: 16_777_216, pages: 1 })
    .rotate()
    .resize(size, size, { fit: avatar ? "cover" : "inside", withoutEnlargement: !avatar })
    .flatten({ background: "#000000" })
    .toColourspace("srgb")
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;
  const count = width * height;
  const pixels = Buffer.alloc(count * (avatar ? 3 : 2));
  for (let i = 0; i < count; i++) {
    const p = i * channels;
    pixels.writeUInt16LE(((data[p] >> 3) << 11) | ((data[p + 1] >> 2) << 5) | (data[p + 2] >> 3), i * 2);
    if (avatar) {
      const d = Math.hypot((i % width) + 0.5 - 18, Math.floor(i / width) + 0.5 - 18);
      pixels[count * 2 + i] = Math.round(255 * Math.min(1, Math.max(0, 18.5 - d)));
    }
  }
  return { width, height, pixels: pixels.toString("base64") };
}
