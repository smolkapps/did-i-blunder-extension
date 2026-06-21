// Generates simple square PNG icons (a chessboard-ish mark) at 16/48/128px
// with no external dependencies — uses Node's built-in zlib to deflate a
// raw RGBA bitmap into a valid PNG. Output: public/icons/icon{16,48,128}.png
import { deflateSync } from "node:zlib";
import { writeFileSync, mkdirSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = resolve(root, "public/icons");
mkdirSync(outDir, { recursive: true });

function crc32(buf) {
  let c = ~0;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
  }
  return ~c >>> 0;
}

function chunk(type, data) {
  const typeBuf = Buffer.from(type, "ascii");
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crc]);
}

function makePng(size) {
  // RGBA pixels: a 4x4 checkerboard in two greens with a dark border.
  const bytesPerPixel = 4;
  const stride = size * bytesPerPixel;
  const raw = Buffer.alloc((stride + 1) * size); // +1 filter byte per row
  const light = [0x4c, 0xaf, 0x50, 0xff]; // green
  const dark = [0x2e, 0x7d, 0x32, 0xff]; // darker green
  const border = [0x1b, 0x1b, 0x1b, 0xff];

  const cells = 4;
  const cellSize = size / cells;
  for (let y = 0; y < size; y++) {
    raw[y * (stride + 1)] = 0; // filter type 0
    for (let x = 0; x < size; x++) {
      const onBorder =
        x < Math.max(1, size * 0.06) ||
        y < Math.max(1, size * 0.06) ||
        x >= size - Math.max(1, size * 0.06) ||
        y >= size - Math.max(1, size * 0.06);
      const cx = Math.floor(x / cellSize);
      const cy = Math.floor(y / cellSize);
      const color = onBorder
        ? border
        : (cx + cy) % 2 === 0
          ? light
          : dark;
      const off = y * (stride + 1) + 1 + x * bytesPerPixel;
      raw[off] = color[0];
      raw[off + 1] = color[1];
      raw[off + 2] = color[2];
      raw[off + 3] = color[3];
    }
  }

  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // color type RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;
  const idat = deflateSync(raw);
  return Buffer.concat([
    sig,
    chunk("IHDR", ihdr),
    chunk("IDAT", idat),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

for (const size of [16, 48, 128]) {
  const png = makePng(size);
  writeFileSync(resolve(outDir, `icon${size}.png`), png);
  console.log(`wrote icon${size}.png (${png.length} bytes)`);
}
