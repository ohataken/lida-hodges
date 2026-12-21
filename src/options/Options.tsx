import type { FormEvent } from 'react'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'

type OptionsProps = {
  tokenInput: string
  saving: boolean
  saveError?: string
  onTokenInputChange: (value: string) => void
  onSave: () => void
}

export function Options({
  tokenInput,
  saving,
  saveError,
  onTokenInputChange,
  onSave,
}: OptionsProps) {
  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Stack spacing={2}>
        <Typography variant="h5" component="h1">
          GitHub のトークン
        </Typography>
        <TokenForm
          value={tokenInput}
          saving={saving}
          error={saveError}
          onChange={onTokenInputChange}
          onSubmit={onSave}
        />
      </Stack>
    </Container>
  )
}

type TokenFormProps = {
  value: string
  saving: boolean
  error: string | undefined
  onChange: (value: string) => void
  onSubmit: () => void
}

function TokenForm({ value, saving, error, onChange, onSubmit }: TokenFormProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (value.trim()) onSubmit()
  }

  return (
    <Stack component="form" spacing={2} onSubmit={handleSubmit} noValidate>
      <TextField
        type="password"
        label="トークン"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoComplete="off"
        error={!!error}
        helperText={error}
        fullWidth
        slotProps={{ htmlInput: { spellCheck: false } }}
      />
      <div>
        <Button type="submit" variant="contained" disabled={saving || !value.trim()}>
          {saving ? '確かめています' : '確かめて保存'}
        </Button>
      </div>
    </Stack>
  )
}
