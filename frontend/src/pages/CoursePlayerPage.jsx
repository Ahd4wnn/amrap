import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'

export default function CoursePlayerPage() {
  const { slug } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()

  const [course, setCourse] = useState(null)
  const [modules, setModules] = useState([])
  const [lessons, setLessons] = useState([])
  const [activeLesson, setActiveLesson] = useState(null)
  const [completedLessons, setCompletedLessons] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      const { data: c } = await supabase.from('courses').select('*').eq('slug', slug).single()
      if (!c) { navigate('/courses'); return }

      const { data: enr } = await supabase.from('enrollments').select('id').eq('user_id', user.id).eq('course_id', c.id).maybeSingle()
      if (!enr) { navigate(`/courses/${slug}`); return }

      setCourse(c)

      const { data: mods } = await supabase.from('modules').select('*').eq('course_id', c.id).order('position')
      setModules(mods || [])

      if (mods?.length) {
        const { data: less } = await supabase.from('lessons').select('*').in('module_id', mods.map(m => m.id)).order('position')
        setLessons(less || [])
        if (less?.length) setActiveLesson(less[0])
      }

      const { data: progress } = await supabase.from('lesson_progress').select('lesson_id').eq('user_id', user.id).eq('completed', true)
      setCompletedLessons((progress || []).map(p => p.lesson_id))

      setLoading(false)
    }
    load()
  }, [slug, user])

  const markComplete = async (lessonId) => {
    if (completedLessons.includes(lessonId)) return
    await supabase.from('lesson_progress').upsert({ user_id: user.id, lesson_id: lessonId, completed: true, completed_at: new Date().toISOString() })
    setCompletedLessons(prev => [...prev, lessonId])
  }

  const getLessons = (modId) => lessons.filter(l => l.module_id === modId)
  const progress = lessons.length ? Math.round((completedLessons.length / lessons.length) * 100) : 0

  if (loading) return <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'DM Sans', color: '#6E6E73' }}>Loading...</div>

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#1D1D1F' }}>

      <div style={{ width: '320px', flexShrink: 0, background: '#111', borderRight: '1px solid rgba(255,255,255,0.08)', overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '20px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <button onClick={() => navigate('/dashboard')} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.5)', fontFamily: 'DM Sans', fontSize: '0.8125rem', cursor: 'pointer', marginBottom: '12px', padding: 0 }}>← Dashboard</button>
          <div style={{ fontFamily: 'Lora, serif', fontWeight: 700, color: '#fff', fontSize: '1rem', lineHeight: 1.3, marginBottom: '12px' }}>{course?.title}</div>
          <div style={{ height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px' }}>
            <div style={{ height: '100%', width: `${progress}%`, background: '#0071E3', borderRadius: '2px', transition: 'width 0.3s' }} />
          </div>
          <div style={{ fontFamily: 'DM Sans', fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', marginTop: '6px' }}>{progress}% complete</div>
        </div>

        <div style={{ flex: 1, overflowY: 'auto' }}>
          {modules.map((mod, mi) => (
            <div key={mod.id}>
              <div style={{ padding: '14px 20px', fontFamily: 'DM Sans', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)' }}>
                {mi + 1}. {mod.title}
              </div>
              {getLessons(mod.id).map(lesson => {
                const isActive = activeLesson?.id === lesson.id
                const isDone = completedLessons.includes(lesson.id)
                return (
                  <div key={lesson.id} onClick={() => setActiveLesson(lesson)} style={{
                    padding: '12px 20px', cursor: 'pointer',
                    background: isActive ? 'rgba(0,113,227,0.15)' : 'transparent',
                    borderLeft: isActive ? '3px solid #0071E3' : '3px solid transparent',
                    transition: 'background 0.2s',
                    display: 'flex', alignItems: 'center', gap: '10px',
                  }}>
                    <div style={{
                      width: '20px', height: '20px', borderRadius: '50%', flexShrink: 0,
                      background: isDone ? '#34C759' : 'rgba(255,255,255,0.1)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '0.6rem', color: '#fff',
                    }}>{isDone ? '✓' : ''}</div>
                    <span style={{ fontFamily: 'DM Sans', fontSize: '0.875rem', color: isActive ? '#fff' : 'rgba(255,255,255,0.65)', lineHeight: 1.4 }}>{lesson.title}</span>
                  </div>
                )
              })}
            </div>
          ))}
        </div>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflowY: 'auto' }}>
        {activeLesson ? (
          <>
            <div style={{ background: '#000', position: 'relative', paddingTop: '56.25%' }}>
              <iframe
                src={activeLesson.video_url}
                title={activeLesson.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
              />
            </div>

            <div style={{ padding: '32px', background: '#1D1D1F', flex: 1 }}>
              <div style={{ maxWidth: '720px' }}>
                <div style={{ fontFamily: 'DM Sans', fontSize: '0.75rem', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: '10px' }}>{course?.title}</div>
                <h2 style={{ fontFamily: 'Lora, serif', fontWeight: 700, fontSize: '1.75rem', color: '#fff', marginBottom: '24px' }}>{activeLesson.title}</h2>

                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  {!completedLessons.includes(activeLesson.id) && (
                    <button onClick={() => markComplete(activeLesson.id)} style={{
                      background: '#34C759', color: '#fff', border: 'none',
                      fontFamily: 'DM Sans', fontWeight: 500, fontSize: '0.9rem',
                      padding: '12px 24px', borderRadius: '980px', cursor: 'pointer',
                    }}>✓ Mark as Complete</button>
                  )}

                  {(() => {
                    const idx = lessons.findIndex(l => l.id === activeLesson.id)
                    const next = lessons[idx + 1]
                    return next ? (
                      <button onClick={() => setActiveLesson(next)} style={{
                        background: '#0071E3', color: '#fff', border: 'none',
                        fontFamily: 'DM Sans', fontWeight: 500, fontSize: '0.9rem',
                        padding: '12px 24px', borderRadius: '980px', cursor: 'pointer',
                      }}>Next Lesson →</button>
                    ) : (
                      <div style={{ fontFamily: 'DM Sans', color: '#34C759', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        🎉 You've completed the course!
                      </div>
                    )
                  })()}
                </div>
              </div>
            </div>
          </>
        ) : (
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.4)', fontFamily: 'DM Sans' }}>
            Select a lesson to begin
          </div>
        )}
      </div>
    </div>
  )
}
