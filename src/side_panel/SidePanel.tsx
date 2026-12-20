import Alert from '@mui/material/Alert'
import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import CircularProgress from '@mui/material/CircularProgress'
import IconButton from '@mui/material/IconButton'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemText from '@mui/material/ListItemText'
import ListSubheader from '@mui/material/ListSubheader'
import Toolbar from '@mui/material/Toolbar'
import Tooltip from '@mui/material/Tooltip'
import Typography from '@mui/material/Typography'
import RefreshIcon from '@mui/icons-material/Refresh'
import SettingsIcon from '@mui/icons-material/Settings'
import type { PullRequest, PullRequests } from '../github/pullRequests.ts'
import { PullRequestItem } from './PullRequestItem.tsx'

type SidePanelProps = {
  hasToken: boolean
  pullRequests?: PullRequests
  error?: string
  loading: boolean
  onRefresh: () => void
  onOpenOptions: () => void
}

export function SidePanel({
  hasToken,
  pullRequests,
  error,
  loading,
  onRefresh,
  onOpenOptions,
}: SidePanelProps) {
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
      <AppBar
        position="sticky"
        color="default"
        elevation={0}
        sx={{ borderBottom: 1, borderColor: 'divider' }}
      >
        <Toolbar variant="dense" disableGutters sx={{ px: 1.5, gap: 0.5 }}>
          <Typography variant="subtitle1" component="h1" noWrap sx={{ flexGrow: 1, fontWeight: 600 }}>
            Pull requests
          </Typography>
          <Tooltip title="今すぐ更新">
            <span>
              <IconButton size="small" onClick={onRefresh} disabled={loading} aria-label="今すぐ更新">
                {loading ? <CircularProgress size={18} /> : <RefreshIcon fontSize="small" />}
              </IconButton>
            </span>
          </Tooltip>
          <Tooltip title="設定">
            <IconButton size="small" onClick={onOpenOptions} aria-label="設定">
              <SettingsIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Toolbar>
      </AppBar>

      {error && (
        <Alert severity="error" sx={{ m: 1.5 }}>
          {error}
        </Alert>
      )}
      {pullRequests && pullRequests.errors.length > 0 && (
        <Alert severity="warning" sx={{ m: 1.5, whiteSpace: 'pre-line' }}>
          一部の PR を取得できませんでした。
          {'\n'}
          {[...new Set(pullRequests.errors)].join('\n')}
        </Alert>
      )}

      {pullRequests ? (
        <>
          <PullRequestList title="自分の PR" pullRequests={pullRequests.authored} showAuthor={false} />
          <PullRequestList title="レビュー依頼" pullRequests={pullRequests.reviewRequested} showAuthor />
        </>
      ) : (
        !error && (
          <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
            <CircularProgress />
          </Box>
        )
      )}
    </>
  )
}

type PullRequestListProps = {
  title: string
  pullRequests: PullRequest[]
  showAuthor: boolean
}

function PullRequestList({ title, pullRequests, showAuthor }: PullRequestListProps) {
  return (
    <List
      dense
      disablePadding
      subheader={
        <ListSubheader disableSticky sx={{ borderBottom: 1, borderColor: 'divider' }}>
          {title}（{pullRequests.length}）
        </ListSubheader>
      }
    >
      {pullRequests.length === 0 ? (
        <ListItem divider>
          <ListItemText secondary="ありません" />
        </ListItem>
      ) : (
        pullRequests.map((pr) => (
          <PullRequestItem key={pr.id} pullRequest={pr} showAuthor={showAuthor} />
        ))
      )}
    </List>
  )
}
