const fs = require("fs");
const path = require("path");

const lucideDir = path.dirname(require.resolve("lucide-static/package.json"));
const iconsDir = path.join(lucideDir, "icons");

const lightDir = path.join(__dirname, "icons-light");
const darkDir = path.join(__dirname, "icons-dark");

fs.mkdirSync(lightDir, { recursive: true });
fs.mkdirSync(darkDir, { recursive: true });

const files = fs.readdirSync(iconsDir).filter((f) => f.endsWith(".svg"));

for (const file of files) {
  const svg = fs.readFileSync(path.join(iconsDir, file), "utf8");
  fs.writeFileSync(
    path.join(lightDir, file),
    svg.replace('stroke="currentColor"', 'stroke="black"'),
  );
  fs.writeFileSync(
    path.join(darkDir, file),
    svg.replace('stroke="currentColor"', 'stroke="white"'),
  );
}

console.log(`Built ${files.length} icons (light + dark)`);
