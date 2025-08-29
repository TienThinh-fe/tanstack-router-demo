import { createFileRoute, Link } from '@tanstack/react-router'
import { useSuspenseQuery } from '@tanstack/react-query'
import { postsQueryOptions } from '../queries/postQueryOptions'
import type { PostType } from '../types/posts'

export const Route = createFileRoute('/posts')({
  loader: ({ context }) =>
    context.queryClient.ensureQueryData(postsQueryOptions()),
  component: PostsPage,
})

function PostsPage() {
  const { data: posts } = useSuspenseQuery(postsQueryOptions())

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold text-gray-900">All Posts</h1>
            <Link
              to="/"
              className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition-colors"
            >
              ← Back to Home
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3 mb-8">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="font-semibold text-blue-800 mb-2">
                🎯 Intent Preloading
              </h3>
              <p className="text-blue-700 text-sm mb-3">
                Hover over links to preload data after 50ms
              </p>
              <div className="space-y-2">
                {(posts as PostType[]).slice(0, 2).map((post) => (
                  <Link
                    key={post.id}
                    to="/post/$postId"
                    params={{ postId: post.id }}
                    preload="intent"
                    className="block bg-blue-100 hover:bg-blue-200 p-2 rounded text-sm text-blue-800 transition-colors"
                  >
                    {post.title.slice(0, 30)}...
                  </Link>
                ))}
              </div>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h3 className="font-semibold text-green-800 mb-2">
                👁️ Viewport Preloading
              </h3>
              <p className="text-green-700 text-sm mb-3">
                Preload when links enter viewport
              </p>
              <div className="space-y-2">
                {(posts as PostType[]).slice(2, 4).map((post) => (
                  <Link
                    key={post.id}
                    to="/post/$postId"
                    params={{ postId: post.id }}
                    preload="viewport"
                    className="block bg-green-100 hover:bg-green-200 p-2 rounded text-sm text-green-800 transition-colors"
                  >
                    {post.title.slice(0, 30)}...
                  </Link>
                ))}
              </div>
            </div>

            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
              <h3 className="font-semibold text-purple-800 mb-2">
                ⚡ Render Preloading
              </h3>
              <p className="text-purple-700 text-sm mb-3">
                Preload immediately on render
              </p>
              <div className="space-y-2">
                {(posts as PostType[]).slice(4, 6).map((post) => (
                  <Link
                    key={post.id}
                    to="/post/$postId"
                    params={{ postId: post.id }}
                    preload="render"
                    className="block bg-purple-100 hover:bg-purple-200 p-2 rounded text-sm text-purple-800 transition-colors"
                  >
                    {post.title.slice(0, 30)}...
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <h4 className="font-semibold text-yellow-800 mb-2">
              🚀 How to Test:
            </h4>
            <ul className="text-yellow-700 space-y-1 text-sm">
              <li>• Open DevTools → Network tab</li>
              <li>
                • <strong>Intent:</strong> Hover over blue links and watch for
                API calls after 50ms
              </li>
              <li>
                • <strong>Viewport:</strong> Scroll to see green links and watch
                for API calls
              </li>
              <li>
                • <strong>Render:</strong> Purple links preload immediately
                (check console)
              </li>
              <li>
                • Click any link - notice instant loading due to cached data
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
