import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const IMG_DIR = path.resolve(__dirname, '../public/img');

// Pure pixel extractions (no resizing, no upscaling, no recolouring, no filters)
const CROPS = [
  // img4.jpeg (1312x1199) — Theyyam jacket (Hero & piece 01)
  { src: 'img4.jpeg', out: 'theyyam-back.webp', extract: { left: 492, top: 20, width: 466, height: 582 } },
  { src: 'img4.jpeg', out: 'theyyam-front.webp', extract: { left: 36, top: 28, width: 446, height: 570 } },
  { src: 'img4.jpeg', out: 'theyyam-side.webp', extract: { left: 952, top: 20, width: 340, height: 582 } },
  { src: 'img4.jpeg', out: 'theyyam-collar.webp', extract: { left: 24, top: 672, width: 274, height: 414 } },
  { src: 'img4.jpeg', out: 'theyyam-shoulder.webp', extract: { left: 326, top: 672, width: 258, height: 414 } },
  { src: 'img4.jpeg', out: 'theyyam-face.webp', extract: { left: 612, top: 672, width: 330, height: 414 } },
  { src: 'img4.jpeg', out: 'theyyam-pattern.webp', extract: { left: 968, top: 672, width: 320, height: 414 } },

  // img1.jpeg (1199x1312) — Agni jacket (detail & jacket slot)
  { src: 'img1.jpeg', out: 'agni-back.webp', extract: { left: 392, top: 22, width: 416, height: 615 } },
  { src: 'img1.jpeg', out: 'agni-chest.webp', extract: { left: 256, top: 806, width: 242, height: 498 } },

  // img2.jpeg (1312x1199) — Vayu jacket (spiral jacket slot)
  { src: 'img2.jpeg', out: 'vayu-back.webp', extract: { left: 480, top: 24, width: 370, height: 566 } },

  // img3.jpeg (1312x1199) — Indra jacket (studded collar close-up)
  { src: 'img3.jpeg', out: 'indra-collar.webp', extract: { left: 326, top: 666, width: 326, height: 422 } },

  // img5.jpeg (1199x1312) — Agni styling board (editorial only, never a product)
  { src: 'img5.jpeg', out: 'agni-editorial-portrait.webp', extract: { left: 806, top: 16, width: 380, height: 472 } },
  { src: 'img5.jpeg', out: 'agni-editorial-back.webp', extract: { left: 476, top: 16, width: 314, height: 492 } },
];

async function run() {
  for (const job of CROPS) {
    const inputPath = path.join(IMG_DIR, job.src);
    const outputPath = path.join(IMG_DIR, job.out);
    await sharp(inputPath)
      .extract(job.extract)
      .webp({ quality: 90 })
      .toFile(outputPath);

    const meta = await sharp(outputPath).metadata();
    console.log(`${job.out}: ${meta.width}x${meta.height} (from ${job.src})`);
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
