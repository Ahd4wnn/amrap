import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer style={{ background: '#1D1D1F', color: 'rgba(255,255,255,0.85)', padding: '64px 24px 32px' }}>
      <div style={{ maxWidth: '1080px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '40px', marginBottom: '48px' }}>
          <div>
            <div style={{ fontFamily: 'Lora, serif', fontWeight: 700, fontSize: '1.2rem', color: '#fff', marginBottom: '8px' }}>ARMRAP</div>
            <div style={{ fontFamily: 'DM Sans', fontSize: '0.875rem', color: 'rgba(255,255,255,0.45)', fontStyle: 'italic' }}>Skills that move you forward.</div>
          </div>
          <div style={{ display: 'flex', gap: '64px', flexWrap: 'wrap' }}>
            {[
              { heading: 'Courses', links: [['Digital Marketing', '/courses/digital-marketing-mastery'], ['Video Editing', '/courses/video-editing-pro'], ['Graphic Design', '/courses/graphic-design-fundamentals']] },
              { heading: 'Company', links: [['About', '/'], ['Contact', '/']] },
              { heading: 'Legal', links: [['Privacy', '/'], ['Terms', '/']] },
            ].map(col => (
              <div key={col.heading}>
                <div style={{ fontFamily: 'DM Sans', fontSize: '0.75rem', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: '16px' }}>{col.heading}</div>
                {col.links.map(([label, href]) => (
                  <Link key={label} to={href} style={{ display: 'block', fontFamily: 'DM Sans', fontSize: '0.875rem', color: 'rgba(255,255,255,0.65)', textDecoration: 'none', marginBottom: '10px' }}>{label}</Link>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '24px', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
          <span style={{ fontFamily: 'DM Sans', fontSize: '0.8125rem', color: 'rgba(255,255,255,0.35)' }}>© 2025 ARMRAP. All rights reserved.</span>
          <span style={{ fontFamily: 'DM Sans', fontSize: '0.8125rem', color: 'rgba(255,255,255,0.35)' }}>Made with care in India 🇮🇳</span>
        </div>
      </div>
    </footer>
  )
}
