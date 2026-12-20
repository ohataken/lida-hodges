import Box from '@mui/material/Box'
import { fn } from 'storybook/test'
import preview from '../../.storybook/preview.tsx'
import type { PullRequest, PullRequests } from '../github/pullRequests.ts'
import { SidePanel } from './SidePanel.tsx'

const authored: PullRequest[] = [
  {
    id: 'pr-42',
    number: 42,
    title: 'サイドパネルに PR の一覧を出す',
    url: 'https://github.com/example/web/pull/42',
    isDraft: false,
    author: 'alice',
    repository: 'example/web',
    checkState: 'failure',
  },
  {
    id: 'pr-41',
    number: 41,
    title: 'オプションページでトークンを保存する',
    url: 'https://github.com/example/web/pull/41',
    isDraft: true,
    author: 'alice',
    repository: 'example/web',
    checkState: 'pending',
  },
  {
    id: 'pr-7',
    number: 7,
    title: 'README を書き直す',
    url: 'https://github.com/example/api/pull/7',
    isDraft: false,
    author: 'alice',
    repository: 'example/api',
    checkState: 'success',
  },
]

const reviewRequested: PullRequest[] = [
  {
    id: 'pr-128',
    number: 128,
    title: '依存パッケージをまとめて更新する',
    url: 'https://github.com/example/api/pull/128',
    isDraft: false,
    author: 'bob',
    repository: 'example/api',
    checkState: 'success',
  },
  {
    id: 'pr-3',
    number: 3,
    title: '誤字を直す',
    url: 'https://github.com/example/docs/pull/3',
    isDraft: false,
    author: 'carol',
    repository: 'example/docs',
    checkState: undefined,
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
