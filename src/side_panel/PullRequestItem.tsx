import { useState } from 'react'
import Chip from '@mui/material/Chip'
import Collapse from '@mui/material/Collapse'
import IconButton from '@mui/material/IconButton'
import Link from '@mui/material/Link'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'
import Stack from '@mui/material/Stack'
import ExpandLessIcon from '@mui/icons-material/ExpandLess'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import { CheckStateIcon } from '../components/CheckStateIcon.tsx'
import type { Check, CheckState, PullRequest } from '../github/pullRequests.ts'

type PullRequestItemProps = {
  pullRequest: PullRequest
  showAuthor: boolean
}

export function PullRequestItem({ pullRequest: pr, showAuthor }: PullRequestItemProps) {
  const [open, setOpen] = useState(false)
  const hasChecks = pr.checkCount > 0

  return (
    <>
      <ListItem
        divider={!open}
        alignItems="flex-start"
        secondaryAction={
          hasChecks && (
            <IconButton
              edge="end"
              size="small"
              onClick={() => setOpen((current) => !current)}
              aria-label={open ? 'チェックを隠す' : 'チェックを表示'}
              aria-expanded={open}
            >
              {open ? <ExpandLessIcon /> : <ExpandMoreIcon />}
            </IconButton>
          )
        }
      >
        <ListItemIcon sx={{ minWidth: 32, mt: 0.75 }}>
          <CheckStateIcon state={pr.checkState} />
        </ListItemIcon>
        <ListItemText
          primary={
            <Link href={pr.url} target="_blank" rel="noreferrer" underline="hover" color="inherit">
              {pr.title}
            </Link>
          }
          secondary={
            <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
              <span>
                {pr.repository} #{pr.number}
              </span>
              {showAuthor && pr.author && <span>@{pr.author}</span>}
              {hasChecks && <span>{summarize(pr.checks)}</span>}
              {pr.isDraft && <Chip label="Draft" size="small" variant="outlined" />}
            </Stack>
          }
          slotProps={{ secondary: { component: 'div' } }}
        />
      </ListItem>
      {hasChecks && (
        <Collapse in={open} unmountOnExit>
          <CheckList pullRequest={pr} />
        </Collapse>
      )}
    </>
  )
}

function CheckList({ pullRequest: pr }: { pullRequest: PullRequest }) {
  const hidden = pr.checkCount - pr.checks.length

  return (
    <List dense disablePadding sx={{ pl: 4, pb: 1, borderBottom: 1, borderColor: 'divider' }}>
      {pr.checks.map((check) => (
        <ListItemButton
          key={check.id}
          component="a"
          href={check.url}
          target="_blank"
          rel="noreferrer"
          disabled={!check.url}
          sx={{ py: 0 }}
        >
          <ListItemIcon sx={{ minWidth: 28 }}>
            <CheckStateIcon state={check.state} />
          </ListItemIcon>
          <ListItemText
            primary={check.workflow ? `${check.workflow} / ${check.name}` : check.name}
            secondary={check.label}
          />
        </ListItemButton>
      ))}
      {hidden > 0 && (
        <ListItemButton
          component="a"
          href={`${pr.url}/checks`}
          target="_blank"
          rel="noreferrer"
          sx={{ py: 0 }}
        >
          <ListItemText secondary={`ほか ${hidden} 件を GitHub で見る`} sx={{ pl: 3.5 }} />
        </ListItemButton>
      )}
    </List>
  )
}

const SUMMARY_LABELS: [CheckState, string][] = [
  ['failure', '失敗'],
  ['pending', '進行中'],
  ['success', '成功'],
]

function summarize(checks: Check[]): string {
  return SUMMARY_LABELS.flatMap(([state, label]) => {
    const count = checks.filter((check) => check.state === state).length
    return count ? [`${label} ${count}`] : []
  }).join('・')
}
