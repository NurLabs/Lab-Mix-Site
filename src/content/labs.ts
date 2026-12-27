/** The eight labs, in order. `art` is the painted map in public/img/labs. */
export type Lab = { name: string; levels: string; art: string; twist: string }

export const LABS: Lab[] = [
  { name: 'Basement Lab', levels: '1–25', art: 'basement', twist: 'Learn the ropes. The professor shows you around, and new tools unlock as you go.' },
  { name: 'Greenhouse', levels: '26–50', art: 'greenhouse', twist: 'Corked tubes arrive. Finish the tube with the key to open the one with the lock.' },
  { name: 'Chem Tower', levels: '51–75', art: 'tower', twist: 'Mystery layers hide their colour until you uncover them.' },
  { name: 'Observatory', levels: '76–100', art: 'observatory', twist: 'One of your spare tubes is now a slim one that holds only three layers.' },
  { name: 'Ice Lab', levels: '101–125', art: 'ice', twist: 'Mysteries go two layers deep, and the fuse burns faster.' },
  { name: 'Volcano Lab', levels: '126–150', art: 'volcano', twist: 'A single spare tube. Think before you pour.' },
  { name: 'Ocean Lab', levels: '151–175', art: 'ocean', twist: 'Eight colours on every board, and still only one spare tube.' },
  { name: 'Space Station', levels: '176–200', art: 'space', twist: 'The final test. Every tube hides three layers.' },
]
