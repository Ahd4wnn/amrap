import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const [params] = useSearchParams()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true); setError('')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) { setError(error.message); setLoading(false) }
    else navigate(params.get('redirect') || '/dashboard')
  }

  const inputStyle = { width: '100%', padding: '13px 16px', borderRadius: '10px', border: '1px solid #E8E8ED', background: '#F5F5F7', fontFamily: 'DM Sans', fontSize: '0.9375rem', color: '#1D1D1F', outline: 'none', boxSizing: 'border-box' }
  const labelStyle = { fontFamily: 'DM Sans', fontSize: '0.8125rem', fontWeight: 500, color: '#1D1D1F', marginBottom: '6px', display: 'block' }

  return (
    <div style={{ minHeight: '100vh', background: '#FAF9F6', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
      <div style={{ background: '#fff', borderRadius: '20px', padding: '48px', maxWidth: '420px', width: '100%', boxShadow: '0 4px 40px rgba(0,0,0,0.08)' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <Link to="/" style={{ fontFamily: 'Lora, serif', fontWeight: 700, fontSize: '1.3rem', color: '#1D1D1F', textDecoration: 'none' }}>ARMRAP</Link>
          <h1 style={{ fontFamily: 'Lora, serif', fontWeight: 700, fontSize: '1.75rem', marginTop: '20px', marginBottom: '6px' }}>Welcome back.</h1>
          <p style={{ fontFamily: 'DM Sans', color: '#6E6E73', fontSize: '0.9375rem' }}>Sign in to your account</p>
        </div>
        {error && <div style={{ background: '#FFF2F2', color: '#FF3B30', fontFamily: 'DM Sans', fontSize: '0.875rem', padding: '12px 16px', borderRadius: '8px', marginBottom: '16px' }}>{error}</div>}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div><label style={labelStyle}>Email</label><input style={inputStyle} type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="you@example.com" /></div>
          <div><label style={labelStyle}>Password</label><input style={inputStyle} type="password" value={password} onChange={e => setPassword(e.target.value)} required placeholder="••••••••" /></div>
          <button type="submit" disabled={loading} style={{ width: '100%', padding: '14px', borderRadius: '12px', border: 'none', background: '#0071E3', color: '#fff', fontFamily: 'DM Sans', fontWeight: 600, fontSize: '1rem', cursor: 'pointer', marginTop: '4px', opacity: loading ? 0.7 : 1 }}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
        <p style={{ textAlign: 'center', fontFamily: 'DM Sans', fontSize: '0.9rem', color: '#6E6E73', marginTop: '20px' }}>
          Don't have an account? <Link to="/signup" style={{ color: '#0071E3', textDecoration: 'none', fontWeight: 500 }}>Sign up →</Link>
        </p>
      </div>
    </div>
  )
}
