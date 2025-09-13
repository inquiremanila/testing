/**
 * Page Wrapper for SSG compatibility
 * This component provides navigate and currentPath props to page components
 * using React Router hooks instead of custom router props
 */

import { useNavigate, useLocation } from 'react-router-dom'

interface PageWrapperProps {
  Component: React.ComponentType<{ navigate: (path: string) => void; currentPath: string }>
}

export function PageWrapper({ Component }: PageWrapperProps) {
  const navigate = useNavigate()
  const location = useLocation()
  
  const handleNavigate = (path: string) => {
    navigate(path)
    window.scrollTo(0, 0)
  }

  return <Component navigate={handleNavigate} currentPath={location.pathname} />
}

export default PageWrapper