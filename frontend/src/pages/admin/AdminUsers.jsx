import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'

export default function AdminUsers() {
  const [users, setUsers] = useState([])
  const [search, setSearch] = useState('')

  useEffect(() => {
    supabase.from('profiles').select('*').order('created_at', { ascending: false })
      .then(({ data }) => setUsers(data || []))
  }, [])

  const filtered = users.filter(u =>
    (u.full_name || '').toLowerCase().includes(search.toLowerCase()) ||
    (u.id || '').includes(search)
  )

  return (
    <div>
      <h1 style={{ fontFamily: 'Lora, serif', fontWeight: 700, fontSize: '2rem', marginBottom: '24px' }}>Users</h1>
      <input
        placeholder="Search by name..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{ width: '100%', maxWidth: '360px', padding: '12px 16px', borderRadius: '10px', border: '1px solid #E8E8ED', background: '#fff', fontFamily: 'DM Sans', fontSize: '0.9rem', marginBottom: '24px', outline: 'none' }}
      />
      <div style={{ background: '#fff', borderRadius: '16px', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#F5F5F7' }}>
              {['Name', 'Joined', 'Admin'].map(h => (
                <th key={h} style={{ padding: '12px 20px', fontFamily: 'DM Sans', fontSize: '0.75rem', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#6E6E73', textAlign: 'left' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(u => (
              <tr key={u.id} style={{ borderBottom: '1px solid #F5F5F7' }}>
                <td style={{ padding: '14px 20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#F5F5F7', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'DM Sans', fontWeight: 600, fontSize: '0.875rem', flexShrink: 0 }}>
                      {(u.full_name || 'U')[0].toUpperCase()}
                    </div>
                    <span style={{ fontFamily: 'DM Sans', fontSize: '0.9rem', color: '#1D1D1F' }}>{u.full_name || '(no name)'}</span>
                  </div>
                </td>
                <td style={{ padding: '14px 20px', fontFamily: 'DM Sans', fontSize: '0.875rem', color: '#AEAEB2' }}>{new Date(u.created_at).toLocaleDateString('en-IN')}</td>
                <td style={{ padding: '14px 20px' }}>
                  {u.is_admin && <span style={{ fontFamily: 'DM Sans', fontSize: '0.75rem', fontWeight: 500, background: '#EBF4FF', color: '#0071E3', padding: '4px 10px', borderRadius: '980px' }}>Admin</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
