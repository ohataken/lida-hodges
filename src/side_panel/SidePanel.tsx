import Alert from '@mui/material/Alert'
import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import CircularProgress from '@mui/material/CircularProgress'
import IconButton from '@mui/material/IconButton'
import Toolbar from '@mui/material/Toolbar'
import Tooltip from '@mui/material/Tooltip'
import Typography from '@mui/material/Typography'
import RefreshIcon from '@mui/icons-material/Refresh'
import SettingsIcon from '@mui/icons-material/Settings'

type SidePanelProps = {
  hasToken: boolean
  loading: boolean
  onRefresh: () => void
  onOpenOptions: () => void
}

export function SidePanel({ hasToken, loading, onRefresh, onOpenOptions }: SidePanelProps) {
  if (!hasToken) {
    return (
      <Box sx={{ p: 2 }}>
        <Alert
          severity="info"
          action={
            <Button color="inherit" size="small" onClick={onOpenOptions} sx={{ whiteSpace: 'nowrap' }}>
              設定を開く
            </Button>
          }
        >
          GitHub のトークンが設定されていません。
        </Alert>
      </Box>
    )
  }

  return (
    <>
      <AppBar>
        <Toolbar>
          <Typography component="h1">
            Pull requests
          </Typography>
          <Tooltip title="今すぐ更新">
            <span>
              <IconButton onClick={onRefresh} disabled={loading} aria-label="今すぐ更新">
                {loading ? <CircularProgress /> : <RefreshIcon />}
              </IconButton>
            </span>
          </Tooltip>
          <Tooltip title="設定">
            <IconButton onClick={onOpenOptions} aria-label="設定">
              <SettingsIcon />
            </IconButton>
          </Tooltip>
        </Toolbar>
      </AppBar>
    </>
  )
}
