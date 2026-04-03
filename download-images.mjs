import { writeFileSync } from "fs";
import { mkdirSync } from "fs";
import axios from 'axios';

mkdirSync("public/properties", { recursive: true });

const images = {
  "lisbon-5": "https://images.unsplash.com/photo-1548707309-dcebeab9ea9b?w=1200&q=80",
  "tuscany-5": "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=1200&q=80",
  "paris-4": "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=1200&q=80",
  "marrakech-2": "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1200&q=80",
  "marrakech-3": "https://images.unsplash.com/photo-1553603227-2358aabe8b50?w=1200&q=80",
};

async function download(name, url) {
  try {
    const res = await axios.get(url, {
      responseType: "arraybuffer",
      headers: { "User-Agent": "Mozilla/5.0" },
    });
    writeFileSync(`public/properties/${name}.jpg`, res.data);
    console.log(`✓ ${name}.jpg`);
  } catch (err) {
    console.error(`✗ ${name}: ${err.message}`);
  }
}

console.log(`Downloading ${Object.keys(images).length} remaining failed images...\n`);

for (const [name, url] of Object.entries(images)) {
  await download(name, url);
}

console.log("\nDone!");