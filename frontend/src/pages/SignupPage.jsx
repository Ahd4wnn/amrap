import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function SignupPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (form.password !== form.confirm) { setError('Passwords do not match'); return }
    setLoading(true); setError('')
    const { error } = await supabase.auth.signUp({
      email: form.email, password: form.password,
      options: { data: { full_name: form.name } }
    })
    if (error) { setError(error.message); setLoading(false) }
    else setSuccess(true)
  }

  const inputStyle = { width: '100%', padding: '13px 16px', borderRadius: '10px', border: '1px solid #E8E8ED', background: '#F5F5F7', fontFamily: 'DM Sans', fontSize: '0.9375rem', color: '#1D1D1F', outline: 'none', boxSizing: 'border-box' }
  const labelStyle = { fontFamily: 'DM Sans', fontSize: '0.8125rem', fontWeight: 500, color: '#1D1D1F', marginBottom: '6px', display: 'block' }

  return (
    <div style={{ minHeight: '100vh', background: '#FAF9F6', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
      <div style={{ background: '#fff', borderRadius: '20px', padding: '48px', maxWidth: '420px', width: '100%', boxShadow: '0 4px 40px rgba(0,0,0,0.08)' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <Link to="/" style={{ fontFamily: 'Lora, serif', fontWeight: 700, fontSize: '1.3rem', color: '#1D1D1F', textDecoration: 'none' }}>ARMRAP</Link>
          <h1 style={{ fontFamily: 'Lora, serif', fontWeight: 700, fontSize: '1.75rem', marginTop: '20px', marginBottom: '6px' }}>Create account.</h1>
          <p style={{ fontFamily: 'DM Sans', color: '#6E6E73', fontSize: '0.9375rem' }}>Start learning today</p>
        </div>
        {success ? (
          <div style={{ background: '#E8F5E9', color: '#1B8A2E', fontFamily: 'DM Sans', fontSize: '0.9rem', padding: '16px', borderRadius: '10px', textAlign: 'center', lineHeight: 1.6 }}>
            ✓ Account created! Check your email to verify, then <Link to="/login" style={{ color: '#0071E3' }}>sign in →</Link>
          </div>
        ) : (
          <>
            {error && <div style={{ background: '#FFF2F2', color: '#FF3B30', fontFamily: 'DM Sans', fontSize: '0.875rem', padding: '12px 16px', borderRadius: '8px', marginBottom: '16px' }}>{error}</div>}
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div><label style={labelStyle}>Full Name</label><input style={inputStyle} value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} required placeholder="Your Name" /></div>
              <div><label style={labelStyle}>Email</label><input style={inputStyle} type="email" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} required placeholder="you@example.com" /></div>
              <div><label style={labelStyle}>Password</label><input style={inputStyle} type="password" value={form.password} onChange={e => setForm(p => ({ ...p, password: e.target.value }))} required placeholder="Min. 6 characters" /></div>
              <div><label style={labelStyle}>Confirm Password</label><input style={inputStyle} type="password" value={form.confirm} onChange={e => setForm(p => ({ ...p, confirm: e.target.value }))} required placeholder="••••••••" /></div>
              <button type="submit" disabled={loading} style={{ width: '100%', padding: '14px', borderRadius: '12px', border: 'none', background: '#0071E3', color: '#fff', fontFamily: 'DM Sans', fontWeight: 600, fontSize: '1rem', cursor: 'pointer', marginTop: '4px', opacity: loading ? 0.7 : 1 }}>
                {loading ? 'Creating account...' : 'Create Account'}
              </button>
            </form>
            <p style={{ textAlign: 'center', fontFamily: 'DM Sans', fontSize: '0.9rem', color: '#6E6E73', marginTop: '20px' }}>
              Already have an account? <Link to="/login" style={{ color: '#0071E3', textDecoration: 'none', fontWeight: 500 }}>Sign in →</Link>
            </p>
          </>
        )}
      </div>
    </div>
  )
}
