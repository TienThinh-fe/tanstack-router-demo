import { createFileRoute, Link } from '@tanstack/react-router'
import { useSuspenseQuery } from '@tanstack/react-query'
import { postQueryOptions } from '../queries/postQueryOptions'

export const Route = createFileRoute('/posts-render/$postId')({
  loader: ({ context, params }) =>
    context.queryClient.ensureQueryData(postQueryOptions(params.postId)),
  component: PostDetailPage,
})

function PostDetailPage() {
  const { postId } = Route.useParams()
  const { data: post } = useSuspenseQuery(postQueryOptions(postId))

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Post Detail</h1>
            <Link
              to="/posts-render"
              className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition-colors"
            >
              ← Back to Posts
            </Link>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-6">
              <p className="text-purple-700">
                ✨ This page loaded instantly because the data was preloaded
                immediately when the link was rendered!
              </p>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 capitalize">
              {post.title}
            </h2>

            <div className="prose max-w-none">
              <p className="text-gray-700 leading-relaxed">{post.body}</p>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-200">
              <p className="text-sm text-gray-500">Post ID: {post.id}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
