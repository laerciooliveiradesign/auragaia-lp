#!/usr/bin/env node
import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const PUBLIC = path.resolve(process.cwd(), "public/img");

async function ensureDir(dir) {
  await fs.mkdir(dir, { recursive: true });
}

async function cleanDir(dir) {
  try {
    const files = await fs.readdir(dir);
    for (const f of files) await fs.unlink(path.join(dir, f));
  } catch {
    // pasta não existe ainda
  }
}

async function optimize({
  src,
  out,
  width,
  quality = 78,
  format = "webp",
}) {
  const buf = await fs.readFile(src);
  const before = (buf.length / 1024).toFixed(0);

  const pipeline = sharp(buf).resize({
    width,
    fit: "cover",
    withoutEnlargement: true,
  });

  let final;
  if (format === "webp") {
    final = await pipeline.webp({ quality, effort: 6 }).toBuffer();
  } else if (format === "avif") {
    final = await pipeline.avif({ quality, effort: 6 }).toBuffer();
  } else {
    final = await pipeline.jpeg({ quality, mozjpeg: true }).toBuffer();
  }

  await ensureDir(path.dirname(out));
  await fs.writeFile(out, final);
  const after = (final.length / 1024).toFixed(0);
  const reduction = ((1 - final.length / buf.length) * 100).toFixed(1);
  console.log(`  ${path.basename(src).padEnd(32)} ${before.padStart(7)} KB → ${after.padStart(5)} KB  (-${reduction}%)`);
}

// ============================================================
// 1. Sensorial: prioriza sensorial-novo.jpeg, fallback pra sensorial.jpeg
// ============================================================
console.log("\n🖼️  Otimizando sensorial...\n");
const sensorialCandidates = ["sensorial-novo.jpeg", "sensorial-novo.jpg", "sensorial.jpeg", "sensorial.jpg"];
let sensorialSrc = null;
for (const c of sensorialCandidates) {
  try {
    await fs.access(path.join(PUBLIC, c));
    sensorialSrc = c;
    break;
  } catch {}
}
if (sensorialSrc) {
  await optimize({
    src: path.join(PUBLIC, sensorialSrc),
    out: path.join(PUBLIC, "sensorial.webp"),
    width: 1600,
    quality: 80,
  });
} else {
  console.log("  ⚠️  nenhum sensorial-novo.* ou sensorial.* encontrado");
}

// ============================================================
// 2. Espaço Gaia: prioriza espaco-gaia-novo/ (novas), fallback pra espaco-gaia/
// ============================================================
console.log("\n🖼️  Otimizando espaco-gaia (slider)...\n");
const novoDir = path.join(PUBLIC, "espaco-gaia-novo");
const oldDir = path.join(PUBLIC, "espaco-gaia");
let sourceDir = null;
try {
  await fs.access(novoDir);
  sourceDir = novoDir;
  console.log("  usando: espaco-gaia-novo/\n");
} catch {
  try {
    await fs.access(oldDir);
    sourceDir = oldDir;
    console.log("  usando: espaco-gaia/ (fallback)\n");
  } catch {
    console.log("  ⚠️  nenhuma pasta de origem encontrada");
  }
}

const optimizedDir = path.join(PUBLIC, "espaco-gaia-webp");
await ensureDir(optimizedDir);
// limpa otimizados antigos pra evitar mistura
await cleanDir(optimizedDir);

if (sourceDir) {
  const files = (await fs.readdir(sourceDir)).filter((f) =>
    /\.(png|jpe?g|webp|heic|heif|tiff?)$/i.test(f)
  );
  for (const f of files) {
    // normaliza nome: remove espaços e extensão original, vira .webp
    const cleanName = f
      .replace(/\.(png|jpe?g|webp|heic|heif|tiff?)$/i, ".webp")
      .replace(/\s+/g, "-")
      .replace(/[()]/g, "")
      .replace(/-+/g, "-");
    try {
      await optimize({
        src: path.join(sourceDir, f),
        out: path.join(optimizedDir, cleanName),
        width: 1200, // mais alta resolução pra qualidade no slider grande
        quality: 80,
      });
    } catch (err) {
      console.log(`  ⚠️  ${f}: ${err.message}`);
    }
  }
}

console.log("\n✅ Done.\n");
