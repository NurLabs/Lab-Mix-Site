/** What the home page says about the game. Numbers match the game's config (see the ColorSort repo, src/config). */
export type Twist = { name: string; when: string; text: string; shot: string; alt: string; /** Part of the screenshot to show, as object-position. */ focus: string }

export const TWISTS: Twist[] = [
  { name: 'Boss levels', when: 'Every 10th level', text: 'A grumpy mixture dares you to sort a harder board. Beat it for a gem prize.', shot: 'boss', focus: '50% 34%', alt: "A flask with a wicked grin says: You again? I'll boil over before you sort me!" },
  { name: 'Corked tubes', when: 'From level 26', text: 'The tube with the lock is shut. Finish the one with the key and the cork pops out.', shot: 'cork', focus: '50% 27%', alt: 'A corked tube marked with a lock, next to a tube marked with a key' },
  { name: 'Mystery layers', when: 'From level 51', text: 'Question marks hide what lies below. Pour off the top to find out.', shot: 'mystery', focus: '50% 28%', alt: 'Tubes with question marks on their bottom layers' },
  { name: 'KA-BOOM', when: 'When the fuse runs out', text: 'The lab blows up in a full anime explosion. Continue from where you were, or start over.', shot: 'kaboom', focus: '50% 25%', alt: 'A huge explosion under the word KA-BOOM!' },
]

export const HELPERS = [
  { name: 'Undo', text: 'Rewinds up to five pours in one go. From level 2, with two free on every level.' },
  { name: 'Hint', text: 'Shows a good next move. From level 20, with five free on every level.' },
  { name: 'Half tube', text: 'A small extra tube for a tight spot. Watch a short video to unlock it.' },
  { name: 'Sorting Elixir', text: 'Finishes one tube for you.' },
  { name: 'Master Elixir', text: "Sorts everything that's left." },
  { name: 'Frost Elixir', text: 'Freezes the timer for 20 seconds.' },
]

export const DAILY = [
  { name: 'Daily Experiment', text: 'From level 10: one new puzzle a day, the same for everyone. Mondays are gentle, Sundays are not. Share your result as a picture that never spoils the solution.' },
  { name: 'Three quests', text: 'Small goals, such as finishing ten tubes. Each pays gems, and doing all three pays extra.' },
  { name: 'Gem jar', text: 'Every win drops two gems in. Open it when it holds twenty.' },
  { name: 'Streak', text: 'Solve the puzzle seven days in a row for five bonus stars.' },
]

export const EXTRAS = [
  { name: 'Plays offline', text: 'No account and no sign-in.' },
  { name: 'Continue any time', text: 'Close the game mid-level and carry on with the same board and time.' },
  { name: 'Colour symbols', text: 'A shape on every colour, so you can play without telling colours apart.' },
  { name: '22 languages', text: 'Follows your phone, or pick one in Settings.' },
  { name: 'Save file', text: 'Keep your progress in an encrypted file and take it to a new phone.' },
  { name: 'Potion book', text: 'Every lab adds a recipe with a note from the professor.' },
  { name: 'Your stats', text: 'Tubes finished, best streak, fastest win and more.' },
  { name: 'Levels to improve', text: 'A list of every level that still misses a star.' },
]

export const COMIC = [
  { page: 'page1', alt: 'Fizzwick Labs at 8:59 AM. Professor Fizzwick holds a glowing tube: Ahh... the perfect mix!' },
  { page: 'page2', alt: "Pip steps through the door: Hi! I'm Pip, your new intern! Then the phone rings." },
  { page: 'page3', alt: 'The professor shouts that the Grand Research Summit is today, then tells Pip to sort one colour per tube' },
  { page: 'page4', alt: 'Pip looks terrified while the professor runs off: No pressure! Back by lunch!' },
  { page: 'page5', alt: "Pip grins, alone in the lab with a glowing tube: I've got this!" },
]

/** Badges in public/img/trophies. */
export const TROPHIES = [
  'firstMix', 'perfectMix', 'fewMoves', 'level10', 'level25', 'level50', 'level75', 'level100', 'level150', 'level200', 'stars25', 'stars100', 'stars300',
  'starsAll', 'perfect10', 'perfect50', 'perfectLab', 'secondLab', 'allLabs', 'newLook', 'collector', 'skins10', 'bigSpender', 'storyTime', 'streak5', 'kaboom',
]
