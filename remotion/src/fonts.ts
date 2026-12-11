import {continueRender, delayRender, staticFile} from 'remotion';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/700.css';
import '@fontsource/inter/800.css';

const FILES: [string, string, string][] = [
  ['Lexend', 'Lexend-500.ttf', '500'],
  ['Lexend', 'Lexend-600.ttf', '600'],
  ['Lexend', 'Lexend-700.ttf', '700'],
  ['Outfit', 'Outfit-400.ttf', '400'],
  ['Outfit', 'Outfit-500.ttf', '500'],
  ['Outfit', 'Outfit-600.ttf', '600'],
  ['Outfit', 'Outfit-700.ttf', '700'],
];

if (typeof window !== 'undefined' && 'FontFace' in window) {
  const handle = delayRender('Schriften laden');
  Promise.all(
    FILES.map(([family, file, weight]) => {
      const f = new FontFace(family, `url(${staticFile('fonts/' + file)})`, {weight});
      return f.load().then((loaded) => document.fonts.add(loaded));
    }),
  )
    .then(() => document.fonts.ready)
    .then(() => continueRender(handle))
    .catch((e) => {
      console.error(e);
      continueRender(handle);
    });
}
