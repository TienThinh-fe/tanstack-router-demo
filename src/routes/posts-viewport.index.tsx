import { createFileRoute, Link } from '@tanstack/react-router'
import { useSuspenseQuery } from '@tanstack/react-query'
import { postsQueryOptions } from '../queries/postQueryOptions'

export const Route = createFileRoute('/posts-viewport/')({
  loader: ({ context }) =>
    context.queryClient.ensureQueryData(postsQueryOptions()),
  component: PostsViewportPage,
})

function PostsViewportPage() {
  const { data: posts } = useSuspenseQuery(postsQueryOptions())

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold text-gray-900">
              Viewport Preloading Demo
            </h1>
            <Link
              to="/"
              className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition-colors"
            >
              ← Back to Home
            </Link>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
            <h2 className="font-semibold text-green-800 mb-2">
              👁️ Viewport Preloading Strategy
            </h2>
            <p className="text-green-700">
              Scroll down to see links come into the viewport. Watch the Network
              tab to see data being preloaded as links become visible!
            </p>
          </div>

          {/* Spacer to make some links below the fold */}
          <div className="h-96 bg-gradient-to-b from-green-100 to-green-200 rounded-lg flex items-center justify-center mb-8">
            <p className="text-green-800 text-lg font-medium">
              ↓ Scroll down to see viewport preloading in action ↓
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
                  to="/posts-viewport/$postId"
                  params={{ postId: post.id }}
                  preload="viewport"
                  className="inline-block bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition-colors"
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
