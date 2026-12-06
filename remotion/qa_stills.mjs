// QA helper: bundle once, render a strip of stills per composition at given fractions.
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'path';
const [out, ...ids] = process.argv.slice(2);
const fr = [0.04, 0.13, 0.25, 0.38, 0.5, 0.62, 0.75, 0.86, 0.97];
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
for (const id of ids) {
  const comp = await selectComposition({serveUrl, id});
  for (let i = 0; i < fr.length; i++) {
    const frame = Math.floor(comp.durationInFrames * fr[i]);
    await renderStill({serveUrl, composition: comp, frame, output: `${out}/${id}_${i}.png`, scale: 0.3, chromiumOptions: {gl: 'swangle'}});
  }
  console.log('done', id);
}
