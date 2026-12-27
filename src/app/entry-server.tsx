import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App from './App.tsx'

export { ROUTES, SITE } from './data/site'

export function render(url: string) {
  const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/'
  return renderToString(
    <StrictMode>
      <StaticRouter location={(basename === '/' ? '' : basename) + url} basename={basename}>
        <App />
      </StaticRouter>
    </StrictMode>,
  )
}
