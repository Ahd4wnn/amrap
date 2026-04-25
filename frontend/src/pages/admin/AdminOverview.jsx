import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import { formatPrice } from '../../utils/format'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

export default function AdminOverview() {
  const [stats, setStats] = useState({ revenue: 0, users: 0, enrollments: 0, orders: [] })

  useEffect(() => {
    async function load() {
      const [{ data: orders }, { count: users }, { count: enrollments }] = await Promise.all([
        supabase.from('orders').select('amount, status, created_at, profiles(full_name), courses(title)').eq('status', 'paid').order('created_at', { ascending: false }),
        supabase.from('profiles').select('*', { count: 'exact', head: true }),
        supabase.from('enrollments').select('*', { count: 'exact', head: true }),
      ])
      const revenue = (orders || []).reduce((s, o) => s + o.amount, 0)
      setStats({ revenue, users: users || 0, enrollments: enrollments || 0, orders: orders || [] })
    }
    load()
  }, [])

  const chartData = [
    { month: 'Nov', revenue: 0 }, { month: 'Dec', revenue: 0 },
    { month: 'Jan', revenue: 0 }, { month: 'Feb', revenue: 0 },
    { month: 'Mar', revenue: 0 },
    { month: 'Apr', revenue: stats.revenue / 100 },
  ]

  const statCards = [
    { label: 'Total Revenue', value: formatPrice(stats.revenue) },
    { label: 'MRR', value: formatPrice(stats.revenue) },
    { label: 'Total Users', value: stats.users },
    { label: 'Enrollments', value: stats.enrollments },
  ]

  return (
    <div>
      <div style={{ fontFamily: 'DM Sans', fontSize: '0.75rem', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#6E6E73', marginBottom: '8px' }}>OVERVIEW</div>
      <h1 style={{ fontFamily: 'Lora, serif', fontWeight: 700, fontSize: '2rem', marginBottom: '32px' }}>Dashboard</h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '32px' }}>
        {statCards.map(({ label, value }) => (
          <div key={label} style={{ background: '#fff', borderRadius: '16px', padding: '24px' }}>
            <div style={{ fontFamily: 'DM Sans', fontSize: '0.75rem', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#6E6E73', marginBottom: '8px' }}>{label}</div>
            <div style={{ fontFamily: 'Lora, serif', fontWeight: 700, fontSize: '2rem', color: '#1D1D1F' }}>{value}</div>
          </div>
        ))}
      </div>

      <div style={{ background: '#fff', borderRadius: '16px', padding: '28px', marginBottom: '32px' }}>
        <h3 style={{ fontFamily: 'Lora, serif', fontWeight: 700, fontSize: '1.25rem', marginBottom: '24px' }}>Revenue Overview</h3>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E8E8ED" />
            <XAxis dataKey="month" tick={{ fontFamily: 'DM Sans', fontSize: 12, fill: '#AEAEB2' }} />
            <YAxis tick={{ fontFamily: 'DM Sans', fontSize: 12, fill: '#AEAEB2' }} />
            <Tooltip formatter={v => [`₹${v}`, 'Revenue']} />
            <Area type="monotone" dataKey="revenue" stroke="#0071E3" fill="rgba(0,113,227,0.08)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div style={{ background: '#fff', borderRadius: '16px', overflow: 'hidden' }}>
        <div style={{ padding: '24px 28px', borderBottom: '1px solid #E8E8ED' }}>
          <h3 style={{ fontFamily: 'Lora, serif', fontWeight: 700, fontSize: '1.25rem' }}>Recent Orders</h3>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#F5F5F7' }}>
              {['User', 'Course', 'Amount', 'Status', 'Date'].map(h => (
                <th key={h} style={{ padding: '12px 20px', fontFamily: 'DM Sans', fontSize: '0.75rem', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#6E6E73', textAlign: 'left' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {stats.orders.length === 0 ? (
              <tr><td colSpan={5} style={{ padding: '40px', textAlign: 'center', fontFamily: 'DM Sans', color: '#AEAEB2' }}>No orders yet.</td></tr>
            ) : stats.orders.map((o, i) => (
              <tr key={i} style={{ borderBottom: '1px solid #F5F5F7' }}>
                <td style={{ padding: '14px 20px', fontFamily: 'DM Sans', fontSize: '0.9rem', color: '#1D1D1F' }}>{o.profiles?.full_name || '—'}</td>
                <td style={{ padding: '14px 20px', fontFamily: 'DM Sans', fontSize: '0.9rem', color: '#6E6E73' }}>{o.courses?.title || '—'}</td>
                <td style={{ padding: '14px 20px', fontFamily: 'DM Sans', fontSize: '0.9rem', color: '#1D1D1F', fontWeight: 500 }}>{formatPrice(o.amount)}</td>
                <td style={{ padding: '14px 20px' }}>
                  <span style={{ fontFamily: 'DM Sans', fontSize: '0.8rem', fontWeight: 500, background: '#E8F5E9', color: '#1B8A2E', padding: '4px 12px', borderRadius: '980px' }}>Paid</span>
                </td>
                <td style={{ padding: '14px 20px', fontFamily: 'DM Sans', fontSize: '0.875rem', color: '#AEAEB2' }}>{new Date(o.created_at).toLocaleDateString('en-IN')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
