// Production-only installs do not include Husky.
if (process.env.CI !== "true" && (await Bun.file("node_modules/husky/package.json").exists())) {
  const { default: husky } = await import("husky");
  const message = husky();
  if (message) console.log(message);
}
