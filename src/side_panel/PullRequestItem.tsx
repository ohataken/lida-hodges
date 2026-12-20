import ListItem from '@mui/material/ListItem'
import ListItemText from '@mui/material/ListItemText'
import type { PullRequest } from '../github/pullRequests.ts'

type PullRequestItemProps = {
  pullRequest: PullRequest
}

export function PullRequestItem({ pullRequest: pr }: PullRequestItemProps) {
  return (
    <ListItem>
      <ListItemText primary={pr.title} />
    </ListItem>
  )
}
