/** What's new, newest first. Add each version here before it goes out. */
export type Release = {
  version: string
  /** Day and month in words, e.g. '27 December 2026'. */
  date: string
  title: string
  intro: string
  added?: string[]
  improved?: string[]
  fixed?: string[]
}

export const RELEASES: Release[] = [
  {
    version: '1.0.5',
    date: '27 December 2026',
    title: 'Bosses, quests and a Shop',
    intro: 'Beat grumpy bosses, pop corked tubes, earn gems, and pick up a level where you left it.',
    added: [
      'Boss levels: every 10th level is a harder board with its own comic panel and a gem prize.',
      'Corked tubes, from level 26: finish the tube with the key to open the one with the lock.',
      'Daily quests, on the Daily page: three small goals a day that pay gems, and a gem jar that fills with every win.',
      'Colour symbols: switch on a shape for every colour in Settings.',
      'Potion book: every lab adds a recipe with a note from the professor.',
      'Levels to improve: a list on the map of every level that still misses stars.',
      'Your stats: tubes finished, best streak, fastest win and more.',
      'Share a picture of your Daily Experiment result.',
      'A daily reminder, if you want one.',
      'Gems: earn them by solving new levels, improving your stars and solving the Daily Experiment.',
      'Elixirs, from level 8: the Sorting Elixir finishes a tube, the Master Elixir sorts the whole board, and the Frost Elixir freezes the timer.',
      'The Shop, with tabs for offers, elixirs, gems and Customize, and a welcome gift inside.',
      'Ad privacy in Settings: change your choice about personalised ads, wherever the law gives you one.',
      'Save file: keep your progress in an encrypted file, and open it again after changing phones.',
      'Continue: close the game in the middle of a level and carry on later, with the same board and time.',
    ],
    improved: ['Reward videos start faster, because they load ahead of time.'],
    fixed: ['Quitting a level now really starts it again next time.', 'A damaged save no longer costs you your progress: the game keeps a second copy.', 'If something goes wrong, you can try again instead of facing a blank screen.'],
  },
  {
    version: '1.0.4',
    date: '24 December 2026',
    title: 'Daily puzzles, 22 languages',
    intro: 'A fresh puzzle every day, the lab in your language, and a KA-BOOM worth watching.',
    added: [
      'Daily Experiment: one new puzzle every day, the same for everyone. Play 7 days in a row for 5 extra stars.',
      '22 languages. The game follows your phone, or you can search and pick a language in Settings.',
      'An animated explosion when the lab goes KA-BOOM.',
      'Professor Fizzwick shows new interns around on level 1, and explains Undo and Hint when you unlock them.',
      'Pip warns you with a sound and a buzz when time is running out.',
      'New things to unlock as you play: Undo at level 2, Trophies at 5, Daily Experiment at 10, Customize at 15 and Hint at 20.',
      'A message on the home screen when a newer version is ready on Google Play.',
    ],
    improved: [
      'Your level, time, stars and moves now share one small card at the top, so the puzzle has more room.',
      'Clearer wording all over the game.',
      'Pop-ups and settings share one tidy design.',
      'The game needs less memory, which helps older phones.',
    ],
  },
  {
    version: '1.0.3',
    date: '23 December 2026',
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
    date: '10 December 2026',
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
    date: '30 November 2026',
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
    date: '30 November 2026',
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
