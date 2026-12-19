import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { Page } from './Page'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Suspense fallback={<div className="vault-start" role="status"><span className="sr-only">Memuat…</span></div>}>
      <Page />
    </Suspense>
  </StrictMode>,
)
