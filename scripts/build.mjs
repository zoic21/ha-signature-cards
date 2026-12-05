import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const root = fileURLToPath(new URL("../", import.meta.url));
const pkg = JSON.parse(await readFile(join(root, "package.json"), "utf8"));
const manifest = JSON.parse(await readFile(join(root, "hacs.json"), "utf8"));
const filename = `${pkg.name}.js`;
if (manifest.filename !== filename) {
  throw new Error(`The HACS manifest must reference ${filename}`);
}

const output = join(root, "dist", filename);
const result = await build({
  absWorkingDir: root,
  entryPoints: ["src/index.js"],
  outfile: output,
  bundle: true,
  minify: true,
  format: "esm",
  target: "es2022",
  charset: "utf8",
  write: false,
  banner: { js: `/*! Signature Cards v${pkg.version} | GPL-3.0-only */` },
});
const bundle = result.outputFiles[0].contents;

if (process.argv.includes("--check")) {
  const committed = await readFile(output).catch((err) => {
    if (err.code !== "ENOENT") throw err;
    return null;
  });
  if (!committed || !committed.equals(bundle)) {
    throw new Error("The distributed JavaScript is missing or out of date. Run npm run build.");
  }
} else {
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, bundle);
}
