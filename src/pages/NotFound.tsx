import { Link } from 'react-router'
import { DocPage } from '@/ui/DocPage'

export function NotFound() {
  return (
    <DocPage art="sooty" title="KA-BOOM!" subtitle="That page doesn't exist. Maybe it went up in smoke." aside={null}>
      <Link to="/" className="chunky">Back to the lab</Link>
    </DocPage>
  )
}
