import { Link } from 'react-router'
import { Page } from '@/components/Page'
import { Button } from '@/components/ui/button'

export function NotFound() {
  return (
    <Page emoji="💥" hue="#ff5c8a" title="KA-BOOM!" subtitle="That page doesn't exist. Maybe it went up in smoke.">
      <p className="my-6 text-center text-lg">Let's get you back to the lab.</p>
      <div className="flex justify-center"><Button asChild variant="mint" size="chunky"><Link to="/">Back to Lab Mix</Link></Button></div>
    </Page>
  )
}
