import fs from "fs";

const inputPath = "./src/component/coords.json";
const outputPath = "./src/component/coords_clean.json";

const raw = fs.readFileSync(inputPath, "utf8");
const data = JSON.parse(raw);

data.areas.forEach((area) => {
  const len = area.coords.length;

  // اگه فرد بود، مختصه آخر حذف میشه 👇
  if (len % 2 !== 0) {
    console.warn(`⚠️ Removed last unpaired coord in: ${area.name}`);
    area.coords.pop();
  }
});

fs.writeFileSync(outputPath, JSON.stringify(data, null, 2), "utf8");
console.log(`✅ Clean file saved as ${outputPath}`);
