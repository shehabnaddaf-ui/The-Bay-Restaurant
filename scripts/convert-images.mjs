import fs from "fs/promises";
import path from "path";
import sharp from "sharp";

const ROOT = path.join(process.cwd(), "public", "images");
const QUALITY = 82;
const EFFORT = 6;

async function convertToWebp(inputPath, outputPath) {
  await sharp(inputPath)
    .webp({ quality: QUALITY, effort: EFFORT })
    .toFile(outputPath);
  await fs.unlink(inputPath);
  console.log(`Converted: ${path.basename(inputPath)} → ${path.basename(outputPath)}`);
}

async function convertHero() {
  const png = path.join(ROOT, "hero.png");
  const webp = path.join(ROOT, "hero.webp");
  try {
    await fs.access(png);
    await convertToWebp(png, webp);
  } catch {
    console.log("hero.png not found, skipping hero.");
  }
}

async function getNextDishIndex(dir) {
  const files = await fs.readdir(dir);
  const numbers = files
    .map((f) => f.match(/^dish-(\d+)\.webp$/i)?.[1])
    .filter(Boolean)
    .map(Number);
  return numbers.length > 0 ? Math.max(...numbers) + 1 : 1;
}

async function convertDishes() {
  const dir = path.join(ROOT, "dishes");
  const sources = (await fs.readdir(dir))
    .filter((f) => /\.(jpe?g|png)$/i.test(f))
    .sort();

  let nextIndex = await getNextDishIndex(dir);

  for (const file of sources) {
    const match = file.match(/^dish-(\d+)\.(jpe?g|png)$/i);
    const index = match ? Number(match[1]) : nextIndex++;
    const input = path.join(dir, file);
    const output = path.join(dir, `dish-${String(index).padStart(2, "0")}.webp`);

    if (match) {
      try {
        await fs.access(output);
        await fs.unlink(output);
      } catch {
        /* no existing webp */
      }
    }

    await convertToWebp(input, output);
    if (!match) nextIndex = Math.max(nextIndex, index + 1);
  }
}

async function convertRestaurant() {
  const dir = path.join(ROOT, "restaurant");
  const sources = (await fs.readdir(dir))
    .filter((f) => /\.(jpe?g|png)$/i.test(f))
    .sort();

  for (const file of sources) {
    const match = file.match(/^restaurant-(\d+)\.(jpe?g|png)$/i);
    const index = match ? Number(match[1]) : null;
    const input = path.join(dir, file);
    const output = match
      ? path.join(dir, `restaurant-${String(index).padStart(2, "0")}.webp`)
      : path.join(dir, `${path.parse(file).name}.webp`);

    try {
      await fs.access(output);
      await fs.unlink(output);
    } catch {
      /* no existing webp */
    }

    await convertToWebp(input, output);
  }
}

async function main() {
  console.log("Starting image conversion...\n");
  await convertHero();
  await convertDishes();
  await convertRestaurant();
  console.log("\nDone. All images converted to WebP.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
