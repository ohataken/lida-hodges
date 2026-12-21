import { Options } from './Options.tsx'

export function OptionsContainer() {
  return (
    <Options
      savedToken={{ status: 'none' }}
      tokenInput=""
      saving={false}
      onTokenInputChange={() => {}}
      onSave={() => {}}
      onRemove={() => {}}
    />
  )
}
