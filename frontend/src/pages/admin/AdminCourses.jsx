import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import { formatPrice } from '../../utils/format'

export default function AdminCourses() {
  const [courses, setCourses] = useState([])

  useEffect(() => {
    supabase.from('courses').select('*').order('created_at')
      .then(({ data }) => setCourses(data || []))
  }, [])

  const togglePublished = async (id, current) => {
    await supabase.from('courses').update({ is_published: !current }).eq('id', id)
    setCourses(prev => prev.map(c => c.id === id ? { ...c, is_published: !current } : c))
  }

  return (
    <div>
      <h1 style={{ fontFamily: 'Lora, serif', fontWeight: 700, fontSize: '2rem', marginBottom: '24px' }}>Courses</h1>
      <div style={{ background: '#fff', borderRadius: '16px', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#F5F5F7' }}>
              {['Course', 'Category', 'Price', 'Published'].map(h => (
                <th key={h} style={{ padding: '12px 20px', fontFamily: 'DM Sans', fontSize: '0.75rem', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#6E6E73', textAlign: 'left' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {courses.map(c => (
              <tr key={c.id} style={{ borderBottom: '1px solid #F5F5F7' }}>
                <td style={{ padding: '14px 20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{ fontSize: '1.5rem' }}>{c.icon}</span>
                    <span style={{ fontFamily: 'DM Sans', fontWeight: 500, color: '#1D1D1F', fontSize: '0.9rem' }}>{c.title}</span>
                  </div>
                </td>
                <td style={{ padding: '14px 20px', fontFamily: 'DM Sans', fontSize: '0.875rem', color: '#6E6E73' }}>{c.category}</td>
                <td style={{ padding: '14px 20px', fontFamily: 'DM Sans', fontWeight: 500, color: '#1D1D1F', fontSize: '0.9rem' }}>{formatPrice(c.price)}</td>
                <td style={{ padding: '14px 20px' }}>
                  <button onClick={() => togglePublished(c.id, c.is_published)} style={{
                    width: '44px', height: '26px', borderRadius: '13px', border: 'none', cursor: 'pointer',
                    background: c.is_published ? '#34C759' : '#E8E8ED',
                    position: 'relative', transition: 'background 0.2s',
                  }}>
                    <div style={{
                      width: '20px', height: '20px', borderRadius: '50%', background: '#fff',
                      position: 'absolute', top: '3px', transition: 'left 0.2s',
                      left: c.is_published ? '21px' : '3px',
                      boxShadow: '0 1px 4px rgba(0,0,0,0.15)',
                    }} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
