import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { AppProviders } from '../../src/AppProviders.tsx'
import { OptionsContainer } from '../../src/options/OptionsContainer.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppProviders>
      <OptionsContainer />
    </AppProviders>
  </StrictMode>,
)
