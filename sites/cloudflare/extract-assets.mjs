// Reuse the production Sites build and move its public files to edge static assets.
import { mkdir, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createHandler } from "../dist/server/index.js";
const here = dirname(fileURLToPath(import.meta.url));
const output = join(here, "public");
const handler = createHandler(false);
const files = [
  ["/", "index.html"], ["/app.js", "app.js"], ["/style.css", "style.css"],
  ["/acorra-mark.svg", "acorra-mark.svg"], ["/favicon.svg", "favicon.svg"],
  ...["curious","calm","watchful","concerned","screaming","celebrating","relieved","greeting"].map(n => ["/assets/sandy/v2/"+n+".webp","assets/sandy/v2/"+n+".webp"]),
  ...["spring","summer","autumn","winter","sandy-carry","sandy-stash","sandy-winter-rest","sandy-winter-gold"].map(n => ["/assets/seasons/v1/"+n+".webp","assets/seasons/v1/"+n+".webp"]),
];
await rm(output,{recursive:true,force:true});
for (const [route, name] of files) {
  const response = await handler(new Request("https://acorra.invalid"+route), {});
  if (!response.ok) throw new Error("Unable to extract "+route+": "+response.status);
  const bytes = new Uint8Array(await response.arrayBuffer());
  if (!bytes.length) throw new Error("Empty file: "+route);
  const path = join(output,name);
  await mkdir(dirname(path),{recursive:true});
  await writeFile(path,bytes);
}
await writeFile(join(output,"_headers"), [
  "/*",
  "  X-Content-Type-Options: nosniff",
  "  Referrer-Policy: no-referrer",
  "  Permissions-Policy: camera=(), microphone=(), geolocation=()",
  "  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; font-src 'self'; object-src 'none'; base-uri 'none'; form-action 'self'",
  "",
].join("\n"));
console.log("Extracted "+files.length+" public assets from the existing Sites bundle.");
