import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { OptionsContainer } from '../../src/options/OptionsContainer.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <OptionsContainer />
  </StrictMode>,
)
