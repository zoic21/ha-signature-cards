import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const root = fileURLToPath(new URL("../", import.meta.url));
const pkg = JSON.parse(await readFile(join(root, "package.json"), "utf8"));
const manifest = JSON.parse(await readFile(join(root, "hacs.json"), "utf8"));
const filename = `${pkg.name}.js`;
if (manifest.filename !== filename) throw new Error(`The HACS manifest must reference ${filename}`);

const options = {
  absWorkingDir:root, bundle:true, minify:true, format:"esm", target:"es2022", charset:"utf8", write:false,
  banner:{js:`/*! Signature Cards v${pkg.version} | GPL-3.0-only */`},
};
const editorName = "ha-signature-editor.js";
const editor = await build({...options, entryPoints:["src/editor.js"], outfile:`dist/${editorName}`});
const hash = createHash("sha256").update(editor.outputFiles[0].contents).digest("hex").slice(0,16);
// Keep shared rendering code in the main file so viewing the dashboard needs just one request.
const runtime = await build({...options, entryPoints:["src/index.js"], outfile:`dist/${filename}`, plugins:[{
  name:"editor-url",
  setup(builder) {
    builder.onResolve({filter:/^\.\/editor\.js$/}, () => ({path:`./${editorName}?v=${hash}`,external:true}));
  },
}]});

const check = process.argv.includes("--check");
if (!check) await mkdir(join(root,"dist"), {recursive:true});
for (const {path,contents} of [...runtime.outputFiles,...editor.outputFiles]) {
  if (check) {
    const existing = await readFile(path);
    if (!existing.equals(contents)) throw new Error(`Outdated bundle ${path}. Run npm run build.`);
  } else await writeFile(path,contents);
}
