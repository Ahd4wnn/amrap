import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, profile, signOut } = useAuth()
  const [scrolled, setScrolled] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleSignOut = async () => {
    await signOut()
    navigate('/')
  }

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      height: '52px',
      background: scrolled ? 'rgba(255,255,255,0.92)' : 'rgba(255,255,255,0.85)',
      backdropFilter: 'saturate(180%) blur(20px)',
      borderBottom: '1px solid rgba(0,0,0,0.08)',
      transition: 'background 0.3s',
    }}>
      <div style={{
        maxWidth: '1080px', margin: '0 auto',
        height: '100%', padding: '0 24px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <Link to="/" style={{
          fontFamily: 'Lora, serif', fontWeight: 700,
          fontSize: '1.2rem', color: '#1D1D1F',
          textDecoration: 'none', letterSpacing: '-0.01em',
        }}>ARMRAP</Link>

        <div style={{ display: 'flex', gap: '32px' }} className="hidden md:flex">
          {['Courses:/courses', 'About:/#about', 'Contact:/#contact'].map(item => {
            const [label, href] = item.split(':')
            return (
              <Link key={label} to={href} style={{
                fontFamily: 'DM Sans', fontSize: '0.8125rem',
                color: '#6E6E73', textDecoration: 'none',
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => e.target.style.color = '#1D1D1F'}
              onMouseLeave={e => e.target.style.color = '#6E6E73'}>
                {label}
              </Link>
            )
          })}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {user ? (
            <>
              <Link to="/dashboard" style={{
                fontFamily: 'DM Sans', fontSize: '0.8125rem',
                color: '#6E6E73', textDecoration: 'none',
              }}>Dashboard</Link>
              {profile?.is_admin && (
                <Link to="/admin" style={{
                  fontFamily: 'DM Sans', fontSize: '0.8125rem',
                  color: '#0071E3', textDecoration: 'none',
                }}>Admin</Link>
              )}
              <div
                onClick={handleSignOut}
                style={{
                  width: '32px', height: '32px', borderRadius: '50%',
                  background: '#F5F5F7', border: '1px solid #D2D2D7',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'DM Sans', fontWeight: 600, fontSize: '0.875rem',
                  color: '#1D1D1F', cursor: 'pointer',
                }}
                title="Sign out"
              >
                {(profile?.full_name || user.email || 'U')[0].toUpperCase()}
              </div>
            </>
          ) : (
            <>
              <Link to="/login" style={{
                fontFamily: 'DM Sans', fontSize: '0.8125rem',
                color: '#6E6E73', textDecoration: 'none',
              }}>Sign In</Link>
              <Link to="/signup" style={{
                fontFamily: 'DM Sans', fontSize: '0.875rem', fontWeight: 500,
                color: '#FFFFFF', background: '#1D1D1F',
                padding: '8px 18px', borderRadius: '980px',
                textDecoration: 'none', transition: 'opacity 0.2s',
              }}>Get Started</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
