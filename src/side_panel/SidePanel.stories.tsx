import Box from '@mui/material/Box'
import { fn } from 'storybook/test'
import preview from '../../.storybook/preview.tsx'
import type { Check, PullRequest, PullRequests } from '../github/pullRequests.ts'
import { SidePanel } from './SidePanel.tsx'

const check = (id: string, workflow: string | undefined, name: string, state: Check['state'], label: string): Check => ({
  id,
  name,
  workflow,
  state,
  label,
  url: `https://github.com/example/web/actions/runs/${id}`,
})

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
    checks: [
      check('1', 'CI', 'test', 'failure', '失敗'),
      check('2', 'CI', 'build', 'pending', '実行中'),
      check('3', 'CI', 'lint', 'success', '成功'),
      check('4', 'Preview', 'deploy', 'neutral', 'スキップ'),
    ],
    checkCount: 4,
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
    checks: [check('5', 'CI', 'test', 'pending', 'キュー待ち'), check('6', 'CI', 'lint', 'success', '成功')],
    checkCount: 2,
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
    checks: [check('7', undefined, 'ci/circleci: test', 'success', '成功')],
    checkCount: 1,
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
    checks: [
      check('8', 'CI', 'test (node 22)', 'success', '成功'),
      check('9', 'CI', 'test (node 24)', 'success', '成功'),
      check('10', 'CI', 'lint', 'success', '成功'),
    ],
    checkCount: 120,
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
    checks: [],
    checkCount: 0,
  },
]

const pullRequests: PullRequests = { authored, reviewRequested, errors: [] }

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

export const ChecksExpanded = meta.story({
  args: { pullRequests },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getAllByRole('button', { name: 'チェックを表示' })[0])
  },
})

export const Refreshing = meta.story({
  args: { pullRequests, loading: true },
})

export const Empty = meta.story({
  args: { pullRequests: { authored: [], reviewRequested: [], errors: [] } },
})

export const PartlyFailed = meta.story({
  args: {
    pullRequests: {
      authored,
      reviewRequested: [],
      errors: [
        'Resource protected by organization SAML enforcement. You must grant your Personal Access token access to this organization.',
      ],
    },
  },
})

export const Failed = meta.story({
  args: { error: 'トークンが無効か、期限が切れています。' },
})
