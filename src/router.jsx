import { createRouter, createRoute, createRootRoute, Link, Outlet } from '@tanstack/react-router'
import { QueryClient } from '@tanstack/react-query'
import App from './App.jsx'
import TodosList from './components/TodosList.jsx'
import MotionDemo from './components/MotionDemo.jsx'

// Create a client
const queryClient = new QueryClient()

// Create a root route
const rootRoute = createRootRoute({
  component: () => (
    <div>
      <Outlet />
    </div>
  ),
})

// Create an index route
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: () => (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Welcome to UF Forms
          </h1>
          <div className="text-center space-y-4">
            <p className="text-gray-600">
              Choose what you'd like to do:
            </p>
            <div className="flex justify-center gap-4">
              <Link
                to="/form"
                className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
              >
                Multi-Page Form
              </Link>
              <Link
                to="/todos"
                className="px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
              >
                View Todos
              </Link>
              <Link
                to="/motion"
                className="px-6 py-3 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
              >
                Motion Demo
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  ),
})

// Create a form route
const formRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/form',
  component: App,
})

// Create a todos route
const todosRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/todos',
  component: () => (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold text-gray-900">
              Todos List
            </h1>
            <Link
              to="/"
              className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors"
            >
              Back to Home
            </Link>
          </div>
          <TodosList />
        </div>
      </div>
    </div>
  ),
})

// Create a motion demo route
const motionRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/motion',
  component: () => (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex-1"></div>
            <h1 className="text-3xl font-bold text-gray-900 text-center">
              Motion Demo
            </h1>
            <div className="flex-1 flex justify-end">
            <Link
              to="/"
              className="px-4 py-2 bg-gray-500 text-white text-right rounded hover:bg-gray-600 transition-colors"
            >
              Back to Home
            </Link>
            </div>
          </div>
          <MotionDemo />
        </div>
      </div>
    </div>
  ),
})

// Create the route tree
const routeTree = rootRoute.addChildren([indexRoute, formRoute, todosRoute, motionRoute])

// Create the router using the route tree
export const router = createRouter({ 
  routeTree,
  context: {
    queryClient,
  },
}) 