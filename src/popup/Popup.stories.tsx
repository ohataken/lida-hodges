import preview from '../../.storybook/preview.tsx'
import { Popup } from './Popup.tsx'

const meta = preview.meta({
  title: 'Screens/Popup',
  component: Popup,
  parameters: {
    layout: 'fullscreen',
  },
})

export const Default = meta.story()
