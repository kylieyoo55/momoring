/* global __dirname */
// Makes the app pictures from the portraits in content/people/<look>.jpg.
// A new portrait needs its square crop here: [left, top, size] on a 1932 x 1932 copy.
// Run: node scripts/import-people.js   (needs sharp; NODE_PATH may point to it)
const path = require('path'), sharp = require('sharp');
const SRC = path.join(__dirname, '../content/people'), OUT = path.join(__dirname, '../assets/img/people');
const CROP = { longHair: [316, 150, 1300], bob: [336, 230, 1260], ponytail: [316, 130, 1300], mom: [286, 150, 1360],
  dad: [316, 130, 1300], boss: [316, 100, 1300], glasses: [306, 100, 1320], shortHair: [281, 130, 1370] };

(async () => {
  for (const [name, [left, top, size]] of Object.entries(CROP)) {
    const img = await sharp(path.join(SRC, name + '.jpg')).resize(1932, 1932).toBuffer();
    await sharp(img).extract({ left, top, width: size, height: size }).resize(480, 480).webp({ quality: 88 }).toFile(path.join(OUT, name + '.webp'));
    console.log(name);
  }
})();
