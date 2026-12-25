import { lazy } from 'react'

if (location.hash === '#untuk-ai') history.replaceState(null, '', '/panduan-ai')
const path = location.pathname.replace(/\/$/, '')
const styles = path === '/styles' || path === '/extract'
const library = path === '/library'
  || new URLSearchParams(location.search).has('preview')
  || location.hash === '#katalog'

export const Page = lazy(() => {
  if (path === '/panduan-ai') return import('./Guide')
  if (path === '/ui-ux') return import('./UiUx')
  if (library) return import('./App')
  if (styles && window.self !== window.top && new URLSearchParams(location.search).has('specimen')) return import('./SitePreview')
  if (styles) return import('./Styles')
  return import('./Home')
})
if (path === '/panduan-ai') document.title = 'Panduan AI — Vault'
else if (path === '/ui-ux') document.title = 'UI/UX Mobile — Vault'
else if (!library) document.title = styles ? 'Style Library — Vault' : 'UI Component Vault — Beranda'
