// Build new: makes app-new.js, the whole app as one small file for phones and computers with a current browser.
// Fetching the app's 146 files one by one took a slow phone about 6 seconds; one file takes about 3. index.html
// loads it. Edit app.js and the folders, never this file. Run by npm run build, after anything in the app changes.
import { build } from 'esbuild';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const app = fileURLToPath(new URL('..', import.meta.url));
const result = await build({
  entryPoints: [join(app, 'app.js')],
  outfile: join(app, 'app-new.js'),
  bundle: true,
  format: 'esm',
  target: 'es2020',
  minify: true,
  legalComments: 'none',
  logLevel: 'warning',
  metafile: true,
});
const size = Object.values(result.metafile.outputs)[0].bytes;
console.log(`app-new.js: ${Math.round(size / 1024)} KB for current browsers`);
