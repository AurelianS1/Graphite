/* puya_2 (9:16 TikTok): „Foamea este cel mai bun profesor” — the host's line, the guest's answer, the good moments that make him lazy.
   Times are seconds of work/voice.wav (5 ranges of the take, jump cuts). Every word on screen is spoken, in Romanian.
   Safe zone (TikTok 1080x1920): cards and captions kept off the top bar, the bottom ~19% and the right-hand buttons.
   Captions sit on the chest in the wide shots (y 0.62), below the host's chin (0.765), and above the head in the close-ups (0.145). */
export const PLAN = {
  dur: 22.633,
  drops: [],
  clockRing: 9,
  labels: {
    calendar: [['IAN', 'FEB', 'MAR', 'APR', 'MAI', 'IUN', 'IUL', 'AUG', 'SEP', 'OCT', 'NOI', 'DEC'], 'LUNA'],
    card: 'CONFORT',
  },
  layout: { v: { G: 0.6, cy: 0.43, t1: 0.178, t2: 0.226, tS: 0.046, sub: 0.612, subS: 0.044, subH: 0.06, subX: -0.03,
                  cap: 0.56, capS: 0.048, capX: -0.075 } },
  capShadow: 'strong',            // the guest's white T-shirt sits behind the captions
  hook: { on: 0, off: 2.233, y: 0.128, size: 0.038, lines: [[['Foamea'], ['te'], ['face']], [['să'], ['reușești', 'r']]] },
  cards: [
    { on: 2.233, off: 4.38, obj: 'plate',
      title: [['Foamea', 2.40], ['este', 2.72]],
      title2: [['cel', 2.97], ['mai', 3.33], ['bun', 3.50]],
      sub: [['profesor.', 3.72]], subStyle: 'hand' },
    { on: 6.867, off: 8.83, obj: 'eyes',
      title: [['Mie', 6.99], ['mi-e', 7.51], ['teamă', 7.91]],
      title2: [['mai', 8.38], ['mult', 8.55]] },
    { on: 10.79, off: 12.92, obj: 'calendar',
      title: [['Pe', 10.79], ['mine', 10.93]],
      title2: [['m-au', 11.10], ['călit', 11.31]],
      sub: [['momentele', 11.65], ['proaste.', 12.27]], subStyle: 'hand', subScale: 0.66 },
    { on: 15.98, off: 18.333, obj: 'card',
      title: [['mai', 15.98], ['greu', 16.12]],
      title2: [['în', 16.48], ['momentele', 16.69]],
      sub: [['bune', 17.17], ['să', 17.50], ['nu...', 17.72]], subStyle: 'hand', subScale: 0.8 },
    { on: 19.05, off: 20.88, obj: 'pillow',
      title: [['Patul', 19.05], ['călduț', 19.27]],
      sub: [['te', 19.65], ['trage', 20.08]], subStyle: 'hand' },
  ],
  caps: [
    // the host (0-2.23): under the chin (his head is bowed at first), the hook above the head
    { on: 0.00, off: 0.52, y: 0.75, lines: [[['Că', 0.0], ['mi', 0.13], ['se', 0.2], ['pare', 0.24], ['că', 0.42]]] },
    { on: 0.52, off: 0.97, y: 0.75, lines: [[['toți', 0.52], ['oamenii', 0.74]]] },
    { on: 0.97, off: 1.63, y: 0.73, lines: [[['care', 0.97], ['au', 1.07], ['avut', 1.17]], [['foame', 1.33, 'r']]], dx: [-0.2, 0.4] },
    { on: 1.63, off: 2.233, y: 0.75, lines: [[['au', 1.63], ['reușit.', 1.71, 'r']]] },
    // the guest, wide shot: on the chest
    { on: 4.38, off: 6.25, lines: [[['Foamea,', 4.40]], [['frigul...', 4.92, 'r']]], dx: [-0.3, 0.3] },
    { on: 6.25, off: 6.867, lines: [[['Exact.', 6.25]]] },
    { on: 8.83, off: 9.88, lines: [[['de', 8.83], ['momentele', 9.06]], [['bune', 9.60, 'r']]], dx: [-0.15, 0.35] },
    { on: 9.88, off: 10.79, lines: [[['decât', 9.88], ['de', 10.17], ['alea', 10.24]], [['proaste.', 10.45, 'r']]], dx: [-0.15, 0.3] },
    { on: 12.92, off: 13.66, lines: [[['Momentele', 12.95]], [['bune', 13.43]]], dx: [-0.2, 0.35] },
    { on: 13.66, off: 14.667, lines: [[['mă', 13.66]], [['lenevesc.', 13.85, 'r']]], dx: [-0.3, 0.15] },
    // the close-up: the face fills the frame, so the line goes above the head
    { on: 14.667, off: 15.98, y: 0.19, lines: [[['De-aia', 14.70], ['mi-e...', 15.26]]] },
    { on: 18.333, off: 19.05, y: 0.19, lines: [[['E', 18.37], ['mai', 18.47], ['comod.', 18.66, 'w']]] },
    { on: 20.88, off: 22.633, y: 0.205, lines: [[['la', 20.88], ['somn.', 20.99, 'r']], [['Da.', 22.11]]], dx: [0, 0.6] },
  ],
};
