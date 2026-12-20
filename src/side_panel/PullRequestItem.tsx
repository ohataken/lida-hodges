import Chip from '@mui/material/Chip'
import Link from '@mui/material/Link'
import ListItem from '@mui/material/ListItem'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'
import Stack from '@mui/material/Stack'
import { CheckStateIcon } from '../components/CheckStateIcon.tsx'
import type { PullRequest } from '../github/pullRequests.ts'

type PullRequestItemProps = {
  pullRequest: PullRequest
  showAuthor: boolean
}

export function PullRequestItem({ pullRequest: pr, showAuthor }: PullRequestItemProps) {
  return (
    <ListItem divider>
      <ListItemIcon>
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
            {pr.isDraft && <Chip label="Draft" size="small" variant="outlined" />}
          </Stack>
        }
        slotProps={{ secondary: { component: 'div' } }}
      />
    </ListItem>
  )
}
