export type PullRequest = {
  id: string
  number: number
  title: string
  url: string
  repository: string
}

export type PullRequests = {
  authored: PullRequest[]
  reviewRequested: PullRequest[]
}
