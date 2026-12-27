export type Shot = { src: string; alt: string; caption: string }
export type Lab = { src: string; name: string; levels: string; color: string; bg: string; note: string }

export const GAMEPLAY: Shot[] = [
  { src: 'img/shots/pour.jpg', alt: 'A tube tilting and pouring red liquid into another tube under a starry sky', caption: 'Tap, tilt, pour' },
  { src: 'img/shots/boss.jpg', alt: 'A grumpy flask with a wicked grin says: You again? I\'ll boil over before you sort me!', caption: 'Beat the bosses' },
  { src: 'img/shots/cork.jpg', alt: 'A level with a corked tube marked with a lock, next to a tube marked with a key', caption: 'Find the key, pop the cork' },
  { src: 'img/shots/mystery.jpg', alt: 'A level with a hidden question-mark layer', caption: 'Mystery layers hide colours' },
  { src: 'img/shots/kaboom.jpg', alt: 'A huge anime explosion fills the lab under the word KA-BOOM!', caption: 'Beat the fuse, or KA-BOOM!' },
  { src: 'img/shots/win.jpg', alt: 'Sorted! card with three stars', caption: 'Chase three stars' },
  { src: 'img/shots/map.jpg', alt: 'Painted greenhouse map with levels, stars, Pip and a boss marked with a skull', caption: 'Climb the painted map' },
  { src: 'img/shots/title.jpg', alt: 'Home screen with five glowing tubes and a Play button', caption: 'Jump right in' },
  { src: 'img/shots/daily.jpg', alt: 'Daily page with the Daily Experiment, three quests and a gem jar', caption: 'A puzzle and quests every day' },
  { src: 'img/shots/shop.jpg', alt: 'Shop with a striped awning and three elixirs for gems', caption: 'Stock up on elixirs' },
  { src: 'img/shots/customize.jpg', alt: 'Customize screen showing the Sakura Gate world', caption: 'Pick your world' },
]

export const LABS: Lab[] = [
  { src: 'img/labs/lab1.jpg', name: 'Basement Lab', levels: '1–25', color: '#8d93ff', bg: '#272b52', note: 'Learn the ropes among bubbling shelves.' },
  { src: 'img/labs/lab2.jpg', name: 'Greenhouse', levels: '26–50', color: '#7ee0a8', bg: '#1f4a3a', note: 'More colours, glowing leaves and a plant that blinks.' },
  { src: 'img/labs/lab3.jpg', name: 'Chem Tower', levels: '51–75', color: '#e39bff', bg: '#4a2a55', note: "Mystery layers appear. What's underneath?" },
  { src: 'img/labs/lab4.jpg', name: 'Observatory', levels: '76–100', color: '#8fc8ff', bg: '#1e3a5f', note: 'A slim tube joins the experiment.' },
  { src: 'img/labs/lab5.jpg', name: 'Ice Lab', levels: '101–125', color: '#c8f1ff', bg: '#3a6f8f', note: 'Deeper secrets, colder fuses.' },
  { src: 'img/labs/lab6.jpg', name: 'Volcano Lab', levels: '126–150', color: '#ff9a5c', bg: '#5a1f1a', note: 'Only one spare tube. Think ahead!' },
  { src: 'img/labs/lab7.jpg', name: 'Ocean Lab', levels: '151–175', color: '#5ce1e6', bg: '#0f4a5c', note: 'Eight colours under the sea.' },
  { src: 'img/labs/lab8.jpg', name: 'Space Station', levels: '176–200', color: '#f7d46b', bg: '#1a1838', note: 'The ultimate test. Every tube hides something.' },
]

export const COMIC: Shot[] = [
  { src: 'img/comic/page1.jpg', alt: 'Fizzwick Labs at 8:59 AM. Professor Fizzwick holds a glowing tube: Ahh... the perfect mix!', caption: '8:59 AM. The perfect mix…' },
  { src: 'img/comic/page2.jpg', alt: "Pip steps through the door: Hi! I'm Pip, your new intern! Then the phone rings.", caption: '…a new intern, and a phone call.' },
  { src: 'img/comic/page3.jpg', alt: 'The professor shouts that the Grand Research Summit is today, then tells Pip to sort one colour per tube', caption: 'One colour per tube, or KABOOM.' },
  { src: 'img/comic/page4.jpg', alt: 'Pip looks terrified while the professor runs off: No pressure! Back by lunch!', caption: '“No pressure! Back by lunch!”' },
  { src: 'img/comic/page5.jpg', alt: "Pip grins, alone in the lab with a glowing tube: I've got this!", caption: 'Over to you, Pip.' },
]
