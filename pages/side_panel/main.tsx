import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { SidePanelContainer } from '../../src/side_panel/SidePanelContainer.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SidePanelContainer />
  </StrictMode>,
)
