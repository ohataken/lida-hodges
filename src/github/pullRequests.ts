export type CheckState = 'success' | 'failure' | 'pending' | 'neutral'

export type Check = unknown

export type PullRequest = {
  id: string
  number: number
  title: string
  url: string
  isDraft: boolean
  author: string | undefined
  repository: string
}

export type PullRequests = {
  authored: PullRequest[]
  reviewRequested: PullRequest[]
}
