export type PullRequest = {
  id: string
  title: string
  url: string
}

export type PullRequests = {
  authored: PullRequest[]
  reviewRequested: PullRequest[]
}
