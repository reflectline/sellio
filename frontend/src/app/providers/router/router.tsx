import { createBrowserRouter, Navigate } from 'react-router-dom'
import { ErrorPage } from '@/pages/error/ErrorPage'
import { AdsPage } from '@/pages/ads/AdsPage.tsx'
import { AdPage } from '@/pages/ad/AdPage.tsx'
import { EditAdPage } from '@/pages/edit/EditAdPage.tsx'

export const router = createBrowserRouter([
  { path: '/', element: <Navigate to="/ads" replace /> },
  { path: '/ads', element: <AdsPage /> },
  { path: '/ads/:id', element: <AdPage /> },
  { path: '/ads/:id/edit', element: <EditAdPage /> },
  { path: '*', element: <ErrorPage /> },
])
