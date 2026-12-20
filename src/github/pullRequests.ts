export type CheckState = 'success' | 'failure' | 'pending' | 'neutral'

export type Check = {
  id: string
  name: string
  workflow: string | undefined
  state: CheckState
  label: string
  url: string | undefined
}

export type PullRequest = {
  id: string
  number: number
  title: string
  url: string
  isDraft: boolean
  author: string | undefined
  repository: string
  checkState: CheckState | undefined
  checks: Check[]
  checkCount: number
}

export type PullRequests = {
  authored: PullRequest[]
  reviewRequested: PullRequest[]
  errors: string[]
}
