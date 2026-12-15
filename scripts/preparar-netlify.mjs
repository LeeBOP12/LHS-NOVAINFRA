import { cpSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { minify as minifyHtml } from "html-minifier-terser";
import { transform as minifyCss } from "lightningcss";
import { minify as minifyJs } from "terser";

const root = fileURLToPath(new URL("../", import.meta.url));
const destination = resolve(root, "dist");
const pagesUrl = "https://leebop12.github.io/LHS-NOVAINFRA/";
const productionUrl = "https://lhsnovainfra.com/";
const { CONTEXT, CF_PAGES, SITE_INDEXABLE } = process.env;
const isPreview = Boolean((CONTEXT && CONTEXT !== "production") || (CF_PAGES && SITE_INDEXABLE !== "1"));

rmSync(destination, { recursive: true, force: true });

for (const folder of ["assets", "css", "js"]) {
  cpSync(resolve(root, folder), resolve(destination, folder), {
    recursive: true,
    filter: (path) => !path.endsWith(".gitkeep") && path !== resolve(root, "assets/images/logo-lhs-symbol.png"),
  });
}

const files = [
  "_headers",
  "index.html",
  "servicio.html",
  "politica-de-privacidad.html",
  "sitemap.xml",
  "robots.txt",
];

for (const file of files) {
  const output = resolve(destination, file);
  let text = readFileSync(resolve(root, file), "utf8").replaceAll(pagesUrl, productionUrl);
  if (isPreview && file.endsWith(".html") && !text.includes('name="robots"')) {
    text = text.replace("</head>", '  <meta name="robots" content="noindex, follow">\n</head>');
  }
  if (file.endsWith(".html")) {
    text = await minifyHtml(text, {
      collapseWhitespace: true,
      conservativeCollapse: true,
      removeComments: true,
    });
  }
  writeFileSync(output, text);
}

for (const file of readdirSync(resolve(destination, "css"), { recursive: true })) {
  if (!file.endsWith(".css")) continue;
  const output = resolve(destination, "css", file);
  const { code } = minifyCss({ filename: file, code: readFileSync(output), minify: true });
  writeFileSync(output, code);
}

for (const file of readdirSync(resolve(destination, "js"), { recursive: true })) {
  if (!file.endsWith(".js")) continue;
  const output = resolve(destination, "js", file);
  const source = readFileSync(output, "utf8").replaceAll(pagesUrl, productionUrl);
  const { code } = await minifyJs(source, { module: true });
  writeFileSync(output, code);
}

console.log("Sitio preparado en dist para " + productionUrl);
