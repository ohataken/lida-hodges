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
    <ListItem divider>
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
