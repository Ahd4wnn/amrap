import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'

export default function DashboardPage() {
  const { user, profile, signOut } = useAuth()
  const navigate = useNavigate()
  const [enrollments, setEnrollments] = useState([])
  const [loading, setLoading] = useState(true)

  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'
  const firstName = (profile?.full_name || user?.email || 'there').split(' ')[0]

  useEffect(() => {
    async function load() {
      const { data } = await supabase
        .from('enrollments')
        .select('*, courses(*)')
        .eq('user_id', user.id)
      setEnrollments(data || [])
      setLoading(false)
    }
    load()
  }, [user])

  return (
    <div style={{ display: 'flex', minHeight: '100vh', paddingTop: '52px', background: '#F5F5F7' }}>

      <div style={{ width: '240px', flexShrink: 0, background: '#fff', borderRight: '1px solid #E8E8ED', padding: '32px 16px', position: 'fixed', top: '52px', bottom: 0, overflowY: 'auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px', padding: '0 8px' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: '#F5F5F7', border: '1px solid #E8E8ED', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'DM Sans', fontWeight: 600, fontSize: '1.125rem', margin: '0 auto 10px' }}>
            {firstName[0].toUpperCase()}
          </div>
          <div style={{ fontFamily: 'DM Sans', fontWeight: 600, color: '#1D1D1F', fontSize: '0.9375rem' }}>{profile?.full_name || 'User'}</div>
          <div style={{ fontFamily: 'DM Sans', fontSize: '0.8rem', color: '#AEAEB2', marginTop: '2px', wordBreak: 'break-all' }}>{user?.email}</div>
        </div>

        {[['My Courses', '/dashboard'], ['Browse More', '/courses']].map(([label, href]) => (
          <button key={label} onClick={() => navigate(href)} style={{
            width: '100%', padding: '10px 14px', borderRadius: '10px',
            border: 'none', background: 'transparent', cursor: 'pointer',
            fontFamily: 'DM Sans', fontSize: '0.9375rem', color: '#6E6E73',
            textAlign: 'left', marginBottom: '4px', transition: 'background 0.2s',
          }}
          onMouseEnter={e => e.currentTarget.style.background = '#F5F5F7'}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >{label}</button>
        ))}

        <div style={{ borderTop: '1px solid #E8E8ED', marginTop: '16px', paddingTop: '16px' }}>
          <button onClick={async () => { await signOut(); navigate('/') }} style={{
            width: '100%', padding: '10px 14px', borderRadius: '10px',
            border: 'none', background: 'transparent', cursor: 'pointer',
            fontFamily: 'DM Sans', fontSize: '0.9375rem', color: '#FF3B30',
            textAlign: 'left',
          }}>Sign Out</button>
        </div>
      </div>

      <div style={{ flex: 1, marginLeft: '240px', padding: '48px 40px' }}>
        <div style={{ fontFamily: 'DM Sans', fontSize: '0.75rem', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#6E6E73', marginBottom: '8px' }}>DASHBOARD</div>
        <h1 style={{ fontFamily: 'Lora, serif', fontWeight: 700, fontSize: '2rem', color: '#1D1D1F', marginBottom: '40px' }}>{greeting}, {firstName}.</h1>

        {loading ? (
          <div style={{ fontFamily: 'DM Sans', color: '#AEAEB2' }}>Loading...</div>
        ) : enrollments.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <div style={{ fontSize: '3rem', marginBottom: '16px' }}>📚</div>
            <h3 style={{ fontFamily: 'Lora, serif', fontWeight: 700, fontSize: '1.5rem', marginBottom: '8px' }}>No courses yet.</h3>
            <p style={{ fontFamily: 'DM Sans', color: '#6E6E73', marginBottom: '24px' }}>Explore our courses and start learning today.</p>
            <button onClick={() => navigate('/courses')} style={{ background: '#0071E3', color: '#fff', fontFamily: 'DM Sans', fontWeight: 500, padding: '12px 28px', borderRadius: '980px', border: 'none', cursor: 'pointer' }}>Browse Courses →</button>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
            {enrollments.map(({ courses: c, enrolled_at }) => (
              <div key={c.id} style={{ background: '#fff', borderRadius: '18px', overflow: 'hidden' }}>
                <div style={{ height: '120px', background: c.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem' }}>{c.icon}</div>
                <div style={{ padding: '20px' }}>
                  <div style={{ fontFamily: 'DM Sans', fontWeight: 600, color: '#1D1D1F', marginBottom: '12px' }}>{c.title}</div>
                  <div style={{ height: '4px', background: '#F5F5F7', borderRadius: '2px', marginBottom: '6px' }}>
                    <div style={{ height: '100%', width: '0%', background: '#0071E3', borderRadius: '2px' }} />
                  </div>
                  <div style={{ fontFamily: 'DM Sans', fontSize: '0.75rem', color: '#AEAEB2', marginBottom: '16px' }}>Enrolled {new Date(enrolled_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</div>
                  <button onClick={() => navigate(`/learn/${c.slug}`)} style={{ background: '#0071E3', color: '#fff', fontFamily: 'DM Sans', fontWeight: 500, fontSize: '0.875rem', padding: '10px 20px', borderRadius: '980px', border: 'none', cursor: 'pointer' }}>Continue Learning →</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
