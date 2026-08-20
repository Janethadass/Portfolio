import { useState } from 'react'
import profilePhoto from '@/imports/WhatsApp_Image_2026-08-09_at_1.34.46_PM.jpeg'

const NAV = ['About', 'Education', 'Experience', 'Skills', 'Projects', 'Certificates', 'Contact']

const SKILLS = {
  'Programming & Scripting': ['Java', 'PHP', 'SQL/MySQL', 'Python', 'C', '.NET', 'HTML'],
  'Architecture': ['Cloud Computing', 'Full-Stack Web', 'Embedded Systems'],
  'Databases & OS': ['Oracle', 'MySQL', 'Ubuntu Linux', 'VS Code'],
  'Analytics & Tools': ['Power BI', 'Data Analytics', 'Microsoft Office'],
}

const INTERNSHIPS = [
  { company: 'T4TEQ Software Solutions', role: 'Data Analytics Intern', desc: 'Optimized dataset parsing to clean tracking variables for client reporting dashboards.' },
  { company: 'HCIICT, Holy Cross College', role: 'Sensor Technology Intern', desc: 'Acquired familiarity with telemetry data streaming, modular hardware signaling, and embedded firmware configurations.' },
  { company: 'T4TEQ Software Solutions', role: 'Power BI Intern', desc: 'Configured interactive reporting dashboards and integrated multi-source variables into scannable logical layouts.' },
  { company: 'HCIICT, Holy Cross College', role: 'Full Stack Development Intern', desc: 'Collaborated on architectural design, UI prototyping, and building localized testing databases for web applications.' },
  { company: 'Hitakey Tech Solution', role: 'PHP & SQL Engineering Intern', desc: 'Developed relational database tables, optimized server queries, and configured secure dynamic structural forms.' },
]

const CERTS = [
  'SWAYAM — Effective Writing (2025)',
  'Next Gen AI: Innovations and Impacts — Holy Cross College (2025)',
  'International Digital Innovation Summit: Environmental Technologies — Holy Cross College (2025)',
  "Futuristic Trends in Computational Sciences'24 — Holy Cross College (2025)",
  'Futuristic Trends in Computational Sciences — Holy Cross College (2023)',
  'National Cyber Security Conclave — Holy Cross College (2025)',
  'Research Areas in Data Analytics and Security — Holy Cross College (2022)',
]

const PROJECTS = [
  {
    title: 'QR CODE VEHICLE PARKING MANAGEMENT SYSTEM',
    period: '2025 — 2026',
    badge: 'PROJECT LEAD',
    image: 'https://images.unsplash.com/photo-1767284930032-a3ec57d129b4?w=700&h=480&fit=crop&auto=format',
    imageAlt: 'QR code parking meter in a city environment',
    color: '#4f46e5',
    tags: ['QR Tokens', 'Relational DB', 'Mobile-Optimized', 'Real-time Verification'],
    points: [
      { label: 'ARCHITECTURE LEADERSHIP', color: '#7c3aed', text: 'Supervised the complete development lifecycle, linking dynamic relational lookups with mobile-optimized scanning components.' },
      { label: 'FUNCTIONALITY DESIGN', color: '#4f46e5', text: 'Engineered an instantaneous QR token verification algorithm, streamlining slot reservations and eliminating physical queuing bottlenecks.' },
    ],
  },
  {
    title: 'CITIZEN CONNECT',
    period: '2025 — 2026',
    badge: 'TEAM PROJECT',
    image: 'https://images.unsplash.com/photo-1724862936518-ae7fcfc052c1?w=700&h=480&fit=crop&auto=format',
    imageAlt: 'Mobile app showing community social connection platform',
    color: '#0891b2',
    tags: ['Community Platform', 'PHP', 'MySQL', 'Full Stack'],
    points: [
      { label: 'PLATFORM DESIGN', color: '#0891b2', text: 'Built a civic engagement platform connecting citizens with local government services, announcements, and community initiatives.' },
      { label: 'TECHNICAL IMPLEMENTATION', color: '#7c3aed', text: 'Developed RESTful backend with PHP and MySQL, integrated dynamic dashboards, and implemented secure user authentication workflows.' },
    ],
  },
]

