// Fails the build when something personal ends up in the published files.
import { globSync, readFileSync, statSync } from 'node:fs'

const FORBIDDEN: [name: string, pattern: RegExp][] = [
  ['an email address', /[\w.+-]+@[\w-]+\.(?:com|net|org|io|dev|in|me)\b/i],
  ['a path on someone\'s computer', /\/(?:Users|home)\/[a-z][\w-]*\//i],
  ['a phone number', /\btel:\+?\d/i],
]
/** Camera and editing details that pictures can carry. */
const PHOTO_DATA = /GPSLatitude|Exif\0\0|<x:xmpmeta/

const problems: string[] = []
for (const file of globSync('dist/**/*')) {
  if (!statSync(file).isFile()) continue
  if (/\.(html|js|css|xml|txt|json|map)$/.test(file)) {
    const text = readFileSync(file, 'utf8')
    for (const [name, pattern] of FORBIDDEN) {
      const hit = text.match(pattern)
      if (hit) problems.push(`${file}: ${name} (${hit[0]})`)
    }
  } else if (/\.(jpg|png|webp)$/.test(file) && PHOTO_DATA.test(readFileSync(file, 'latin1'))) problems.push(`${file}: photo details (EXIF/XMP)`)
}
if (problems.length) {
  console.error(`Personal data in the site:\n${problems.join('\n')}`)
  process.exit(1)
}
console.log('nothing personal in the built site')
