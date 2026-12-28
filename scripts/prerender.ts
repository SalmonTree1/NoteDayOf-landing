import { readFile, writeFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { App } from "../src/App";

const path = "dist/index.html";
const html = await readFile(path, "utf8");
const placeholder = '<div id="root"></div>';
if (!html.includes(placeholder)) throw new Error("Root placeholder not found in dist/index.html");

const markup = renderToStaticMarkup(createElement(App));
await writeFile(path, html.replace(placeholder, `<div id="root">${markup}</div>`));
