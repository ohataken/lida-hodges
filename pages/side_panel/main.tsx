import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { AppProviders } from '../../src/AppProviders.tsx'
import { SidePanelContainer } from '../../src/side_panel/SidePanelContainer.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppProviders>
      <SidePanelContainer />
    </AppProviders>
  </StrictMode>,
)
