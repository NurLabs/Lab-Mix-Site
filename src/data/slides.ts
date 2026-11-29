export type Shot = { src: string; alt: string; caption: string }
export type Lab = { src: string; name: string; levels: string; color: string; bg: string; note: string }

export const GAMEPLAY: Shot[] = [
  { src: 'img/shots/pour.jpg', alt: 'A tube tilting and pouring yellow liquid into another tube', caption: 'Tap, tilt, pour' },
  { src: 'img/shots/mystery.jpg', alt: 'A level with a hidden question-mark layer', caption: 'Mystery layers hide colours' },
  { src: 'img/shots/win.jpg', alt: 'Sorted! card with two of three stars', caption: 'Chase three stars' },
  { src: 'img/shots/map.jpg', alt: 'Level map with stars, the professor and the intern', caption: 'Climb the level map' },
  { src: 'img/shots/title.jpg', alt: 'Title screen with five glowing tubes and a Play button', caption: 'Jump right in' },
]

export const LABS: Lab[] = [
  { src: 'img/labs/lab1.jpg', name: 'Basement Lab', levels: '1–25', color: '#8d93ff', bg: '#272b52', note: 'Learn the ropes among bubbling shelves.' },
  { src: 'img/labs/lab2.jpg', name: 'Greenhouse', levels: '26–50', color: '#7ee0a8', bg: '#1f4a3a', note: 'More colours, sunflowers and sunny hills.' },
  { src: 'img/labs/lab3.jpg', name: 'Chem Tower', levels: '51–75', color: '#e39bff', bg: '#4a2a55', note: "Mystery layers appear. What's underneath?" },
  { src: 'img/labs/lab4.jpg', name: 'Observatory', levels: '76–100', color: '#8fc8ff', bg: '#1e3a5f', note: 'A slim tube joins the experiment.' },
  { src: 'img/labs/lab5.jpg', name: 'Ice Lab', levels: '101–125', color: '#c8f1ff', bg: '#3a6f8f', note: 'Deeper secrets, colder fuses.' },
  { src: 'img/labs/lab6.jpg', name: 'Volcano Lab', levels: '126–150', color: '#ff9a5c', bg: '#5a1f1a', note: 'Only one spare tube. Think ahead!' },
  { src: 'img/labs/lab7.jpg', name: 'Ocean Lab', levels: '151–175', color: '#5ce1e6', bg: '#0f4a5c', note: 'Eight colours under the sea.' },
  { src: 'img/labs/lab8.jpg', name: 'Space Station', levels: '176–200', color: '#f7d46b', bg: '#1a1838', note: 'The ultimate test. Every tube hides something.' },
]

export const COMIC: Shot[] = [
  { src: 'img/comic/mix.jpg', alt: 'Professor Fizzwick at his bench: Ahh, the perfect mix!', caption: '8:59 AM. Prof. Fizzwick has the perfect mix…' },
  { src: 'img/comic/arrive.jpg', alt: "Pip arrives: Hi! I'm Pip, your new intern!", caption: '…when Pip, the new intern, arrives right on time.' },
  { src: 'img/comic/summit.jpg', alt: 'The professor on the phone: The Grand Research Summit is TODAY?!', caption: 'Then the phone rings. The Summit is today!' },
  { src: 'img/comic/orders.jpg', alt: 'The professor points: Sort every mixture, one colour per tube, or KABOOM', caption: 'One colour per tube. Take too long… KABOOM.' },
  { src: 'img/comic/leave.jpg', alt: 'Pip panics as the professor leaves: back by lunch!', caption: '“No pressure! Back by lunch!” Over to you, Pip.' },
]
