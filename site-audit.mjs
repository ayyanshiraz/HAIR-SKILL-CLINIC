import fs from "node:fs";
import path from "node:path";

const appDir = path.resolve(process.cwd(), "src/app");

function walkFiles(dir, result = []) {
  if (!fs.existsSync(dir)) return result;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(full, result);
    } else if (/\.(tsx|ts|jsx|js|mdx)$/.test(entry.name)) {
      result.push(full);
    }
  }
  return result;
}

function inspectFile(fullPath) {
  const relPath = path.relative(process.cwd(), fullPath).replace(/\\/g, "/");
  const content = fs.readFileSync(fullPath, "utf8");
  const lines = content.split("\n");

  const headings = [];
  const links = new Set();
  const prices = new Set();

  lines.forEach((line, idx) => {
    const lineNum = idx + 1;

    const hMatch = line.match(/<(h[1-6])\b[^>]*>(.*?)<\/\1>/i);
    if (hMatch) {
      const text = hMatch[2].replace(/<[^>]+>/g, "").trim();
      if (text) headings.push(`L${lineNum} <${hMatch[1]}>: ${text}`);
    }

    for (const m of line.matchAll(/href=["'`]([^"'`]+)["'`]/g)) {
      links.add(m[1]);
    }

    for (const p of line.matchAll(/(?:PKR|Rs\.?)\s*[\d,]+/gi)) {
      prices.add(p[0].trim());
    }
  });

  const hasNoindex = /noindex/i.test(content);
  const mainCount = (content.match(/<main\b/gi) || []).length;

  return {
    file: relPath,
    lines: lines.length,
    hasNoindex,
    mainCount,
    headings: headings.slice(0, 20),
    links: [...links],
    samplePrices: [...prices].slice(0, 10),
  };
}

const files = walkFiles(appDir);
const report = files.map(inspectFile);

// Aggregate broken/retired blog or internal link patterns across the whole site
const allLinks = new Map();
for (const item of report) {
  for (const href of item.links) {
    if (!allLinks.has(href)) allLinks.set(href, []);
    allLinks.get(href).push(item.file);
  }
}

const summary = {
  totalFilesScanned: report.length,
  filesWithNoindex: report.filter((r) => r.hasNoindex).map((r) => r.file),
  filesWithMultipleMain: report
    .filter((r) => r.mainCount > 1)
    .map((r) => ({ file: r.file, mainCount: r.mainCount })),
  pages: report,
};

fs.writeFileSync("site-audit.json", JSON.stringify(summary, null, 2));
console.log(
  `Scanned ${report.length} files -> saved site-audit.json | noindex files: ${summary.filesWithNoindex.length}`
);