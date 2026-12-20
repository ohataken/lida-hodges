import Box from '@mui/material/Box'
import { fn } from 'storybook/test'
import preview from '../../.storybook/preview.tsx'
import type { PullRequest, PullRequests } from '../github/pullRequests.ts'
import { SidePanel } from './SidePanel.tsx'

const authored: PullRequest[] = [
  {
    id: 'pr-42',
    title: 'サイドパネルに PR の一覧を出す',
  },
  {
    id: 'pr-41',
    title: 'オプションページでトークンを保存する',
  },
  {
    id: 'pr-7',
    title: 'README を書き直す',
  },
]

const reviewRequested: PullRequest[] = [
  {
    id: 'pr-128',
    title: '依存パッケージをまとめて更新する',
  },
  {
    id: 'pr-3',
    title: '誤字を直す',
  },
]

const pullRequests: PullRequests = { authored, reviewRequested }

const meta = preview.meta({
  title: 'Screens/Side Panel',
  component: SidePanel,
  parameters: {
    layout: 'fullscreen',
  },
  decorators: [
    (Story) => (
      <Box sx={{ width: 360, minHeight: '100vh', borderRight: 1, borderColor: 'divider' }}>
        <Story />
      </Box>
    ),
  ],
  args: {
    hasToken: true,
    loading: false,
    onRefresh: fn(),
    onOpenOptions: fn(),
  },
})

export const NoToken = meta.story({
  args: { hasToken: false },
})

export const Loading = meta.story({
  args: { loading: true },
})

export const Loaded = meta.story({
  args: { pullRequests },
})

export const Refreshing = meta.story({
  args: { pullRequests, loading: true },
})

export const Empty = meta.story({
  args: { pullRequests: { authored: [], reviewRequested: [] } },
})
