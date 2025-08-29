import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">
            TanStack Router Preloading Demo
          </h1>

          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <p className="text-lg text-gray-700 mb-6">
              This demo showcases three different preloading strategies with
              TanStack Router and TanStack Query:
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="border rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-3 text-blue-600">
                  View All Preloading Strategies
                </h3>
                <p className="text-gray-600 mb-4">
                  See all three preloading strategies (Intent, Viewport, and
                  Render) in action on one page.
                </p>
                <Link
                  to="/posts"
                  className="inline-block bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors"
                >
                  View Demo
                </Link>
              </div>

              <div className="border rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-3 text-green-600">
                  About This Demo
                </h3>
                <p className="text-gray-600 mb-4">
                  This demo combines TanStack Router's preloading with TanStack
                  Query's caching for optimal performance.
                </p>
                <a
                  href="https://tanstack.com/router/latest/docs/framework/react/guide/preloading"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition-colors"
                >
                  Learn More
                </a>
              </div>
            </div>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <h4 className="font-semibold text-yellow-800 mb-2">
              🚀 Performance Tips:
            </h4>
            <ul className="text-yellow-700 space-y-1">
              <li>
                • Open browser DevTools → Network tab to see preloading in
                action
              </li>
              <li>• Check the console for API call logs with timestamps</li>
              <li>
                • Notice how subsequent navigations are instant due to cached
                data
              </li>
              <li>
                • Each API call simulates 1.5-2 second delays to demonstrate the
                effect
              </li>
              <li>
                • TanStack Query handles caching while TanStack Router handles
                preloading
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
