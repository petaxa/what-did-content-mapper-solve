import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { transformerTwoslash } from "@shikijs/twoslash";
import { codeToHtml } from "shiki";
import { sourceLocation, virtualLines, virtualLocation } from "../examples/typecheck.ts";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const errorCode = 2339;
const source = `// @errors: ${errorCode}\n${virtualLines.join("\n")}`;
const output = await codeToHtml(source, {
  lang: "ts",
  theme: "dark-plus",
  transformers: [transformerTwoslash()],
});

const errorLine = /<div class="twoslash-meta-line twoslash-error-line">([^<]+)<\/div>/g;
const errors = [...output.matchAll(errorLine)];
if (errors.length !== 1) {
  throw new Error(`Expected one Twoslash diagnostic, received ${errors.length}`);
}

const errorText = errors[0][1];
const diagnosticMessage = `${errorText}ts(${errorCode})`;
const codeHtml = output.replace(errorLine, "");
const baseLocation = `<strong>${virtualLocation}</strong>`;
const hoverHtml = `<div class="technical-diagnostic" role="note"><p class="technical-diagnostic__message">${diagnosticMessage}</p><div class="technical-diagnostic__location"><span>位置情報</span>${baseLocation}</div></div>`;
const originalHtml = `${codeHtml}${hoverHtml}`;
const mappedHtml = originalHtml.replace(
  baseLocation,
  `<del>${virtualLocation}</del><span class="technical-diagnostic__arrow" aria-hidden="true">→</span><strong>${sourceLocation}</strong>`,
);

if (mappedHtml === originalHtml) {
  throw new Error("Could not rewrite the Twoslash output location");
}

const destination = resolve(root, "generated/diagnostic.json");
await mkdir(dirname(destination), { recursive: true });
await writeFile(
  destination,
  `${JSON.stringify({ diagnosticMessage, originalHtml, mappedHtml }, null, 2)}\n`,
);
