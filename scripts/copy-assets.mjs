import fs from "node:fs";
import path from "node:path";

const srcImg = "/Users/akhil07/.gemini/antigravity-ide/brain/66e2a4cb-13c0-44f8-b523-a776c9f4a684/.user_uploaded/media_1787659626788.png";
const heroImg = "/Users/akhil07/.gemini/antigravity-ide/brain/66e2a4cb-13c0-44f8-b523-a776c9f4a684/.user_uploaded/media_1787658073139.jpg";

const destDir = "/Users/akhil07/portfolio/public/images";
fs.mkdirSync(destDir, { recursive: true });

if (fs.existsSync(srcImg)) {
  fs.copyFileSync(srcImg, path.join(destDir, "akhil-portrait-pure.png"));
  fs.copyFileSync(srcImg, path.join(destDir, "akhil-3d-body.png"));
  fs.copyFileSync(srcImg, path.join(destDir, "akhil-3d-depth.png"));
  console.log("Copied full body image successfully.");
}

if (fs.existsSync(heroImg)) {
  fs.copyFileSync(heroImg, path.join(destDir, "akhil-hero.jpg"));
  console.log("Copied hero image successfully.");
}
