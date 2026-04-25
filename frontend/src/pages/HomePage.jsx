import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import CourseCard from '../components/CourseCard'

export default function HomePage() {
  const [courses, setCourses] = useState([])

  useEffect(() => {
    supabase.from('courses').select('*').eq('is_published', true).order('created_at').limit(3)
      .then(({ data }) => setCourses(data || []))
  }, [])

  return (
    <main style={{ paddingTop: '52px' }}>

      {/* HERO */}
      <section style={{ background: '#FAF9F6', padding: '120px 24px 100px', textAlign: 'center' }}>
        <div style={{ maxWidth: '780px', margin: '0 auto' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center',
            background: '#E8E8ED', borderRadius: '980px',
            padding: '6px 18px', marginBottom: '28px',
            fontFamily: 'DM Sans', fontSize: '0.8125rem', fontWeight: 500, color: '#6E6E73',
          }}>Professional Online Courses</div>

          <h1 style={{
            fontFamily: 'Lora, serif', fontWeight: 700,
            fontSize: 'clamp(2.8rem, 6vw, 5rem)',
            lineHeight: 1.08, letterSpacing: '-0.02em',
            color: '#1D1D1F', marginBottom: '24px',
          }}>
            Skills that open<br />
            <em style={{ color: '#6E6E73' }}>doors for you.</em>
          </h1>

          <p style={{
            fontFamily: 'DM Sans', fontSize: '1.125rem',
            color: '#6E6E73', lineHeight: 1.65,
            maxWidth: '520px', margin: '0 auto 40px',
          }}>
            Master Digital Marketing, Video Editing, and Graphic Design
            with expert-led courses built for real careers.
          </p>

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/courses" style={{
              background: '#0071E3', color: '#fff',
              fontFamily: 'DM Sans', fontWeight: 500, fontSize: '0.9375rem',
              padding: '14px 32px', borderRadius: '980px', textDecoration: 'none',
              transition: 'background 0.2s',
            }}>Explore Courses</Link>
            <a href="#courses" style={{
              background: 'transparent', color: '#1D1D1F',
              fontFamily: 'DM Sans', fontWeight: 500, fontSize: '0.9375rem',
              padding: '14px 32px', borderRadius: '980px', textDecoration: 'none',
              border: '1px solid #D2D2D7', transition: 'border-color 0.2s',
            }}>Learn More</a>
          </div>

          <div style={{ marginTop: '40px', fontFamily: 'DM Sans', fontSize: '0.875rem', color: '#AEAEB2' }}>
            ⭐⭐⭐⭐⭐ &nbsp; Joined by 2,000+ learners &nbsp;·&nbsp; 4.9 average rating
          </div>
        </div>
      </section>

      {/* COURSES */}
      <section id="courses" style={{ background: '#fff', padding: '100px 24px' }}>
        <div style={{ maxWidth: '1080px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <div style={{ fontFamily: 'DM Sans', fontSize: '0.75rem', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#6E6E73', marginBottom: '12px' }}>OUR COURSES</div>
            <h2 style={{ fontFamily: 'Lora, serif', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, color: '#1D1D1F' }}>Everything you need.</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
            {courses.map(course => <CourseCard key={course.id} course={course} />)}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section style={{ background: '#F5F5F7', padding: '80px 24px' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto', display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '40px', textAlign: 'center' }}>
          {[['2,000+', 'Students Enrolled'], ['3', 'Expert Courses'], ['4.9 ★', 'Average Rating']].map(([val, label]) => (
            <div key={label}>
              <div style={{ fontFamily: 'Lora, serif', fontWeight: 700, fontSize: '3rem', color: '#1D1D1F' }}>{val}</div>
              <div style={{ fontFamily: 'DM Sans', fontSize: '0.9375rem', color: '#6E6E73', marginTop: '6px' }}>{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ background: '#fff', padding: '100px 24px' }}>
        <div style={{ maxWidth: '1080px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'Lora, serif', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, textAlign: 'center', marginBottom: '48px' }}>Loved by learners.</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
            {[
              { quote: "ARMRAP's Graphic Design course completely changed how I approach client work. Worth every rupee.", name: 'Priya S.', role: 'Brand Designer' },
              { quote: "I landed my first digital marketing job within 3 months of finishing the course. Incredible value.", name: 'Karthik R.', role: 'Marketing Executive' },
            ].map(({ quote, name, role }) => (
              <div key={name} style={{ background: '#F5F5F7', borderRadius: '18px', padding: '36px' }}>
                <div style={{ fontFamily: 'Lora, serif', fontSize: '2.5rem', color: '#D2D2D7', lineHeight: 0.8, marginBottom: '16px' }}>"</div>
                <p style={{ fontFamily: 'Lora, serif', fontStyle: 'italic', fontSize: '1.1rem', color: '#1D1D1F', lineHeight: 1.6 }}>{quote}</p>
                <div style={{ marginTop: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#E8E8ED', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'DM Sans', fontWeight: 600 }}>{name[0]}</div>
                  <div>
                    <div style={{ fontFamily: 'DM Sans', fontWeight: 600, color: '#1D1D1F', fontSize: '0.9rem' }}>{name}</div>
                    <div style={{ fontFamily: 'DM Sans', color: '#6E6E73', fontSize: '0.8rem' }}>{role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section style={{ background: '#1D1D1F', padding: '100px 24px', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'Lora, serif', fontWeight: 700, fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#fff', marginBottom: '16px' }}>Start learning today.</h2>
        <p style={{ fontFamily: 'DM Sans', color: 'rgba(255,255,255,0.55)', marginBottom: '36px', fontSize: '1.0625rem' }}>Join thousands of learners building real careers.</p>
        <Link to="/courses" style={{
          background: '#0071E3', color: '#fff',
          fontFamily: 'DM Sans', fontWeight: 500, fontSize: '0.9375rem',
          padding: '14px 36px', borderRadius: '980px', textDecoration: 'none',
        }}>Browse All Courses →</Link>
      </section>

    </main>
  )
}
