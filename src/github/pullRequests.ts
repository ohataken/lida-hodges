export type PullRequest = {
  id: string
  number: number
  title: string
  url: string
  author: string | undefined
  repository: string
}

export type PullRequests = {
  authored: PullRequest[]
  reviewRequested: PullRequest[]
}
