# TanStack Router Preloading vs React Router Prerendering

## 🔄 Key Conceptual Differences

| Aspect               | TanStack Router Preloading       | React Router Prerendering      |
| -------------------- | -------------------------------- | ------------------------------ |
| **What it does**     | Loads **data** before navigation | Renders **HTML** at build time |
| **When it happens**  | Runtime (user interactions)      | Build time (static generation) |
| **Target**           | API calls, async data            | Complete page HTML             |
| **Performance gain** | Faster data loading              | Faster initial page load       |
| **Caching**          | In-memory data cache             | Static HTML files              |

## 🎯 TanStack Router Preloading

### **What it is:**

Client-side data fetching that happens **before** the user navigates to a route.

### **Three Strategies:**

```typescript
// 1. Intent Preloading - on hover/touch
<Link to="/post/$id" preload="intent" params={{id: "1"}}>
  Post 1 // Data loads after 50ms hover
</Link>

// 2. Viewport Preloading - when visible
<Link to="/post/$id" preload="viewport" params={{id: "2"}}>
  Post 2 // Data loads when link enters viewport
</Link>

// 3. Render Preloading - immediately
<Link to="/post/$id" preload="render" params={{id: "3"}}>
  Post 3 // Data loads as soon as link renders
</Link>
```

### **How it works:**

1. User hovers over link (intent strategy)
2. TanStack Router calls the route's `loader` function
3. Data is fetched and cached by TanStack Query
4. When user clicks, data is already available
5. Page renders instantly with cached data

### **Benefits:**

- ✅ **Instant navigation** - No loading spinners
- ✅ **Smart caching** - Data shared across components
- ✅ **Runtime flexibility** - Works with dynamic data
- ✅ **User-driven** - Loads based on actual user behavior

## 🏗️ React Router Prerendering

### **What it is:**

Static HTML generation that happens at **build time** for known routes.

### **Example:**

```typescript
// Build-time prerendering
import { createBrowserRouter } from 'react-router-dom'

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
    // This route gets prerendered to static HTML
  },
  {
    path: "/about",
    element: <AboutPage />,
    // This route also gets prerendered
  }
])
```

### **How it works:**

1. Build process runs all routes
2. Generates static HTML files for each route
3. Server serves pre-built HTML immediately
4. React hydrates the page on client-side
5. Subsequent navigation is client-side

### **Benefits:**

- ✅ **Fast initial load** - HTML served immediately
- ✅ **SEO friendly** - Content visible to crawlers
- ✅ **CDN cacheable** - Static files distributed globally
- ✅ **Reduced server load** - No runtime rendering

## ⚡ Performance Impact Comparison

### **TanStack Router Preloading:**

```
Timeline for clicking a link:
┌─────────────┬──────────────┬────────────┐
│ Hover Link  │ Data Loads   │ Click Link │
│ (0ms)       │ (50ms)       │ (2000ms)   │
│             │              │            │
│ ┌─────────┐ │ ┌──────────┐ │ ┌────────┐ │
│ │ Intent  │ │ │ API Call │ │ │ Instant│ │
│ │ Trigger │ │ │ (1.5s)   │ │ │ Render │ │
│ └─────────┘ │ └──────────┘ │ └────────┘ │
└─────────────┴──────────────┴────────────┘
Result: Instant navigation with fresh data
```

### **React Router Prerendering:**

```
Timeline for visiting a page:
┌─────────────┬──────────────┬────────────┐
│ Build Time  │ User Visits  │ Hydration  │
│             │              │            │
│ ┌─────────┐ │ ┌──────────┐ │ ┌────────┐ │
│ │ HTML    │ │ │ HTML     │ │ │ React  │ │
│ │ Generated│ │ │ Served   │ │ │ Loads  │ │
│ └─────────┘ │ └──────────┘ │ └────────┘ │
└─────────────┴──────────────┴────────────┘
Result: Fast initial load with static content
```

## 🔄 Real-World Scenarios

### **E-commerce Product Page:**

**TanStack Router Preloading:**

```typescript
// User browses product list
<Link
  to="/product/$id"
  params={{id: product.id}}
  preload="intent" // Loads product details on hover
>
  {product.name}
</Link>

// Benefits:
// - Fresh inventory data
// - Real-time pricing
// - Personalized recommendations
// - Instant navigation
```

**React Router Prerendering:**

```typescript
// Build time: Generate static pages for popular products
// /product/iphone-15.html
// /product/macbook-pro.html

// Benefits:
// - SEO for product pages
// - Fast initial load
// - Works without JavaScript
// - Good for static content
```

## 🎯 When to Use Which?

### **Use TanStack Router Preloading when:**

- ✅ Building SPAs with dynamic data
- ✅ Need real-time information
- ✅ User-generated content
- ✅ Personalized experiences
- ✅ Complex data dependencies

**Examples:** Social media feeds, dashboards, e-commerce with live pricing

### **Use React Router Prerendering when:**

- ✅ SEO is critical
- ✅ Content is mostly static
- ✅ Need fast initial page loads
- ✅ Content doesn't change frequently
- ✅ Marketing/blog sites

**Examples:** Landing pages, blogs, documentation sites

## 🚀 Can You Use Both?

**Yes!** They complement each other:

```typescript
// Hybrid approach
const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />, // Prerendered for SEO
  },
  {
    path: "/dashboard",
    element: <Dashboard />, // Uses TanStack preloading for data
    loader: ({ context }) =>
      context.queryClient.ensureQueryData(dashboardQuery())
  }
])
```

## 📊 Summary

| Use Case                  | TanStack Preloading | React Prerendering |
| ------------------------- | ------------------- | ------------------ |
| **SPA with dynamic data** | ✅ Perfect          | ❌ Limited         |
| **SEO-critical pages**    | ❌ Limited          | ✅ Perfect         |
| **Real-time data**        | ✅ Excellent        | ❌ Stale           |
| **User interactions**     | ✅ Reactive         | ❌ Static          |
| **Build complexity**      | ✅ Simple           | ⚠️ Complex         |
| **Server requirements**   | ✅ Any backend      | ⚠️ Node.js usually |

**Bottom line:** TanStack preloading is about **smart data loading**, while React Router prerendering is about **fast HTML delivery**. Choose based on your app's primary needs!
