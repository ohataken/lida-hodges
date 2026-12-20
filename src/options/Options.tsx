import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'

type OptionsProps = {
  tokenInput: string
  saveError?: string
  onTokenInputChange: (value: string) => void
}

export function Options({
  tokenInput,
  saveError,
  onTokenInputChange,
}: OptionsProps) {
  return (
    <Container>
      <Stack>
        <Typography component="h1">
          GitHub のトークン
        </Typography>
        <TokenForm
          value={tokenInput}
          error={saveError}
          onChange={onTokenInputChange}
        />
      </Stack>
    </Container>
  )
}

type TokenFormProps = {
  value: string
  error: string | undefined
  onChange: (value: string) => void
}

function TokenForm({ value, error, onChange }: TokenFormProps) {
  return (
    <Stack component="form" noValidate>
      <TextField
        type="password"
        label="トークン"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoComplete="off"
        error={!!error}
        helperText={error}
        slotProps={{ htmlInput: { spellCheck: false } }}
      />
      <div>
        <Button type="submit">
          確かめて保存
        </Button>
      </div>
    </Stack>
  )
}
