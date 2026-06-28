import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@/shared/styles/global.css'
import App from '@/app/App.tsx'
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClient } from '@/app/providers/query-client/query-client.ts'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </StrictMode>
)
