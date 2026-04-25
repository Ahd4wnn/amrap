import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'
import { formatPrice } from '../utils/format'

export default function PaymentModal({ course, onClose, onSuccess }) {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [step, setStep] = useState('form')
  const [form, setForm] = useState({ card: '', expiry: '', cvv: '', name: '' })

  const handlePay = async () => {
    setStep('loading')
    await new Promise(r => setTimeout(r, 2000))

    await supabase.from('enrollments').insert({ user_id: user.id, course_id: course.id })
    await supabase.from('orders').insert({
      user_id: user.id, course_id: course.id,
      amount: course.price, status: 'paid', payment_id: 'demo_' + Date.now()
    })

    setStep('success')
    onSuccess()
  }

  const formatCard = (val) => val.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim()
  const formatExpiry = (val) => val.replace(/\D/g, '').slice(0, 4).replace(/(.{2})/, '$1/')

  const inputStyle = {
    width: '100%', padding: '13px 16px', borderRadius: '10px',
    border: '1px solid #E8E8ED', background: '#F5F5F7',
    fontFamily: 'DM Sans', fontSize: '0.9375rem', color: '#1D1D1F',
    outline: 'none', boxSizing: 'border-box',
  }
  const labelStyle = { fontFamily: 'DM Sans', fontSize: '0.8125rem', fontWeight: 500, color: '#1D1D1F', marginBottom: '6px', display: 'block' }

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(6px)', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
      <div style={{ background: '#fff', borderRadius: '20px', padding: '40px', maxWidth: '440px', width: '100%', boxShadow: '0 24px 80px rgba(0,0,0,0.15)', position: 'relative' }}>

        {step === 'success' ? (
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: '#E8F5E9', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', fontSize: '1.75rem', color: '#34C759' }}>✓</div>
            <h2 style={{ fontFamily: 'Lora, serif', fontWeight: 700, fontSize: '1.75rem', marginBottom: '10px' }}>You're enrolled!</h2>
            <p style={{ fontFamily: 'DM Sans', color: '#6E6E73', marginBottom: '28px' }}>Welcome to {course.title}. Start learning now.</p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
              <button onClick={() => navigate(`/learn/${course.slug}`)} style={{ background: '#0071E3', color: '#fff', fontFamily: 'DM Sans', fontWeight: 500, padding: '12px 24px', borderRadius: '10px', border: 'none', cursor: 'pointer' }}>Start Learning →</button>
              <button onClick={() => navigate('/dashboard')} style={{ background: '#F5F5F7', color: '#1D1D1F', fontFamily: 'DM Sans', fontWeight: 500, padding: '12px 24px', borderRadius: '10px', border: 'none', cursor: 'pointer' }}>Dashboard</button>
            </div>
          </div>
        ) : step === 'loading' ? (
          <div style={{ textAlign: 'center', padding: '40px 0' }}>
            <div style={{ fontFamily: 'DM Sans', color: '#6E6E73', fontSize: '1rem' }}>Processing payment...</div>
            <div style={{ marginTop: '20px', width: '40px', height: '40px', border: '3px solid #E8E8ED', borderTopColor: '#0071E3', borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '20px auto 0' }} />
            <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
          </div>
        ) : (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h2 style={{ fontFamily: 'Lora, serif', fontWeight: 700, fontSize: '1.4rem' }}>Complete Enrollment</h2>
              <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: '1.25rem', color: '#6E6E73', cursor: 'pointer' }}>✕</button>
            </div>

            <div style={{ background: '#F5F5F7', borderRadius: '12px', padding: '16px', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '14px' }}>
              <span style={{ fontSize: '2rem' }}>{course.icon}</span>
              <div>
                <div style={{ fontFamily: 'DM Sans', fontWeight: 600, color: '#1D1D1F', fontSize: '0.9375rem' }}>{course.title}</div>
                <div style={{ fontFamily: 'Lora, serif', fontWeight: 700, color: '#1D1D1F', fontSize: '1.1rem', marginTop: '2px' }}>{formatPrice(course.price)}</div>
              </div>
            </div>

            <div style={{ background: '#EBF4FF', borderRadius: '10px', padding: '12px 16px', marginBottom: '20px' }}>
              <div style={{ fontFamily: 'DM Sans', fontSize: '0.8125rem', color: '#0071E3' }}>🔒 Demo Mode — No real payment processed. Razorpay coming soon.</div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={labelStyle}>Card Number</label>
                <input style={inputStyle} placeholder="4242 4242 4242 4242" value={form.card} onChange={e => setForm(p => ({ ...p, card: formatCard(e.target.value) }))} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={labelStyle}>Expiry</label>
                  <input style={inputStyle} placeholder="MM/YY" value={form.expiry} onChange={e => setForm(p => ({ ...p, expiry: formatExpiry(e.target.value) }))} />
                </div>
                <div>
                  <label style={labelStyle}>CVV</label>
                  <input style={inputStyle} placeholder="•••" maxLength={3} value={form.cvv} onChange={e => setForm(p => ({ ...p, cvv: e.target.value.replace(/\D/g, '') }))} />
                </div>
              </div>
              <div>
                <label style={labelStyle}>Name on Card</label>
                <input style={inputStyle} placeholder="Your Full Name" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} />
              </div>
            </div>

            <button onClick={handlePay} style={{
              width: '100%', marginTop: '24px', padding: '16px',
              background: '#0071E3', color: '#fff', borderRadius: '12px',
              border: 'none', fontFamily: 'DM Sans', fontWeight: 600,
              fontSize: '1rem', cursor: 'pointer',
            }}>
              Pay {formatPrice(course.price)} & Enroll
            </button>
          </>
        )}
      </div>
    </div>
  )
}
