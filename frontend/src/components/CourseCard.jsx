import { Link } from 'react-router-dom'
import { formatPrice } from '../utils/format'

export default function CourseCard({ course }) {
  return (
    <div style={{
      background: '#F5F5F7', borderRadius: '18px',
      overflow: 'hidden', transition: 'transform 0.3s, box-shadow 0.3s',
      display: 'flex', flexDirection: 'column',
    }}
    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 20px 60px rgba(0,0,0,0.08)' }}
    onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}>

      <div style={{
        height: '200px', background: course.gradient,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        position: 'relative', fontSize: '3.5rem',
      }}>
        {course.icon}
        <div style={{
          position: 'absolute', bottom: '14px', left: '14px',
          background: 'rgba(255,255,255,0.22)', backdropFilter: 'blur(8px)',
          color: '#fff', borderRadius: '980px',
          padding: '4px 12px', fontSize: '0.75rem', fontWeight: 500,
          fontFamily: 'DM Sans',
        }}>{course.category}</div>
      </div>

      <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontFamily: 'Lora, serif', fontWeight: 700, fontSize: '1.125rem', color: '#1D1D1F', marginBottom: '8px' }}>{course.title}</div>
        <div style={{ fontFamily: 'DM Sans', fontSize: '0.9rem', color: '#6E6E73', lineHeight: 1.55, flex: 1 }}>{course.description}</div>
        <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <span style={{ fontFamily: 'Lora, serif', fontWeight: 700, fontSize: '1.4rem', color: '#1D1D1F' }}>{formatPrice(course.price)}</span>
            {course.original_price && (
              <span style={{ fontFamily: 'DM Sans', fontSize: '0.8rem', color: '#AEAEB2', textDecoration: 'line-through', marginLeft: '8px' }}>{formatPrice(course.original_price)}</span>
            )}
          </div>
          <Link to={`/courses/${course.slug}`} style={{
            fontFamily: 'DM Sans', fontSize: '0.875rem', fontWeight: 500,
            color: '#0071E3', textDecoration: 'none',
          }}>Enroll →</Link>
        </div>
      </div>
    </div>
  )
}
