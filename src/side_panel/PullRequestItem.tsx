import Chip from '@mui/material/Chip'
import Link from '@mui/material/Link'
import ListItem from '@mui/material/ListItem'
import ListItemText from '@mui/material/ListItemText'
import Stack from '@mui/material/Stack'
import type { PullRequest } from '../github/pullRequests.ts'

type PullRequestItemProps = {
  pullRequest: PullRequest
  showAuthor: boolean
}

export function PullRequestItem({ pullRequest: pr, showAuthor }: PullRequestItemProps) {
  return (
    <ListItem>
      <ListItemText
        primary={
          <Link href={pr.url} target="_blank" rel="noreferrer">
            {pr.title}
          </Link>
        }
        secondary={
          <Stack>
            <span>
              {pr.repository} #{pr.number}
            </span>
            {showAuthor && pr.author && <span>@{pr.author}</span>}
            {pr.isDraft && <Chip label="Draft" />}
          </Stack>
        }
        slotProps={{ secondary: { component: 'div' } }}
      />
    </ListItem>
  )
}
