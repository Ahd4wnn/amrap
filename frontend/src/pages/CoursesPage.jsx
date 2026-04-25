import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import CourseCard from '../components/CourseCard'

const FILTERS = ['All', 'Marketing', 'Video', 'Design']

export default function CoursesPage() {
  const [courses, setCourses] = useState([])
  const [filter, setFilter] = useState('All')

  useEffect(() => {
    supabase.from('courses').select('*').eq('is_published', true).order('created_at')
      .then(({ data }) => setCourses(data || []))
  }, [])

  const filtered = filter === 'All' ? courses : courses.filter(c => c.category === filter)

  return (
    <main style={{ paddingTop: '52px' }}>
      <section style={{ background: '#F5F5F7', padding: '80px 24px 60px' }}>
        <div style={{ maxWidth: '1080px', margin: '0 auto' }}>
          <div style={{ fontFamily: 'DM Sans', fontSize: '0.75rem', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#6E6E73', marginBottom: '12px' }}>ALL COURSES</div>
          <h1 style={{ fontFamily: 'Lora, serif', fontWeight: 700, fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', color: '#1D1D1F' }}>Expand your skills.</h1>
        </div>
      </section>

      <div style={{ borderBottom: '1px solid #E8E8ED', padding: '16px 24px', position: 'sticky', top: '52px', background: '#fff', zIndex: 10 }}>
        <div style={{ maxWidth: '1080px', margin: '0 auto', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {FILTERS.map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{
              fontFamily: 'DM Sans', fontSize: '0.875rem', fontWeight: filter === f ? 600 : 400,
              padding: '8px 20px', borderRadius: '980px', cursor: 'pointer', border: 'none',
              background: filter === f ? '#1D1D1F' : '#F5F5F7',
              color: filter === f ? '#fff' : '#6E6E73',
              transition: 'all 0.2s',
            }}>{f}</button>
          ))}
        </div>
      </div>

      <section style={{ padding: '60px 24px 100px' }}>
        <div style={{ maxWidth: '1080px', margin: '0 auto' }}>
          {filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '80px 0', color: '#AEAEB2', fontFamily: 'DM Sans' }}>No courses found.</div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
              {filtered.map(course => <CourseCard key={course.id} course={course} />)}
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
