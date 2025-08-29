export type PostType = {
  id: string
  title: string
  body: string
}

export class PostNotFoundError extends Error {}
