import { Mail } from 'lucide-react'
import { writeToSupport } from '@/config/contact'

/** Opens the visitor's mail app. The address itself is never on the page. */
export function EmailButton() {
  return <button type="button" onClick={writeToSupport} className="chunky"><Mail aria-hidden className="size-5" /> Email us</button>
}
