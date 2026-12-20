export type PullRequest = {
  id: string
  title: string
}

export type PullRequests = {
  authored: PullRequest[]
  reviewRequested: PullRequest[]
}
