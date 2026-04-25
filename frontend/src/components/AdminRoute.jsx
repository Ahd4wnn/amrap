import { useAuth } from '../context/AuthContext'
import { Navigate } from 'react-router-dom'

export default function AdminRoute({ children }) {
  const { user, profile, loading } = useAuth()
  if (loading) return <div style={{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:'DM Sans',color:'#6E6E73'}}>Loading...</div>
  if (!user || !profile?.is_admin) return <Navigate to="/" replace />
  return children
}
