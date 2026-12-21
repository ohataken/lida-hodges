import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { PopupContainer } from '../../src/popup/PopupContainer.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PopupContainer />
  </StrictMode>,
)
