import { useMemo } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { appRoutes } from './routeConfig'

export default function AppRoutes() {
  const router = useMemo(() => createBrowserRouter(appRoutes), [])
  return <RouterProvider router={router} />
}
