/* Plan: "Un meci este pierdut..." (Romanian, 9:16 for TikTok).
   Times are seconds on the final video (= seconds of work/voice.wav), every word on its onset checked on work/wave_words.png.
   The take has three camera shots: wide (0-1.70), close-up (1.70-15.97), the host (15.97-end).
   Caption y (fraction of the height) follows the face: on the chest in the wide shot and on the host,
   above the face (over the cap) on the close-ups, where the face fills the frame down to the chin.
   Caption styles: s = white sans, r = red glow script, w = white glow script, R = big red glow sans. */
export const PLAN = {
  dur: 23.40,                     // the voice (21.37 s) + the closing card held 2 s
  drops: [],                      // no music in this edit (the user adds a bed when posting)
  clockRing: 2.20,                // clock card opens 1.70, "pierzi" at 3.90
  punch: 0.54,                    // glove card opens 7.06, the second "bătaie" at 7.60
  droop: 1.40,                    // flag card opens 14.21, "Este pierdută" from 15.54
  // the TikTok hook: on screen from the first frame, above the face, under the top bar, clear of the right-hand buttons
  hook: { on: 0.0, off: 1.70, y: 0.134, size: 0.043, lines: [[['Meciul'], ['se'], ['pierde']], [['în'], ['minte', 'r']]] },
  cards: [
    { on: 1.70, off: 4.40, obj: 'clock',
      title: [['momentul', 1.72]],
      title2: [['în', 2.28], ['care', 2.36], ['tu', 2.78], ['crezi', 3.30]],
      sub: [['că', 3.68], ['îl', 3.74], ['pierzi.', 3.90]], subStyle: 'hand' },
    { on: 7.06, off: 8.40, obj: 'glove',
      title: [['o', 7.06], ['să', 7.22], ['mănânci', 7.34]],
      title2: [['bătaie,', 7.60]],
      sub: [['sigur.', 7.88]], subStyle: 'hand' },
    { on: 9.58, off: 10.86, obj: 'medal',
      title: [['să', 9.58], ['fii', 9.72], ['sigur', 10.04]],
      sub: [['că', 10.40], ['câștigi.', 10.50]], subStyle: 'hand' },
    { on: 14.21, off: 16.36, obj: 'flag',
      title: [['crezând', 14.21], ['că', 14.75]],
      title2: [['o', 14.85], ['să', 14.93], ['pierzi.', 14.97]],
      sub: [['Este', 15.54], ['pierdută.', 15.76]], subStyle: 'hand' },
    { on: 18.50, off: 20.10, obj: 'ball',
      title: [['meciul', 18.56]],
      title2: [['se', 18.82], ['câștigă', 18.94]],
      sub: [['nu', 19.42], ['pe', 19.48], ['teren,', 19.66]], subStyle: 'hand' },
    { on: 20.10, off: 23.40, obj: 'trophy',
      title: [['se', 20.10], ['câștigă', 20.46]],
      sub: [['pe', 20.88], ['culoare.', 21.10]], subBig: true },
  ],
  caps: [
    // wide shot: one line at a time on the chest, under the chin, left of the TikTok buttons
    { on: 0.00, off: 0.48, y: 0.61, x: 0.417, lines: [[['Un', 0.0], ['meci', 0.14]]] },
    { on: 0.48, off: 1.26, y: 0.61, x: 0.417, lines: [[['este', 0.48], ['pierdut', 0.58, 'w']]] },
    { on: 1.26, off: 1.70, y: 0.61, x: 0.417, lines: [[['în', 1.26]]] },
    // close-ups: above the face
    { on: 4.40, off: 5.58, y: 0.218, lines: [[['Dacă', 4.46], ['tu', 4.62]], [['te', 4.80], ['sui', 4.98]], [['în ring', 5.28, 'r']]], dx: [-0.3, 0.25, 0.45] },
    { on: 5.58, off: 6.52, y: 0.218, lines: [[['și', 5.58], ['crezi', 5.74]], [['că', 6.04], ['o', 6.08], ['să', 6.16]], [['mănânci', 6.24]]], dx: [-0.25, 0.3, 0] },
    { on: 6.52, off: 7.06, y: 0.218, lines: [[['bătaie,', 6.52, 'r']]] },
    { on: 8.40, off: 9.58, y: 0.218, lines: [[['Tu', 8.42], ['trebuie', 8.48]], [['să', 8.68], ['te', 8.76], ['duci', 8.88]], [['și', 9.28]]], dx: [-0.25, 0.3, -0.1] },
    { on: 10.86, off: 12.66, y: 0.218, lines: [[['Trebuie', 10.91], ['să', 11.22], ['ai', 11.30]], [['această', 11.40]], [['mentalitate.', 11.78, 'r']]], dx: [-0.2, 0.3, 0] },
    { on: 12.66, off: 13.55, y: 0.218, lines: [[['Nu', 12.70], ['poți', 12.89]], [['să', 13.19], ['mergi', 13.25]]], dx: [-0.3, 0.3] },
    { on: 13.55, off: 14.21, y: 0.218, lines: [[['într-o', 13.55]], [['luptă', 13.81, 'r']]], dx: [-0.2, 0.35] },
    // the host: on the chest
    { on: 16.36, off: 17.32, y: 0.555, x: 0.417, lines: [[['Aveam', 16.42]], [['un', 16.70], ['prieten', 16.74]], [['care', 16.98], ['îmi', 17.14]]], dx: [-0.3, 0.25, -0.1] },
    { on: 17.32, off: 17.86, y: 0.555, x: 0.417, lines: [[['spunea', 17.32]], [['că', 17.52], ['și', 17.62], ['la', 17.74]]], dx: [-0.25, 0.3] },
    { on: 17.86, off: 18.50, y: 0.555, x: 0.417, lines: [[['fotbal,', 17.86, 'r']]] },
  ],
};
