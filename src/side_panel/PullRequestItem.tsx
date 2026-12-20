import Link from '@mui/material/Link'
import ListItem from '@mui/material/ListItem'
import ListItemText from '@mui/material/ListItemText'
import Stack from '@mui/material/Stack'
import type { PullRequest } from '../github/pullRequests.ts'

type PullRequestItemProps = {
  pullRequest: PullRequest
}

export function PullRequestItem({ pullRequest: pr }: PullRequestItemProps) {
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
          </Stack>
        }
        slotProps={{ secondary: { component: 'div' } }}
      />
    </ListItem>
  )
}
