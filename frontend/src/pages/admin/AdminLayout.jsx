import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const navItems = [
  { label: '📊 Overview', to: '/admin' },
  { label: '👥 Users', to: '/admin/users' },
  { label: '📚 Courses', to: '/admin/courses' },
  { label: '🧾 Orders', to: '/admin/orders' },
]

export default function AdminLayout() {
  const { signOut } = useAuth()
  const navigate = useNavigate()

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <div style={{ width: '220px', flexShrink: 0, background: '#1D1D1F', padding: '28px 16px', display: 'flex', flexDirection: 'column', position: 'fixed', top: 0, bottom: 0 }}>
        <div style={{ marginBottom: '32px', paddingLeft: '8px' }}>
          <span style={{ fontFamily: 'Lora, serif', fontWeight: 700, color: '#fff', fontSize: '1.1rem' }}>ARMRAP</span>
          <span style={{ marginLeft: '8px', fontFamily: 'DM Sans', fontSize: '0.6rem', background: 'rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.8)', padding: '2px 7px', borderRadius: '4px', verticalAlign: 'middle' }}>ADMIN</span>
        </div>
        {navItems.map(({ label, to }) => (
          <NavLink key={to} to={to} end={to === '/admin'} style={({ isActive }) => ({
            display: 'block', padding: '10px 12px', borderRadius: '10px', marginBottom: '4px',
            fontFamily: 'DM Sans', fontSize: '0.9rem', textDecoration: 'none',
            background: isActive ? 'rgba(255,255,255,0.1)' : 'transparent',
            color: isActive ? '#fff' : 'rgba(255,255,255,0.55)',
            transition: 'all 0.2s',
          })}>{label}</NavLink>
        ))}
        <div style={{ marginTop: 'auto' }}>
          <button onClick={async () => { await signOut(); navigate('/') }} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.4)', fontFamily: 'DM Sans', fontSize: '0.875rem', cursor: 'pointer', padding: '10px 12px' }}>Sign Out</button>
        </div>
      </div>
      <div style={{ flex: 1, marginLeft: '220px', background: '#F5F5F7', minHeight: '100vh', padding: '48px 40px' }}>
        <Outlet />
      </div>
    </div>
  )
}
