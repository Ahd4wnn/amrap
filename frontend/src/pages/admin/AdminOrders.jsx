import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import { formatPrice } from '../../utils/format'

const STATUS_STYLES = {
  paid:    { bg: '#E8F5E9', color: '#1B8A2E' },
  pending: { bg: '#FFF8E1', color: '#B26E00' },
  failed:  { bg: '#FFEBEE', color: '#C62828' },
}

export default function AdminOrders() {
  const [orders, setOrders] = useState([])
  const [filter, setFilter] = useState('All')

  useEffect(() => {
    supabase.from('orders')
      .select('*, profiles(full_name), courses(title)')
      .order('created_at', { ascending: false })
      .then(({ data }) => setOrders(data || []))
  }, [])

  const filtered = filter === 'All' ? orders : orders.filter(o => o.status === filter.toLowerCase())

  return (
    <div>
      <h1 style={{ fontFamily: 'Lora, serif', fontWeight: 700, fontSize: '2rem', marginBottom: '24px' }}>Orders</h1>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '24px', flexWrap: 'wrap' }}>
        {['All', 'Paid', 'Pending', 'Failed'].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{
            fontFamily: 'DM Sans', fontSize: '0.875rem', fontWeight: filter === f ? 600 : 400,
            padding: '8px 20px', borderRadius: '980px', cursor: 'pointer', border: 'none',
            background: filter === f ? '#1D1D1F' : '#fff',
            color: filter === f ? '#fff' : '#6E6E73',
          }}>{f}</button>
        ))}
      </div>
      <div style={{ background: '#fff', borderRadius: '16px', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#F5F5F7' }}>
              {['Order ID', 'User', 'Course', 'Amount', 'Status', 'Date'].map(h => (
                <th key={h} style={{ padding: '12px 20px', fontFamily: 'DM Sans', fontSize: '0.75rem', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#6E6E73', textAlign: 'left' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan={6} style={{ padding: '40px', textAlign: 'center', fontFamily: 'DM Sans', color: '#AEAEB2' }}>No orders found.</td></tr>
            ) : filtered.map(o => {
              const s = STATUS_STYLES[o.status] || STATUS_STYLES.pending
              return (
                <tr key={o.id} style={{ borderBottom: '1px solid #F5F5F7' }}>
                  <td style={{ padding: '14px 20px', fontFamily: 'DM Sans', fontSize: '0.8rem', color: '#AEAEB2' }}>{o.id.slice(0, 8)}...</td>
                  <td style={{ padding: '14px 20px', fontFamily: 'DM Sans', fontSize: '0.9rem', color: '#1D1D1F' }}>{o.profiles?.full_name || '—'}</td>
                  <td style={{ padding: '14px 20px', fontFamily: 'DM Sans', fontSize: '0.875rem', color: '#6E6E73' }}>{o.courses?.title || '—'}</td>
                  <td style={{ padding: '14px 20px', fontFamily: 'DM Sans', fontWeight: 500, color: '#1D1D1F' }}>{formatPrice(o.amount)}</td>
                  <td style={{ padding: '14px 20px' }}>
                    <span style={{ fontFamily: 'DM Sans', fontSize: '0.8rem', fontWeight: 500, background: s.bg, color: s.color, padding: '4px 12px', borderRadius: '980px' }}>{o.status}</span>
                  </td>
                  <td style={{ padding: '14px 20px', fontFamily: 'DM Sans', fontSize: '0.875rem', color: '#AEAEB2' }}>{new Date(o.created_at).toLocaleDateString('en-IN')}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
