/** What's new, newest first. Add each version here before it goes out. */
export type Release = {
  version: string
  date: string
  title: string
  intro: string
  added?: string[]
  improved?: string[]
  fixed?: string[]
}

export const RELEASES: Release[] = [
  {
    version: '1.0.3',
    date: 'December 2026',
    title: 'The big makeover',
    intro: 'New art everywhere, a trophy shelf, and a lighter game for slower phones.',
    added: [
      'The story is redrawn as a full-colour manhwa comic.',
      'A painted map: every lab has its own artwork, a chapter card and a story panel to discover.',
      'Quick jumps between labs, and a button that takes you back to your level.',
      'Customize: 10 worlds, each with its own background, glass and juice colours. Unlock them with the stars you earn.',
      '26 achievements with badges to collect, points and player levels.',
      'Sneak peeks of labs, levels and worlds that are still being made.',
      'A new home screen and an opening animation.',
    ],
    improved: [
      'Pouring is smoother, and slower phones switch to a lighter mode by themselves.',
      'Tubes are bigger and stay the same size on every level.',
      'The buttons and the top bar fit small phones properly.',
      'Hints show which tube to pour from first, then where to pour.',
    ],
    fixed: [
      'Hint highlights no longer stay on.',
      'Asking for the same hint again before you make a move no longer uses up another one.',
    ],
  },
  {
    version: '1.0.2',
    date: 'December 2026',
    title: 'Music and a new look',
    intro: 'The lab gets a soundtrack, and your tubes get dressed up.',
    added: [
      'Background music for the menu and the levels. You can turn it off in Settings.',
      'Skins for tubes, liquids and backgrounds, unlocked with stars.',
      'Three themed packs: Winter Holiday, Gnome Garden and Arcade Fighter.',
    ],
    improved: ['Pip has a new anime look.', 'How to play now opens here on the website, so it is always up to date.'],
    fixed: ["Vibration can be felt on phones where the system's touch vibration is turned off."],
  },
  {
    version: '1.0.1',
    date: 'November 2026',
    title: 'Fairer stars',
    intro: 'Clearer goals, kinder stars and an easier way into the next lab.',
    added: [
      'Every level has a move limit, with a counter that turns red near the end.',
      'Out of moves? Watch an optional video for 5 more, once per try.',
      'Map levels are coloured by your best stars.',
    ],
    improved: [
      'Stars are more generous: the meter stays full for the first half of the timer.',
      "The next lab opens with 45 of a lab's 75 stars. You used to need all 75.",
      'A star you lose blinks before it turns grey.',
    ],
  },
  {
    version: '1.0.0',
    date: 'November 2026',
    title: 'The lab opens',
    intro: 'The first version of Lab Mix.',
    added: [
      '200 levels in 8 themed labs, from the Basement Lab to the Space Station.',
      'Mystery layers, the slim tube and levels with a single spare tube.',
      'The stability fuse, three-star scoring and the KA-BOOM.',
      'Undo, hints, restart and an extra half tube.',
      'The story of Prof. Fizzwick and Pip, the new intern.',
    ],
  },
]

export const LATEST = RELEASES[0]
