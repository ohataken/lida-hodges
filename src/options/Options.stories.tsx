import { useArgs } from 'storybook/preview-api'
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
    savedToken: { status: 'none' },
    tokenInput: '',
    saving: false,
    onTokenInputChange: fn(),
    onSave: fn(),
    onRemove: fn(),
  },
  render: function Render(args) {
    const [, updateArgs] = useArgs()
    return (
      <Options
        {...args}
        onTokenInputChange={(tokenInput) => {
          args.onTokenInputChange(tokenInput)
          updateArgs({ tokenInput })
        }}
      />
    )
  },
})

export const NoToken = meta.story()

export const Checking = meta.story({
  args: { savedToken: { status: 'checking' } },
})

export const Saved = meta.story({
  args: { savedToken: { status: 'valid', login: 'alice' } },
})

export const Invalid = meta.story({
  args: { savedToken: { status: 'invalid', error: 'トークンが無効か、期限が切れています。' } },
})

export const Saving = meta.story({
  args: { tokenInput: 'dummy-token', saving: true },
})

export const SaveFailed = meta.story({
  args: { tokenInput: 'dummy-token', saveError: 'トークンが無効か、期限が切れています。' },
})
