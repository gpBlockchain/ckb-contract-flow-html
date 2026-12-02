#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const NEW_SITE = "https://retricsu.github.io/community-scripts";
const NEW_REPO = "https://github.com/RetricSu/community-scripts";
const root = path.join(__dirname, "..");
const out = path.join(root, "out");

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

function page(dest) {
  const escaped = JSON.stringify(dest);
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Moved to community-scripts</title>
  <link rel="canonical" href="${dest}">
  <meta http-equiv="refresh" content="0;url=${dest}">
  <script>location.replace(${escaped} + location.search + location.hash);</script>
  <style>
    body { font-family: system-ui, sans-serif; max-width: 40rem; margin: 3rem auto; padding: 0 1.25rem; line-height: 1.6; color: #111; }
    a { color: #0969da; }
  </style>
</head>
<body>
  <h1>本项目已迁移 / This project has moved</h1>
  <p>请前往新仓库 <a href="${NEW_REPO}">RetricSu/community-scripts</a>。</p>
  <p>The canonical home is now <a href="${NEW_REPO}">RetricSu/community-scripts</a>.</p>
  <p>对应页面 / This page: <a href="${dest}">${dest}</a></p>
</body>
</html>
`;
}

function write(file, contents) {
  fs.writeFileSync(path.join(out, file), contents);
}

const contractsDir = path.join(root, "contracts");
const ids = fs.readdirSync(contractsDir).filter((name) =>
  fs.statSync(path.join(contractsDir, name)).isDirectory()
);

write("index.html", page(`${NEW_SITE}/`));
write("tx.html", page(`${NEW_SITE}/tx.html`));
for (const id of ids) {
  write(`${id}.html`, page(`${NEW_SITE}/${id}.html`));
}

write(
  "404.html",
  `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Moved to community-scripts</title>
  <style>
    body { font-family: system-ui, sans-serif; max-width: 40rem; margin: 3rem auto; padding: 0 1.25rem; line-height: 1.6; color: #111; }
    a { color: #0969da; }
  </style>
  <script>
    (function () {
      var prefix = "/ckb-contract-flow-html";
      var path = location.pathname;
      if (path.indexOf(prefix) === 0) path = path.slice(prefix.length);
      if (!path) path = "/";
      location.replace(${JSON.stringify(NEW_SITE)} + path + location.search + location.hash);
    })();
  </script>
</head>
<body>
  <h1>本项目已迁移 / This project has moved</h1>
  <p>请前往新仓库 <a href="${NEW_REPO}">RetricSu/community-scripts</a>。</p>
  <p>The canonical home is now <a href="${NEW_REPO}">RetricSu/community-scripts</a>.</p>
  <p>在线入口 / Live portal: <a href="${NEW_SITE}/">${NEW_SITE}/</a></p>
</body>
</html>
`
);

write(
  "llms.txt",
  `# Moved

This project has been archived.

Canonical repository: ${NEW_REPO}
Live portal: ${NEW_SITE}/
llms.txt: ${NEW_SITE}/llms.txt
`
);

console.log(`wrote ${2 + ids.length} html redirects + 404.html + llms.txt to ${out}`);
