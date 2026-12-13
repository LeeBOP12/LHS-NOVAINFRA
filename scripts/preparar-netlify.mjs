import { cpSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const destination = resolve(root, "dist");
const pagesUrl = "https://leebop12.github.io/LHS-NOVAINFRA/";
const productionUrl = "https://lhsnovainfra.com/";
const isPreview = Boolean(process.env.CONTEXT && process.env.CONTEXT !== "production");

for (const folder of ["assets", "css", "js"]) {
  cpSync(resolve(root, folder), resolve(destination, folder), {
    recursive: true,
    filter: (path) => !path.endsWith(".gitkeep"),
  });
}

const files = [
  "index.html",
  "servicio.html",
  "politica-de-privacidad.html",
  "sitemap.xml",
  "robots.txt",
  "js/service-detail.js",
];

for (const file of files) {
  const output = resolve(destination, file);
  mkdirSync(dirname(output), { recursive: true });
  let text = readFileSync(resolve(root, file), "utf8").replaceAll(pagesUrl, productionUrl);
  if (isPreview && file.endsWith(".html") && !text.includes('name="robots"')) {
    text = text.replace("</head>", '  <meta name="robots" content="noindex, follow">\n</head>');
  }
  writeFileSync(output, text);
}

console.log("Sitio preparado en dist para " + productionUrl);
