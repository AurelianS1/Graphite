/* jador_2: interview excerpt, 9:16 for TikTok. Times are seconds of work/voice.wav (the cut voice, 22.43 s).
   Talking shot = the podcast's own camera cuts (interviewer 0-3.70, 10.89-12.02, 14.81-15.90; guest elsewhere).
   Caption styles: s = white sans, r = red glow script, w = white glow script, R = big red glow sans. */
export const PLAN = {
  dur: 24.43,                     // the voice (22.43 s) + the closing card held 2 s
  drops: [],                      // no music bed: the user adds sound at posting
  labels: { tag: ['BANI', 'VERSURI'], free: ['BANI', 'ÎNCOACE'] },
  hook: { on: 0, off: 2.3, y: 0.512, lines: [['Un an a refuzat', 's'], ['banii', 'r']] },
  cards: [
    { on: 4.48, off: 6.26, obj: 'eyes',
      title: [['Adică', 4.48], ['cum?', 4.66]],
      title2: [['E', 4.84], ['un', 5.08], ['șantaj', 5.24]],
      sub: [['emoțional.', 5.94]], subStyle: 'hand' },
    { on: 9.10, off: 10.92, obj: 'tag',
      title: [['Îți', 9.12], ['fac', 9.22], ['versuri', 9.44]],
      sub: [['și', 9.84], ['îmi', 10.08], ['dai', 10.22], ['banii.', 10.28]] },
    { on: 14.30, off: 15.94, obj: 'mic',
      title: [['Își', 14.30], ['doresc', 14.52], ['să-și', 14.80]],
      title2: [['audă', 15.00], ['numele', 15.18]],
      sub: [['la', 15.36], ['microfon?', 15.42]], subStyle: 'hand' },
    { on: 15.94, off: 18.44, obj: 'heart',
      title: [['Să-i', 15.94], ['atingi', 16.12]],
      title2: [['la', 16.44], ['suflet,', 16.50]],
      sub: [['să-i', 16.94], ['faci', 17.16], ['pe', 17.40], ['acolo.', 17.71]] },
    { on: 21.60, off: 24.43, obj: 'free',
      title: [['Dați-mi', 21.60], ['bani', 21.84]],
      sub: [['încoace.', 22.04]], subStyle: 'hand', subBig: true },
  ],
  caps: [
    { on: 0.00, off: 0.70, lines: [[['Că', 0.0], ['timp', 0.12], ['de', 0.28]], [['un', 0.34], ['an', 0.50, 'w']]], dx: [-0.2, 0.35] },
    { on: 0.70, off: 1.76, lines: [[['de', 0.70], ['zile,', 0.84]], [['tu', 1.36]]], dx: [-0.2, 0.45] },
    { on: 1.76, off: 3.46, lines: [[['ai', 1.76], ['refuzat', 1.88]], [['să', 2.36], ['iei', 2.48], ['bani.', 2.78, 'R']]], dx: [-0.25, 0.2] },
    { on: 3.46, off: 3.92, lines: [[['Da,', 3.46]], [['mi', 3.54], ['se', 3.60], ['părea', 3.66]]], dx: [-0.4, 0.2] },
    { on: 3.92, off: 4.48, lines: [[['o', 3.92]], [['jecmăneală.', 4.00, 'r']]], dx: [-0.6, 0.1] },
    { on: 6.26, off: 7.10, lines: [[['Adică', 6.26], ['eu', 6.46], ['știu', 6.54]], [['că', 6.74], ['tu', 6.82], ['ai', 6.96]]], dx: [-0.2, 0.3] },
    { on: 7.10, off: 8.02, lines: [[['un', 7.10]], [['copil', 7.56, 'r']]], dx: [-0.5, 0.2] },
    { on: 8.02, off: 9.10, lines: [[['și', 8.02], ['că', 8.08], ['te-ai', 8.14]], [['căsătorit', 8.26]], [['de', 8.56], ['curând,', 8.66, 'w']]], dx: [-0.25, 0.15, 0.3] },
    { on: 10.92, off: 11.57, lines: [[['Mi', 10.92], ['se', 10.98], ['părea', 11.06]], [['că', 11.26], ['e', 11.44]]], dx: [-0.2, 0.4] },
    { on: 11.57, off: 12.30, lines: [[['o', 11.57], ['chestie', 11.66]], [['nașpa,', 12.00, 'r']]], dx: [-0.25, 0.35] },
    { on: 12.30, off: 13.08, lines: [[['dar', 12.30]], [['oamenii', 12.42]]], dx: [-0.45, 0.2] },
    { on: 13.08, off: 14.30, lines: [[['își', 13.08], ['doresc', 13.32]], [['treaba', 13.70], ['asta.', 14.02, 'w']]], dx: [-0.25, 0.3] },
    { on: 18.44, off: 19.22, lines: [[['Așa', 18.44], ['le', 18.61], ['place', 18.65]], [['lor.', 18.91, 'r']]], dx: [-0.2, 0.4] },
    { on: 19.22, off: 19.98, lines: [[['Dacă', 19.22], ['vouă', 19.44]], [['vă', 19.72], ['place,', 19.84]]], dx: [-0.25, 0.3] },
    { on: 19.98, off: 20.54, lines: [[['oameni', 19.98]], [['buni,', 20.36, 'w']]], dx: [-0.3, 0.35] },
    { on: 20.54, off: 21.60, lines: [[['păi', 20.54], ['eu', 20.62], ['vă', 20.70]], [['cânt,', 20.88, 'r']], [['măi.', 21.08]]], dx: [-0.25, 0.2, 0.45] },
  ],
};
