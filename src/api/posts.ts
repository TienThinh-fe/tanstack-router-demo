import axios from 'axios'
import type { PostType } from '../types/posts'
import { PostNotFoundError } from '../types/posts'

export const fetchPost = async (postId: string) => {
  console.info(`Fetching post with id ${postId}...`)
  // Simulate slow network
  await new Promise((r) => setTimeout(r, 2000))

  const post = await axios
    .get<PostType>(`https://jsonplaceholder.typicode.com/posts/${postId}`)
    .then((r) => r.data)
    .catch((err) => {
      if (err.status === 404) {
        throw new PostNotFoundError(`Post with id "${postId}" not found!`)
      }
      throw err
    })

  return post
}

export const fetchPosts = async () => {
  console.info('Fetching posts...')
  // Simulate slow network
  await new Promise((r) => setTimeout(r, 1500))

  return axios
    .get<Array<PostType>>('https://jsonplaceholder.typicode.com/posts')
    .then((r) => r.data.slice(0, 10))
}

export const fetchUsers = async () => {
  console.info('Fetching users...')
  // Simulate slow network
  await new Promise((r) => setTimeout(r, 1800))

  return axios
    .get('https://jsonplaceholder.typicode.com/users')
    .then((r) => r.data.slice(0, 5))
}
