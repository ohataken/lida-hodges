import { fn } from 'storybook/test'
import preview from '../../.storybook/preview.tsx'
import { Options } from './Options.tsx'

const meta = preview.meta({
  title: 'Screens/Options',
  component: Options,
  parameters: {
    layout: 'fullscreen',
  },
  args: {
    tokenInput: '',
    onTokenInputChange: fn(),
  },
})

export const Default = meta.story()

export const SaveFailed = meta.story({
  args: { tokenInput: 'dummy-token', saveError: 'トークンが無効か、期限が切れています。' },
})