const C = {
  bg: '#f0f4ff',
  surface: '#ffffff',
  surface2: '#e8edf8',
  indigo: '#4f46e5',
  violet: '#7c3aed',
  teal: '#0891b2',
  text: '#1a1f36',
  muted: '#64748b',
  dim: '#94a3b8',
  border: 'rgba(79,70,229,0.15)',
}

export default function App() {
  const [activeProject, setActiveProject] = useState(0)

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: C.bg, color: C.text, minHeight: '100vh' }}>

      {/* NAV */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        background: 'rgba(240,244,255,0.93)', backdropFilter: 'blur(12px)',
        borderBottom: `1px solid ${C.border}`,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 2.5rem', height: '50px',
      }}>
        <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: '1.2rem', letterSpacing: '0.06em', color: C.indigo }}>JA/</span>
        <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
          {NAV.map(n => (
            <button key={n}
              onClick={() => document.getElementById(n.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })}
              style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: "'JetBrains Mono', monospace", fontSize: '0.65rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: C.muted, transition: 'color 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = C.indigo)}
              onMouseLeave={e => (e.currentTarget.style.color = C.muted)}
            >{n}</button>
          ))}
        </div>
      </nav>

      {/* HERO / ABOUT */}
      <section id="about" style={{
        minHeight: '100vh', padding: '5.5rem 4rem 3.5rem',
        background: 'linear-gradient(135deg, #f0f4ff 0%, #e8edf8 60%, #ede9fe 100%)',
        position: 'relative', overflow: 'hidden',
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3.5rem', alignItems: 'center',
      }}>
        <div style={{ position: 'absolute', top: '-80px', right: '-80px', width: '420px', height: '420px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,58,237,0.09) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '-60px', left: '20%', width: '300px', height: '300px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(79,70,229,0.07) 0%, transparent 70%)', pointerEvents: 'none' }} />

        {/* LEFT */}
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.63rem', color: C.indigo, letterSpacing: '0.14em', marginBottom: '0.75rem' }}>&gt; PORTFOLIO_2025 / JANETHA_A</div>
          <h1 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: 'clamp(2.8rem, 6vw, 5rem)', lineHeight: 0.92, letterSpacing: '-0.02em', color: C.text, margin: '0 0 0.75rem' }}>
            JANETHA<br /><span style={{ color: C.indigo }}>A.</span>
          </h1>
          <p style={{ fontSize: '0.82rem', lineHeight: 1.55, color: C.muted, marginBottom: '1.25rem', fontWeight: 500 }}>
            MCA Candidate · Full-Stack Developer · Data Analyst · Power BI Specialist
          </p>

          {/* About Me */}
          <div style={{ background: C.surface, borderRadius: '10px', border: `1px solid ${C.border}`, padding: '1.25rem', marginBottom: '1.5rem' }}>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.58rem', color: C.indigo, letterSpacing: '0.12em', marginBottom: '0.6rem' }}>// ABOUT ME</div>
            <p style={{ fontSize: '0.8rem', color: C.muted, lineHeight: 1.7, margin: 0 }}>
              I am Janetha A., a passionate MCA student at Holy Cross College, Trichy, with a strong foundation
              in full-stack development, data analytics, and Power BI dashboard design. With hands-on experience
              across five internships spanning analytics, sensor technology, PHP engineering, and web development,
              I bring both theoretical knowledge and real-world problem-solving skills — from smart parking systems
              to civic engagement platforms.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
            <a href="https://github.com/Janethadass" target="_blank" rel="noreferrer" style={btn(C.indigo, '#fff')}>GitHub</a>
            <a href="https://www.linkedin.com/in/janetha-a-237431403" target="_blank" rel="noreferrer" style={btn(C.violet, '#fff')}>LinkedIn</a>
            <a href="mailto:janethadass05@gmail.com" style={btn('transparent', C.indigo, `1px solid ${C.indigo}`)}>Contact</a>
          </div>
        </div>

        {/* RIGHT — photo card + stats */}
        <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>

          {/* Photo — tilted card style */}
          <div style={{ position: 'relative', width: '220px' }}>
            {/* shadow card behind */}
            <div style={{ position: 'absolute', inset: 0, borderRadius: '16px', background: `linear-gradient(135deg, ${C.indigo}, ${C.violet})`, transform: 'rotate(4deg)', opacity: 0.25 }} />
            <div style={{ position: 'absolute', inset: 0, borderRadius: '16px', background: C.surface2, transform: 'rotate(2deg)' }} />
            {/* main card */}
            <div style={{ position: 'relative', borderRadius: '14px', overflow: 'hidden', border: `3px solid ${C.surface}`, boxShadow: `0 16px 48px rgba(79,70,229,0.22)` }}>
              <img
                src={profilePhoto}
                alt="Janetha A — professional portrait"
                style={{ width: '220px', height: '270px', objectFit: 'cover', objectPosition: 'top center', display: 'block' }}
              />
              {/* name strip at bottom */}
              <div style={{ background: `linear-gradient(135deg, ${C.indigo}, ${C.violet})`, padding: '0.6rem 1rem', textAlign: 'center' }}>
                <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: '0.95rem', color: '#fff', letterSpacing: '0.06em' }}>JANETHA A.</div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.55rem', color: 'rgba(255,255,255,0.75)', letterSpacing: '0.08em' }}>MCA · Holy Cross College</div>
              </div>
            </div>
          </div>

          {/* stats */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', width: '100%', maxWidth: '280px' }}>
            {[
              { label: 'Internships', value: '05' },
              { label: 'Projects', value: '02+' },
              { label: 'MCA CGPA', value: '7.08' },
              { label: 'BCA CGPA', value: '7.09' },
            ].map(s => (
              <div key={s.label} style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: '8px', padding: '0.9rem', textAlign: 'center', boxShadow: '0 2px 8px rgba(79,70,229,0.05)' }}>
                <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: '1.8rem', color: C.indigo, lineHeight: 1 }}>{s.value}</div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.55rem', color: C.dim, letterSpacing: '0.08em', textTransform: 'uppercase', marginTop: '0.3rem' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" style={{ padding: '4rem 4rem', background: C.surface }}>
        <SectionLabel>Education</SectionLabel>
        <h2 style={heading}>ACADEMIC <span style={{ color: C.indigo }}>RECORD</span></h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem', marginTop: '2rem' }}>
          {[
            { degree: 'MCA', school: 'Holy Cross College (Autonomous), Trichy', year: '2025–2027', grade: 'CGPA 7.08 / 10.0' },
            { degree: 'BCA', school: 'Holy Cross College (Autonomous), Trichy', year: '2022–2025', grade: 'CGPA 7.09 / 10.0' },
            { degree: 'HSC', school: "St. Patrick's Academy Matric HSS, Dindigul", year: '2022', grade: '65.0%' },
            { degree: 'SSLC', school: "St. Joseph's Girls Matric HSS, Dindigul", year: '2020', grade: '69.0%' },
          ].map(e => (
            <div key={e.degree} style={{ background: C.bg, border: `1px solid ${C.border}`, borderRadius: '10px', padding: '1.25rem', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', background: `linear-gradient(to bottom, ${C.indigo}, ${C.violet})` }} />
              <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: '1.7rem', color: C.indigo }}>{e.degree}</div>
              <div style={{ fontSize: '0.75rem', color: C.muted, marginTop: '0.25rem', lineHeight: 1.4 }}>{e.school}</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.75rem' }}>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.6rem', color: C.dim }}>{e.year}</span>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.6rem', color: C.indigo, fontWeight: 600 }}>{e.grade}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" style={{ padding: '4rem 4rem', background: C.bg }}>
        <SectionLabel>Experience</SectionLabel>
        <h2 style={heading}>INTERNSHIP <span style={{ color: C.violet }}>HISTORY</span></h2>
        <div style={{ marginTop: '2rem', position: 'relative' }}>
          <div style={{ position: 'absolute', left: '8px', top: 0, bottom: 0, width: '2px', background: `linear-gradient(to bottom, ${C.indigo}, ${C.violet})`, opacity: 0.2 }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {INTERNSHIPS.map((i, idx) => (
              <div key={idx} style={{ paddingLeft: '2.25rem', position: 'relative' }}>
                <div style={{ position: 'absolute', left: 0, top: '5px', width: '16px', height: '16px', borderRadius: '50%', background: C.surface, border: `2px solid ${C.indigo}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: C.indigo }} />
                </div>
                <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: '8px', padding: '1rem 1.25rem', boxShadow: '0 2px 6px rgba(79,70,229,0.04)' }}>
                  <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '1.05rem', color: C.text }}>{i.role}</div>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.6rem', color: C.indigo, letterSpacing: '0.08em', marginTop: '0.15rem' }}>{i.company}</div>
                  <p style={{ fontSize: '0.78rem', color: C.muted, marginTop: '0.5rem', lineHeight: 1.55 }}>{i.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" style={{ padding: '4rem 4rem', background: C.surface }}>
        <SectionLabel>Skills</SectionLabel>
        <h2 style={heading}>TECHNICAL <span style={{ color: C.indigo }}>SKILL SET</span></h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '1rem', marginTop: '2rem' }}>
          {Object.entries(SKILLS).map(([cat, items]) => (
            <div key={cat} style={{ background: C.bg, border: `1px solid ${C.border}`, borderRadius: '10px', padding: '1.25rem' }}>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.58rem', color: C.violet, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>{cat}</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {items.map(skill => (
                  <span key={skill} style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.62rem', background: '#ede9fe', border: `1px solid rgba(124,58,237,0.2)`, color: C.violet, padding: '0.25rem 0.55rem', borderRadius: '4px' }}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" style={{ padding: '4rem 4rem', background: C.bg }}>
        <SectionLabel>Projects</SectionLabel>
        <h2 style={heading}>FEATURED <span style={{ color: C.violet }}>PROJECTS</span></h2>

        {/* tabs */}
        <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1.75rem', marginBottom: '1.5rem' }}>
          {PROJECTS.map((p, idx) => (
            <button key={idx} onClick={() => setActiveProject(idx)} style={{
              fontFamily: "'JetBrains Mono', monospace", fontSize: '0.65rem', letterSpacing: '0.06em',
              padding: '0.45rem 1rem', borderRadius: '6px', cursor: 'pointer', border: 'none',
              background: activeProject === idx ? C.indigo : C.surface,
              color: activeProject === idx ? '#fff' : C.muted,
              border: activeProject === idx ? 'none' : `1px solid ${C.border}`,
              transition: 'all 0.2s',
            } as React.CSSProperties}>{idx === 0 ? 'QR Parking' : 'Citizen Connect'}</button>
          ))}
        </div>

        {PROJECTS.map((p, idx) => (
          <div key={idx} style={{ display: activeProject === idx ? 'grid' : 'none', gridTemplateColumns: '1fr 1fr', gap: '0', borderRadius: '12px', overflow: 'hidden', border: `1px solid ${C.border}`, boxShadow: '0 6px 30px rgba(79,70,229,0.09)' }}>
            <div style={{ position: 'relative', minHeight: '380px', background: C.surface2 }}>
              <img src={p.image} alt={p.imageAlt} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(135deg, rgba(79,70,229,0.18) 0%, rgba(124,58,237,0.12) 100%)` }} />
              <div style={{ position: 'absolute', top: '1rem', left: '1rem', fontFamily: "'JetBrains Mono', monospace", fontSize: '0.58rem', background: p.color, color: '#fff', padding: '0.25rem 0.65rem', borderRadius: '3px', fontWeight: 600, letterSpacing: '0.08em' }}>{p.badge}</div>
            </div>
            <div style={{ background: C.surface, padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.58rem', color: p.color, letterSpacing: '0.1em', marginBottom: '0.6rem' }}>{p.period}</div>
              <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: '1.5rem', color: C.text, lineHeight: 1.1, margin: '0 0 1rem' }}>{p.title}</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                {p.points.map(pt => (
                  <div key={pt.label} style={{ borderLeft: `3px solid ${pt.color}`, paddingLeft: '0.85rem' }}>
                    <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.56rem', color: pt.color, letterSpacing: '0.1em', marginBottom: '0.3rem' }}>{pt.label}</div>
                    <p style={{ fontSize: '0.78rem', color: C.muted, lineHeight: 1.6, margin: 0 }}>{pt.text}</p>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '1.25rem' }}>
                {p.tags.map(t => (
                  <span key={t} style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.58rem', background: '#ede9fe', border: `1px solid rgba(124,58,237,0.22)`, color: C.violet, padding: '0.2rem 0.5rem', borderRadius: '3px' }}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* CERTIFICATES */}
      <section id="certificates" style={{ padding: '4rem 4rem', background: C.surface }}>
        <SectionLabel>Certificates</SectionLabel>
        <h2 style={heading}>CERTIFICATIONS & <span style={{ color: C.indigo }}>CONFERENCES</span></h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '0.75rem', marginTop: '2rem' }}>
          {CERTS.map((c, i) => (
            <div key={i} style={{ background: C.bg, border: `1px solid ${C.border}`, borderRadius: '7px', padding: '0.85rem 1.1rem', display: 'flex', alignItems: 'flex-start', gap: '0.65rem' }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: C.indigo, flexShrink: 0, marginTop: '4px' }} />
              <span style={{ fontSize: '0.75rem', color: C.muted, lineHeight: 1.5 }}>{c}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding: '4rem 4rem', background: 'linear-gradient(135deg, #ede9fe 0%, #e0e7ff 100%)', textAlign: 'center' }}>
        <SectionLabel>Contact</SectionLabel>
        <h2 style={{ ...heading, textAlign: 'center' }}>LET'S <span style={{ color: C.indigo }}>CONNECT</span></h2>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '2rem', flexWrap: 'wrap' }}>
          {[
            { label: 'Email', value: 'janethadass05@gmail.com', href: 'mailto:janethadass05@gmail.com' },
            { label: 'Phone', value: '+91 93426 40080', href: 'tel:9342640080' },
            { label: 'GitHub', value: 'Janethadass', href: 'https://github.com/Janethadass' },
            { label: 'LinkedIn', value: 'janetha-a-237431403', href: 'https://www.linkedin.com/in/janetha-a-237431403' },
          ].map(c => (
            <a key={c.label} href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"
              style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: '10px', padding: '1.25rem 1.75rem', textDecoration: 'none', minWidth: '180px', transition: 'box-shadow 0.2s, border-color 0.2s', boxShadow: '0 2px 8px rgba(79,70,229,0.05)' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 24px rgba(79,70,229,0.16)'; (e.currentTarget as HTMLElement).style.borderColor = C.indigo; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 8px rgba(79,70,229,0.05)'; (e.currentTarget as HTMLElement).style.borderColor = C.border; }}
            >
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.56rem', color: C.dim, letterSpacing: '0.1em', marginBottom: '0.35rem' }}>{c.label}</div>
              <div style={{ fontSize: '0.8rem', color: C.text, fontWeight: 500 }}>{c.value}</div>
            </a>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: `1px solid ${C.border}`, padding: '1.25rem 4rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: C.surface }}>
        <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: '1rem', color: C.indigo }}>JANETHA A.</span>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.58rem', color: C.dim }}>© 2025 · MCA · Holy Cross College, Trichy</span>
      </footer>
    </div>
  )
}

function SectionLabel({ children }: { children: string }) {
  return (
    <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.58rem', color: '#94a3b8', letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
      // {children}
    </div>
  )
}

const heading: React.CSSProperties = {
  fontFamily: "'Barlow Condensed', sans-serif",
  fontWeight: 900,
  fontSize: 'clamp(1.9rem, 4vw, 3rem)',
  lineHeight: 1,
  letterSpacing: '-0.01em',
  color: '#1a1f36',
  margin: 0,
}

function btn(bg: string, color: string, border?: string): React.CSSProperties {
  return {
    display: 'inline-block', padding: '0.5rem 1.1rem',
    background: bg, color, border: border ?? 'none',
    borderRadius: '6px', textDecoration: 'none',
    fontFamily: "'JetBrains Mono', monospace", fontSize: '0.65rem',
    letterSpacing: '0.07em', fontWeight: 600,
    transition: 'opacity 0.2s', cursor: 'pointer',
  }
}
