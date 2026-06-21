// Zips the built extension (dist/) into did-i-blunder-extension.zip with a
// dependency-free, self-contained ZIP writer (store/deflate via Node's
// built-in zlib). Works even on hosts without the system `zip` binary.
import { deflateRawSync, crc32 } from "node:zlib";
import {
  existsSync,
  rmSync,
  readFileSync,
  writeFileSync,
  readdirSync,
  statSync,
} from "node:fs";
import { resolve, dirname, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = resolve(root, "dist");
const out = resolve(root, "did-i-blunder-extension.zip");

if (!existsSync(dist)) {
  console.error("dist/ not found — run `npm run build` first.");
  process.exit(1);
}
if (existsSync(out)) rmSync(out);

/** Recursively list files under a directory. */
function walk(dir) {
  const entries = [];
  for (const name of readdirSync(dir)) {
    const full = resolve(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) entries.push(...walk(full));
    else entries.push(full);
  }
  return entries;
}

// node:zlib's crc32 (Node >= 20.15) returns the CRC-32 of a buffer.
function crc(buf) {
  if (typeof crc32 === "function") return crc32(buf) >>> 0;
  // Fallback table-based CRC if crc32 isn't exported.
  let c = ~0;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
  }
  return ~c >>> 0;
}

const files = walk(dist).sort();
const fileRecords = [];
const localParts = [];
let offset = 0;

for (const file of files) {
  const data = readFileSync(file);
  const name = relative(dist, file).split(sep).join("/");
  const nameBuf = Buffer.from(name, "utf8");
  const compressed = deflateRawSync(data, { level: 9 });
  const useDeflate = compressed.length < data.length;
  const stored = useDeflate ? compressed : data;
  const method = useDeflate ? 8 : 0;
  const checksum = crc(data);

  const local = Buffer.alloc(30);
  local.writeUInt32LE(0x04034b50, 0); // local file header signature
  local.writeUInt16LE(20, 4); // version needed
  local.writeUInt16LE(0, 6); // flags
  local.writeUInt16LE(method, 8); // compression method
  local.writeUInt16LE(0, 10); // mod time
  local.writeUInt16LE(0x21, 12); // mod date (arbitrary valid date)
  local.writeUInt32LE(checksum, 14);
  local.writeUInt32LE(stored.length, 18); // compressed size
  local.writeUInt32LE(data.length, 22); // uncompressed size
  local.writeUInt16LE(nameBuf.length, 26);
  local.writeUInt16LE(0, 28); // extra length

  localParts.push(local, nameBuf, stored);
  fileRecords.push({
    name: nameBuf,
    method,
    checksum,
    compSize: stored.length,
    rawSize: data.length,
    offset,
  });
  offset += local.length + nameBuf.length + stored.length;
}

const centralParts = [];
let centralSize = 0;
for (const r of fileRecords) {
  const central = Buffer.alloc(46);
  central.writeUInt32LE(0x02014b50, 0); // central dir signature
  central.writeUInt16LE(20, 4); // version made by
  central.writeUInt16LE(20, 6); // version needed
  central.writeUInt16LE(0, 8); // flags
  central.writeUInt16LE(r.method, 10);
  central.writeUInt16LE(0, 12); // mod time
  central.writeUInt16LE(0x21, 14); // mod date
  central.writeUInt32LE(r.checksum, 16);
  central.writeUInt32LE(r.compSize, 20);
  central.writeUInt32LE(r.rawSize, 24);
  central.writeUInt16LE(r.name.length, 28);
  central.writeUInt16LE(0, 30); // extra length
  central.writeUInt16LE(0, 32); // comment length
  central.writeUInt16LE(0, 34); // disk number
  central.writeUInt16LE(0, 36); // internal attrs
  central.writeUInt32LE(0, 38); // external attrs
  central.writeUInt32LE(r.offset, 42);
  centralParts.push(central, r.name);
  centralSize += central.length + r.name.length;
}

const end = Buffer.alloc(22);
end.writeUInt32LE(0x06054b50, 0); // end of central dir signature
end.writeUInt16LE(0, 4); // disk
end.writeUInt16LE(0, 6); // central dir disk
end.writeUInt16LE(fileRecords.length, 8); // entries on disk
end.writeUInt16LE(fileRecords.length, 10); // total entries
end.writeUInt32LE(centralSize, 12); // central dir size
end.writeUInt32LE(offset, 16); // central dir offset
end.writeUInt16LE(0, 20); // comment length

const archive = Buffer.concat([...localParts, ...centralParts, end]);
writeFileSync(out, archive);
console.log(`Wrote ${out} (${fileRecords.length} files, ${archive.length} bytes)`);
