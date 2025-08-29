import { createFileRoute, Link } from '@tanstack/react-router'
import { useSuspenseQuery } from '@tanstack/react-query'
import { postsQueryOptions } from '../queries/postQueryOptions'
import type { PostType } from '../types/posts'

export const Route = createFileRoute('/posts-intent')({
  loader: ({ context }) =>
    context.queryClient.ensureQueryData(postsQueryOptions()),
  component: PostsIntentPage,
})

function PostsIntentPage() {
  const { data: posts } = useSuspenseQuery(postsQueryOptions())

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold text-gray-900">
              Intent Preloading Demo
            </h1>
            <Link
              to="/"
              className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition-colors"
            >
              ← Back to Home
            </Link>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <h2 className="font-semibold text-blue-800 mb-2">
              🎯 Intent Preloading Strategy
            </h2>
            <p className="text-blue-700">
              Hover over any post link below and watch the Network tab! The post
              data will be preloaded after 50ms of hovering.
            </p>
          </div>

          <div className="grid gap-6">
            {(posts as PostType[]).map((post) => (
              <div key={post.id} className="bg-white rounded-lg shadow p-6">
                <h3 className="text-xl font-semibold mb-3 text-gray-900">
                  {post.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3">{post.body}</p>
                <Link
                  to="/post-detail/$postId"
                  params={{ postId: post.id }}
                  preload="intent"
                  search={{ strategy: 'intent' }}
                  className="inline-block bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors"
                >
                  Read More →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
