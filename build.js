const esbuild = require('esbuild');
const packageJson = require('./package.json');

const shared = {
  entryPoints: ['src/index.ts'],
  bundle: true,
  minify: true,
  treeShaking: true,
  sourcemap: true,
  target: 'es2020',
  logLevel: 'info',
  external: Object.keys(packageJson.peerDependencies),
};

const build = async () => {
  await esbuild.build({
    ...shared,
    format: 'cjs',
    outfile: packageJson.main,
  });

  await esbuild.build({
    ...shared,
    format: 'esm',
    outfile: packageJson.module,
  });

  await esbuild.build({
    entryPoints: ['src/assets/css/index.css'],
    outfile: packageJson.exports['./css'],
    bundle: true,
    minify: true,
    sourcemap: true,
    logLevel: 'info',
  });
};

build().catch((e) => {
  console.error(e);
  process.exit(1);
});
