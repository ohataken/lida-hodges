import preview from '../../.storybook/preview.tsx'
import { Options } from './Options.tsx'

const meta = preview.meta({
  title: 'Screens/Options',
  component: Options,
  parameters: {
    layout: 'fullscreen',
  },
})

export const Default = meta.story()
