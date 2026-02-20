const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const query = (process.argv[2] || "").trim().toLowerCase();

let isDark = false;
try {
  execSync("defaults read -g AppleInterfaceStyle", { stdio: "pipe" });
  isDark = true;
} catch {}

const lucideDir = path.dirname(require.resolve("lucide-static/package.json"));
const iconsDir = path.join(lucideDir, "icons");
const previewDir = path.join(__dirname, isDark ? "icons-dark" : "icons-light");
const tags = require("lucide-static/tags.json");

const iconNames = fs
  .readdirSync(iconsDir)
  .filter((f) => f.endsWith(".svg"))
  .map((f) => f.replace(".svg", ""));

const matches = iconNames.filter((name) => {
  if (!query) return true;
  if (name.includes(query)) return true;
  const iconTags = tags[name] || [];
  return iconTags.some((tag) => tag.toLowerCase().includes(query));
});

const items = matches.slice(0, 50).map((name) => {
  const svgPath = path.join(iconsDir, `${name}.svg`);
  const svgContent = fs.readFileSync(svgPath, "utf8");
  const iconTags = tags[name] || [];

  return {
    uid: name,
    title: name,
    subtitle: iconTags.length ? iconTags.join(", ") : "No tags",
    arg: name,
    icon: { path: path.join(previewDir, `${name}.svg`) },
    mods: {
      shift: {
        subtitle: "Copy SVG to clipboard",
        arg: svgContent,
      },
      cmd: {
        subtitle: `Open ${name} on lucide.dev`,
        arg: `https://lucide.dev/icons/${name}`,
      },
    },
  };
});

process.stdout.write(JSON.stringify({ items }));
