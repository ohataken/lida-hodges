import { Options } from './Options.tsx'

export function OptionsContainer() {
  return (
    <Options
      tokenInput=""
      saving={false}
      onTokenInputChange={() => {}}
      onSave={() => {}}
    />
  )
}
