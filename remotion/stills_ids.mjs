// Render named Still compositions once-bundled: node stills_ids.mjs <outDir> id1 id2 ...
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'path';
const [out, ...ids] = process.argv.slice(2);
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
for (const id of ids) {
  const composition = await selectComposition({serveUrl, id});
  await renderStill({serveUrl, composition, frame: 0, output: `${out}/${id}.png`, imageFormat: 'png'});
  console.log('ok', id);
}
