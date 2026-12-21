export const sims = [
  [
    'interrupteurs',
    'Interrupteurs et variateur|Schakelaars en dimmer|Switches and dimmer',
  ],
  ['moteurs', 'Moteur triphasé|Driefasenmotor|Three-phase motor'],
  ['regimes-de-terre', 'Schémas de terre|Aardingsstelsels|Earthing systems'],
];
export const lamp = (mode, [a, b, c], power) => {
  if (mode === 2) return a === b ? 100 : 0;
  if (mode === 3) return (a !== b) === c ? 100 : 0;
  return a ? (mode === 4 ? power : 100) : 0;
};
export const motor = (delta, poles, hz, slip) => ({
  volts: delta ? 400 : 400 / Math.sqrt(3),
  field: (120 * hz) / poles,
  rotor: ((120 * hz) / poles) * (1 - slip / 100),
});
export const book =
  'https://economie.fgov.be/sites/default/files/Files/Publications/files/RGIE-Annexe-Livre-1-Installations-a-basse-tenstion-et-a-tres-basse-tension-2026.pdf';
