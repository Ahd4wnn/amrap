import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'
import { formatPrice } from '../utils/format'
import PaymentModal from '../components/PaymentModal'

export default function CourseDetailPage() {
  const { slug } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()

  const [course, setCourse] = useState(null)
  const [modules, setModules] = useState([])
  const [lessons, setLessons] = useState([])
  const [learns, setLearns] = useState([])
  const [instructor, setInstructor] = useState(null)
  const [enrolled, setEnrolled] = useState(false)
  const [openModules, setOpenModules] = useState({})
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    async function load() {
      const { data: c } = await supabase.from('courses').select('*').eq('slug', slug).single()
      if (!c) { setLoading(false); return }
      setCourse(c)

      const { data: mods } = await supabase.from('modules').select('*').eq('course_id', c.id).order('position')
      setModules(mods || [])

      if (mods?.length) {
        const { data: less } = await supabase.from('lessons').select('*').in('module_id', mods.map(m => m.id)).order('position')
        setLessons(less || [])
      }

      const { data: lrns } = await supabase.from('course_learns').select('*').eq('course_id', c.id).order('position')
      setLearns(lrns || [])

      const { data: inst } = await supabase.from('instructors').select('*').eq('course_id', c.id).maybeSingle()
      setInstructor(inst)

      if (user) {
        const { data: enr } = await supabase.from('enrollments').select('id').eq('user_id', user.id).eq('course_id', c.id).maybeSingle()
        setEnrolled(!!enr)
      }

      setLoading(false)
    }
    load()
  }, [slug, user])

  const toggleModule = (id) => setOpenModules(prev => ({ ...prev, [id]: !prev[id] }))
  const getLessons = (modId) => lessons.filter(l => l.module_id === modId)

  if (loading) return <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'DM Sans', color: '#6E6E73', paddingTop: '52px' }}>Loading...</div>
  if (!course) return <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '16px', paddingTop: '52px' }}>
    <h2 style={{ fontFamily: 'Lora, serif' }}>Course not found.</h2>
    <a href="/courses" style={{ color: '#0071E3', fontFamily: 'DM Sans' }}>← Back to Courses</a>
  </div>

  return (
    <main style={{ paddingTop: '52px' }}>
      <section style={{ background: '#F5F5F7', padding: '60px 24px' }}>
        <div style={{ maxWidth: '1080px', margin: '0 auto' }}>
          <div style={{ fontFamily: 'DM Sans', fontSize: '0.8rem', color: '#6E6E73', marginBottom: '16px' }}>
            <a href="/courses" style={{ color: '#0071E3', textDecoration: 'none' }}>Courses</a> / {course.title}
          </div>
          <div style={{ fontFamily: 'DM Sans', fontSize: '0.75rem', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#6E6E73', marginBottom: '10px' }}>{course.category}</div>
          <h1 style={{ fontFamily: 'Lora, serif', fontWeight: 700, fontSize: 'clamp(2rem, 4vw, 3rem)', maxWidth: '600px', marginBottom: '16px' }}>{course.title}</h1>
          <p style={{ fontFamily: 'DM Sans', color: '#6E6E73', fontSize: '1.0625rem', maxWidth: '520px', marginBottom: '16px' }}>{course.description}</p>
          <div style={{ fontFamily: 'DM Sans', fontSize: '0.875rem', color: '#6E6E73' }}>⭐ {course.rating} ({course.review_count} reviews)</div>
        </div>
      </section>

      <section style={{ padding: '60px 24px 100px' }}>
        <div style={{ maxWidth: '1080px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 340px', gap: '48px', alignItems: 'start' }}>

          <div>
            {learns.length > 0 && (
              <div style={{ marginBottom: '48px' }}>
                <h3 style={{ fontFamily: 'Lora, serif', fontWeight: 700, fontSize: '1.5rem', marginBottom: '20px' }}>What You'll Learn</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  {learns.map(l => (
                    <div key={l.id} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', fontFamily: 'DM Sans', fontSize: '0.9rem', color: '#1D1D1F' }}>
                      <span style={{ color: '#0071E3', flexShrink: 0 }}>✓</span> {l.item}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {modules.length > 0 && (
              <div style={{ marginBottom: '48px' }}>
                <h3 style={{ fontFamily: 'Lora, serif', fontWeight: 700, fontSize: '1.5rem', marginBottom: '20px' }}>Course Curriculum</h3>
                {modules.map(mod => {
                  const modLessons = getLessons(mod.id)
                  const isOpen = openModules[mod.id]
                  return (
                    <div key={mod.id} style={{ borderBottom: '1px solid #E8E8ED' }}>
                      <div onClick={() => toggleModule(mod.id)} style={{
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                        padding: '18px 0', cursor: 'pointer',
                        fontFamily: 'DM Sans', fontWeight: 500, color: '#1D1D1F',
                      }}>
                        <span>{mod.title}</span>
                        <span style={{ color: '#6E6E73', fontSize: '0.875rem' }}>{modLessons.length} lessons {isOpen ? '▲' : '▼'}</span>
                      </div>
                      {isOpen && modLessons.map(l => (
                        <div key={l.id} style={{
                          padding: '10px 16px', display: 'flex', justifyContent: 'space-between',
                          background: '#F5F5F7', marginBottom: '2px', borderRadius: '6px',
                          fontFamily: 'DM Sans', fontSize: '0.875rem', color: '#6E6E73',
                        }}>
                          <span>{l.title}</span>
                          {l.is_free && <span style={{ color: '#0071E3', fontSize: '0.75rem', fontWeight: 500 }}>Free Preview</span>}
                        </div>
                      ))}
                    </div>
                  )
                })}
              </div>
            )}

            {instructor && (
              <div>
                <h3 style={{ fontFamily: 'Lora, serif', fontWeight: 700, fontSize: '1.5rem', marginBottom: '20px' }}>Your Instructor</h3>
                <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                  <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: '#E8E8ED', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'DM Sans', fontWeight: 600, fontSize: '1.25rem', flexShrink: 0 }}>{instructor.name[0]}</div>
                  <div>
                    <div style={{ fontFamily: 'DM Sans', fontWeight: 600, color: '#1D1D1F', marginBottom: '6px' }}>{instructor.name}</div>
                    <div style={{ fontFamily: 'DM Sans', fontSize: '0.9rem', color: '#6E6E73', lineHeight: 1.6 }}>{instructor.bio}</div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div style={{ position: 'sticky', top: '72px', background: '#F5F5F7', borderRadius: '18px', padding: '32px', border: '1px solid #E8E8ED' }}>
            <div style={{ fontFamily: 'Lora, serif', fontWeight: 700, fontSize: '2.2rem', color: '#1D1D1F', marginBottom: '4px' }}>{formatPrice(course.price)}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '24px' }}>
              {course.original_price && <span style={{ fontFamily: 'DM Sans', fontSize: '0.875rem', color: '#AEAEB2', textDecoration: 'line-through' }}>{formatPrice(course.original_price)}</span>}
              {course.discount_label && <span style={{ fontFamily: 'DM Sans', fontSize: '0.75rem', fontWeight: 600, color: '#0071E3', background: '#EBF4FF', padding: '3px 10px', borderRadius: '980px' }}>{course.discount_label}</span>}
            </div>

            {enrolled ? (
              <button onClick={() => navigate(`/learn/${course.slug}`)} style={{
                width: '100%', padding: '16px', borderRadius: '12px', border: 'none',
                background: '#34C759', color: '#fff', fontFamily: 'DM Sans',
                fontWeight: 600, fontSize: '1rem', cursor: 'pointer',
              }}>Continue Learning →</button>
            ) : (
              <button onClick={() => user ? setShowModal(true) : navigate(`/login?redirect=/courses/${slug}`)} style={{
                width: '100%', padding: '16px', borderRadius: '12px', border: 'none',
                background: '#0071E3', color: '#fff', fontFamily: 'DM Sans',
                fontWeight: 600, fontSize: '1rem', cursor: 'pointer',
                transition: 'background 0.2s',
              }}>
                {user ? 'Enroll Now' : 'Sign In to Enroll'}
              </button>
            )}

            <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {['✓ Lifetime access', '✓ Certificate of completion', '✓ 30-day money-back guarantee'].map(t => (
                <div key={t} style={{ fontFamily: 'DM Sans', fontSize: '0.875rem', color: '#6E6E73' }}>{t}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {showModal && (
        <PaymentModal
          course={course}
          onClose={() => setShowModal(false)}
          onSuccess={() => { setEnrolled(true); setShowModal(false) }}
        />
      )}
    </main>
  )
}
