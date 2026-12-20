import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { AppProviders } from '../../src/AppProviders.tsx'
import { PopupContainer } from '../../src/popup/PopupContainer.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppProviders>
      <PopupContainer />
    </AppProviders>
  </StrictMode>,
)
