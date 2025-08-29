import { createFileRoute, Link } from '@tanstack/react-router'
import { useSuspenseQuery } from '@tanstack/react-query'
import { postsQueryOptions } from '../queries/postQueryOptions'

export const Route = createFileRoute('/posts-render/')({
  loader: ({ context }) =>
    context.queryClient.ensureQueryData(postsQueryOptions()),
  component: PostsRenderPage,
})

function PostsRenderPage() {
  const { data: posts } = useSuspenseQuery(postsQueryOptions())

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold text-gray-900">
              Render Preloading Demo
            </h1>
            <Link
              to="/"
              className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition-colors"
            >
              ← Back to Home
            </Link>
          </div>

          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-6">
            <h2 className="font-semibold text-purple-800 mb-2">
              ⚡ Render Preloading Strategy
            </h2>
            <p className="text-purple-700">
              All post data is being preloaded immediately as these links
              render! Check the Network tab - you'll see all requests start
              immediately.
            </p>
          </div>

          <div className="grid gap-6">
            {posts.map((post) => (
              <div key={post.id} className="bg-white rounded-lg shadow p-6">
                <h3 className="text-xl font-semibold mb-3 text-gray-900">
                  {post.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3">{post.body}</p>
                <Link
                  to="/posts-render/$postId"
                  params={{ postId: post.id }}
                  preload="render"
                  className="inline-block bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600 transition-colors"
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
