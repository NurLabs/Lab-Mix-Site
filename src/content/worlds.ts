/** The worlds in Customize. `art` is the backdrop in public/img/worlds (The Lab has none: it takes the colours of the lab you play in). */
export type World = { name: string; line: string; stars: number; art?: string }

export const WORLDS: World[] = [
  { name: 'The Lab', line: 'Where every mix begins.', stars: 0 },
  { name: 'Starfall Peak', line: 'Pour under a falling sky.', stars: 15, art: 'stars' },
  { name: 'Sakura Gate', line: 'Petals, lanterns, dusk.', stars: 25, art: 'sakura' },
  { name: 'Jade Valley', line: 'Quiet hills. Steady hands.', stars: 30, art: 'matcha' },
  { name: 'Glowcap Hollow', line: 'Something lives behind that door.', stars: 35, art: 'gnome' },
  { name: 'Aurora Eve', line: 'Snow, lights and one big tree.', stars: 35, art: 'winter' },
  { name: 'Ember Towers', line: 'The last light before the storm.', stars: 40, art: 'comic' },
  { name: 'Ink Storm', line: 'Black ink. Loud colour.', stars: 45, art: 'manga' },
  { name: 'Midnight Arcade', line: 'Insert coin to continue.', stars: 50, art: 'arcade' },
  { name: 'Neon District', line: 'The rain never stops here.', stars: 55, art: 'neon' },
]
