import { ViteReactSSG } from 'vite-react-ssg'
import { routes } from './routes'
import './index.css'

export const createRoot = ViteReactSSG(
  {
    routes,
    basename: import.meta.env.BASE_URL,
  },
  ({ isClient }) => {
    // Setup that runs on both server and client
    console.log('SSG Setup:', { isClient })
    
    // Client-side only setup
    if (isClient) {
      // Add any client-side initialization here
      console.log('Client-side hydration complete')
    }
  }
)