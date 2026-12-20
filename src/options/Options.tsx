import type { FormEvent } from 'react'
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import CircularProgress from '@mui/material/CircularProgress'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'

type SavedToken =
  | { status: 'none' }
  | { status: 'checking' }
  | { status: 'valid'; login: string }
  | { status: 'invalid'; error: string }

type OptionsProps = {
  savedToken?: SavedToken
  tokenInput: string
  saving: boolean
  saveError?: string
  onTokenInputChange: (value: string) => void
  onSave: () => void
  onRemove: () => void
}

export function Options({
  savedToken,
  tokenInput,
  saving,
  saveError,
  onTokenInputChange,
  onSave,
  onRemove,
}: OptionsProps) {
  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Stack spacing={2}>
        <Typography variant="h5" component="h1">
          GitHub のトークン
        </Typography>
        {savedToken && <TokenStatus savedToken={savedToken} onRemove={onRemove} />}
        <TokenForm
          hasToken={!!savedToken && savedToken.status !== 'none'}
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

type TokenStatusProps = {
  savedToken: SavedToken
  onRemove: () => void
}

function TokenStatus({ savedToken, onRemove }: TokenStatusProps) {
  const removeButton = (
    <Button color="inherit" size="small" onClick={onRemove}>
      削除
    </Button>
  )

  switch (savedToken.status) {
    case 'none':
      return <Alert severity="info">トークンはまだ保存されていません。</Alert>
    case 'checking':
      return (
        <Alert severity="info" icon={<CircularProgress size={20} />}>
          保存されているトークンを確かめています。
        </Alert>
      )
    case 'valid':
      return (
        <Alert severity="success" action={removeButton}>
          @{savedToken.login} のトークンを保存しています。
        </Alert>
      )
    case 'invalid':
      return (
        <Alert severity="error" action={removeButton}>
          保存されているトークンで GitHub に接続できません。{savedToken.error}
        </Alert>
      )
  }
}

type TokenFormProps = {
  hasToken: boolean
  value: string
  saving: boolean
  error: string | undefined
  onChange: (value: string) => void
  onSubmit: () => void
}

function TokenForm({ hasToken, value, saving, error, onChange, onSubmit }: TokenFormProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (value.trim()) onSubmit()
  }

  return (
    <Stack component="form" spacing={2} onSubmit={handleSubmit} noValidate>
      <TextField
        type="password"
        label={hasToken ? '新しいトークン' : 'トークン'}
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
