/**
 * The support inbox. It is encoded so the address never shows on a page or in the built files
 * (scripts/check-public.ts makes sure); it only appears in the visitor's own mail app.
 * To change it: `node -e "console.log(btoa('new@address'))"`.
 */
const INBOX = 'c2hhaGJhYXphbGFtNzhAZ21haWwuY29t'

export const writeToSupport = () => {
  window.location.href = `mailto:${atob(INBOX)}?subject=${encodeURIComponent('Lab Mix')}`
}
