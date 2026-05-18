import { Navigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth()

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '100px', color: '#fff' }}>Loading...</div>
  }

  return isAuthenticated ? children : <Navigate to="/admin/login" replace />
}
