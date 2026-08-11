import { useState } from 'react'
import { ArrowRight, FileText, BookOpen } from 'lucide-react'
import { Nav, Footer, LogoMark, FadeSection } from '../components/shared'
import DemoModal from '../components/DemoModel.tsx' 

// ─── Data ─────────────────────────────────────────────────────────────────────

const CATEGORIES = ['All', 'SAT Insights', 'Student Performance', 'Institutional Strategy', 'Educator Insights', 'Noesis'] as const
type Category = typeof CATEGORIES[number]

const resources = [
  {
    category: 'SAT Insights' as Category,
    title: 'Why SAT Scores Alone Don\'t Tell the Whole Story',
    desc: 'The difference between measuring performance and understanding it.',
    read: '6 min read',
  },
  {
    category: 'Student Performance' as Category,
    title: 'What Repeated Mistakes Reveal About a Student',
    desc: 'How recurring errors can reveal patterns that a single test score cannot.',
    read: '5 min read',
  },
  {
    category: 'Institutional Strategy' as Category,
    title: 'From Student Tracking to SAT Program Intelligence',
    desc: 'What institutions need to see beyond individual scores.',
    read: '7 min read',
  },
  {
    category: 'Educator Insights' as Category,
    title: 'When a Student Is Stuck: What Should Happen Next?',
    desc: 'Moving from identifying a weakness to choosing the right intervention.',
    read: '5 min read',
  },
  {
    category: 'SAT Insights' as Category,
    title: 'Why Some Students Plateau at Higher Scores',
    desc: 'Understanding what changes when students move from improvement to mastery.',
    read: '6 min read',
  },
  {
    category: 'Noesis' as Category,
    title: 'What Is Learning DNA?',
    desc: 'A deeper way to understand how student performance patterns come together.',
    read: '4 min read',
  },
]

const guides = [
  { title: 'Building a Data-Driven SAT Program', audience: 'School & Institute Leaders' },
  { title: 'Understanding Student Performance Beyond Scores', audience: 'Academic Teams' },
  { title: 'Creating Better Intervention Loops', audience: 'SAT Educators' },
]

const questions = [
  { q: 'Why?', a: 'Understand the underlying performance gap.' },
  { q: 'What pattern?', a: 'Recognize recurring behavior and mistakes.' },
  { q: 'What next?', a: 'Turn insight into targeted action.' },
  { q: 'Did it work?', a: 'Measure improvement over time.' },
]

// ─── Editorial abstract visual ────────────────────────────────────────────────

function EditorialViz() {
  return (
    <svg width="100%" viewBox="0 0 440 300" fill="none" preserveAspectRatio="xMidYMid meet"
      style={{ display: 'block' }}>
      {/* Background grid */}
      {[0, 1, 2, 3, 4].map(i => (
        <line key={`h${i}`} x1="40" y1={60 + i * 48} x2="400" y2={60 + i * 48}
          stroke="#E8E7EC" strokeWidth="0.8" strokeDasharray="4 6" />
      ))}
      {[0, 1, 2, 3, 4, 5].map(i => (
        <line key={`v${i}`} x1={40 + i * 72} y1="44" x2={40 + i * 72} y2="252"
          stroke="#E8E7EC" strokeWidth="0.8" strokeDasharray="4 6" />
      ))}

      {/* Score cluster — raw data scatter */}
      {[
        [80, 228], [110, 220], [130, 215], [148, 224], [172, 206], [195, 196],
        [218, 188], [240, 180], [260, 170], [285, 162], [305, 155], [328, 145],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3" fill="#E8E7EC" />
      ))}

      {/* Purple trend line */}
      <polyline
        points="80,228 110,220 130,215 148,224 172,206 195,196 218,188 240,180 260,170 285,162 305,155 328,145"
        stroke="#5B2BDB" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round"
      />

      {/* Data fill area */}
      <path
        d="M80,228 L110,220 L130,215 L148,224 L172,206 L195,196 L218,188 L240,180 L260,170 L285,162 L305,155 L328,145 L328,252 L80,252Z"
        fill="rgba(109,74,255,0.05)"
      />

      {/* Labeled data points */}
      {[
        { x: 80, y: 228, score: '1180' },
        { x: 218, y: 188, score: '1240' },
        { x: 328, y: 145, score: '1280' },
      ].map(p => (
        <g key={p.score}>
          <circle cx={p.x} cy={p.y} r="5" fill="#5B2BDB" />
          <rect x={p.x - 20} y={p.y - 22} width="40" height="16" rx="4" fill="#111318" />
          <text x={p.x} y={p.y - 11} textAnchor="middle" fontSize="8.5" fill="#fff" fontFamily="Inter,sans-serif" fontWeight="600">{p.score}</text>
        </g>
      ))}

      {/* Diagnostic lines dropping from last point */}
      <line x1="328" y1="145" x2="328" y2="252" stroke="#DDD6FE" strokeWidth="1" strokeDasharray="3 4" />
      <line x1="40" y1="145" x2="328" y2="145" stroke="#DDD6FE" strokeWidth="1" strokeDasharray="3 4" />

      {/* Subdomain fragment — top right */}
      <g>
        <rect x="338" y="50" width="88" height="100" rx="9" fill="#F3F0FF" stroke="#DDD6FE" strokeWidth="1" />
        <text x="382" y="67" textAnchor="middle" fontSize="7.5" fill="#9299A3" fontFamily="Inter,sans-serif" fontWeight="700" letterSpacing="0.08em">SUBDOMAINS</text>
        {[
          { label: 'Algebra', w: 0.91, y: 80 },
          { label: 'Problem Solving', w: 0.52, y: 100, purple: true },
          { label: 'Geometry', w: 0.87, y: 120 },
        ].map(s => (
          <g key={s.label}>
            <text x="346" y={s.y - 1} fontSize="7" fill={s.purple ? '#5B2BDB' : '#68707C'} fontFamily="Inter,sans-serif">{s.label}</text>
            <rect x="346" y={s.y + 2} width="64" height="3.5" rx="1.5" fill="#E8E7EC" />
            <rect x="346" y={s.y + 2} width={64 * s.w} height="3.5" rx="1.5" fill={s.purple ? '#5B2BDB' : '#C8CBD0'} />
          </g>
        ))}
        {/* Badge */}
        <rect x="346" y="132" width="66" height="12" rx="4" fill="#111318" />
        <text x="379" y="141" textAnchor="middle" fontSize="7" fill="#5B2BDB" fontFamily="Inter,sans-serif" fontWeight="600">Needs Attention</text>
      </g>

      {/* Bottom axis labels */}
      {['Diagnostic', 'Mock 2', 'Current'].map((l, i) => (
        <text key={l} x={[80, 218, 328][i]} y="268" textAnchor="middle" fontSize="8" fill="#9299A3" fontFamily="Inter,sans-serif">{l}</text>
      ))}
      <text x="40" y="268" fontSize="8" fill="#9299A3" fontFamily="Inter,sans-serif">SAT Score</text>
    </svg>
  )
}

// ─── Resource card ────────────────────────────────────────────────────────────

function ResourceCard({ category, title, desc, read }: { category: string; title: string; desc: string; read: string }) {
  const [hov, setHov] = useState(false)
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        padding: '28px 26px', border: `1px solid ${hov ? '#DDD6FE' : '#E8E7EC'}`,
        borderRadius: '18px', background: '#fff',
        transform: hov ? 'translateY(-3px)' : 'none',
        boxShadow: hov ? '0 10px 40px rgba(109,74,255,0.07)' : '0 1px 4px rgba(17,19,24,0.02)',
        transition: 'all .2s cubic-bezier(0.22,1,0.36,1)', cursor: 'pointer',
        display: 'flex', flexDirection: 'column', gap: '12px',
      }}
    >
      <p style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.1em', color: '#5B2BDB', textTransform: 'uppercase' }}>{category}</p>
      <h3 style={{ fontSize: '16.5px', fontWeight: 600, letterSpacing: '-0.02em', lineHeight: 1.28, color: hov ? '#000' : '#111318', transition: 'color .15s' }}>{title}</h3>
      <p style={{ fontSize: '13.5px', lineHeight: 1.65, color: '#68707C', flex: 1 }}>{desc}</p>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '4px' }}>
        <a href="#" style={{ display: 'flex', alignItems: 'center', gap: hov ? '9px' : '5px', fontSize: '13px', fontWeight: 500, color: '#5B2BDB', textDecoration: 'none', transition: 'gap .15s' }}>
          Read Insight <ArrowRight size={12} />
        </a>
        <span style={{ fontSize: '11px', color: '#C8CBD0' }}>{read}</span>
      </div>
    </div>
  )
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section style={{ paddingTop: '148px', paddingBottom: '80px', textAlign: 'center' }}>
      <div style={{ maxWidth: '1160px', margin: '0 auto', padding: '0 28px' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '5px 13px', border: '1px solid #DDD6FE', borderRadius: '100px', background: '#F3F0FF', marginBottom: '32px' }}>
          <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#5B2BDB', flexShrink: 0 }} />
          <span style={{ fontSize: '10.5px', fontWeight: 600, letterSpacing: '0.08em', color: '#5B2BDB', textTransform: 'uppercase' }}>Noesis Resources</span>
        </div>
        <h1 style={{ fontSize: 'clamp(44px,5.5vw,66px)', fontWeight: 700, letterSpacing: '-0.035em', lineHeight: 1.02, color: '#111318', maxWidth: '680px', margin: '0 auto 20px' }}>
          Ideas for building<br /><span style={{ color: '#5B2BDB' }}>better SAT programs.</span>
        </h1>
        <p style={{ fontSize: '17px', lineHeight: 1.68, color: '#68707C', maxWidth: '480px', margin: '0 auto' }}>
          Insights, frameworks and practical thinking for educators and institutions working to improve student outcomes.
        </p>
      </div>
    </section>
  )
}

// ─── Featured resource ────────────────────────────────────────────────────────

function FeaturedResource() {
  const [hov, setHov] = useState(false)
  return (
    <section style={{ padding: '0 28px 80px' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <FadeSection>
          <div style={{ border: '1px solid #E8E7EC', borderRadius: '22px', overflow: 'hidden', display: 'grid', gridTemplateColumns: '1fr 1fr' }} className="two-col-grid">
            {/* Left */}
            <div style={{ padding: 'clamp(40px,5vw,64px)', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '20px' }}>
              <div>
                <p style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.12em', color: '#5B2BDB', textTransform: 'uppercase', marginBottom: '18px' }}>SAT Insights — Featured</p>
                <h2 style={{ fontSize: 'clamp(28px,3.5vw,42px)', fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.06, color: '#111318', marginBottom: '16px' }}>
                  A score is not<br />a diagnosis.
                </h2>
                <p style={{ fontSize: '15.5px', lineHeight: 1.68, color: '#68707C', maxWidth: '360px' }}>
                  Why understanding the patterns behind student performance matters more than simply tracking scores.
                </p>
              </div>
              <a
                href="#"
                onMouseEnter={() => setHov(true)}
                onMouseLeave={() => setHov(false)}
                style={{ display: 'inline-flex', alignItems: 'center', gap: hov ? '10px' : '6px', fontSize: '14px', fontWeight: 500, color: '#5B2BDB', textDecoration: 'none', transition: 'gap .15s' }}
              >Read the Insight <ArrowRight size={13} /></a>
            </div>

            {/* Right: editorial viz */}
            <div style={{ background: '#FAF9FC', borderLeft: '1px solid #E8E7EC', padding: '32px 28px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <EditorialViz />
            </div>
          </div>
        </FadeSection>
      </div>
    </section>
  )
}

// ─── Category filter + grid ───────────────────────────────────────────────────

function ResourceLibrary() {
  const [active, setActive] = useState<Category>('All')

  const filtered = active === 'All' ? resources : resources.filter(r => r.category === active)

  return (
    <section style={{ padding: '0 28px 100px', background: '#fff' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        {/* Category bar */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '40px', paddingBottom: '28px', borderBottom: '1px solid #E8E7EC' }}>
          {CATEGORIES.map(c => (
            <button key={c} onClick={() => setActive(c)}
              style={{
                padding: '7px 16px', border: `1px solid ${active === c ? '#5B2BDB' : '#E8E7EC'}`,
                borderRadius: '100px', background: active === c ? '#5B2BDB' : '#fff',
                color: active === c ? '#fff' : '#68707C',
                fontSize: '12.5px', fontWeight: active === c ? 600 : 450,
                cursor: 'pointer', transition: 'all .18s',
              }}
              onMouseEnter={e => { if (active !== c) { e.currentTarget.style.borderColor = '#9299A3'; e.currentTarget.style.color = '#111318' } }}
              onMouseLeave={e => { if (active !== c) { e.currentTarget.style.borderColor = '#E8E7EC'; e.currentTarget.style.color = '#68707C' } }}
            >{c}</button>
          ))}
        </div>

        {/* Grid */}
        <div key={active} style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '16px', animation: 'fadeSlideIn .3s ease' }} className="three-col-res-grid">
          {filtered.map(r => (
            <ResourceCard key={r.title} {...r} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div style={{ padding: '80px 0', textAlign: 'center' }}>
            <p style={{ fontSize: '16px', color: '#9299A3' }}>More resources in this category coming soon.</p>
          </div>
        )}
      </div>
    </section>
  )
}

// ─── Insight feature (questions) ──────────────────────────────────────────────

function InsightFeature() {
  return (
    <section style={{ padding: '100px 28px', background: '#F3F0FF' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <FadeSection>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'flex-start' }} className="two-col-grid">
            <div>
              <p style={{ fontSize: '9.5px', fontWeight: 700, letterSpacing: '0.12em', color: '#5B2BDB', textTransform: 'uppercase', marginBottom: '20px' }}>From the Noesis Approach</p>
              <h2 style={{ fontSize: 'clamp(32px,3.8vw,48px)', fontWeight: 700, letterSpacing: '-0.032em', lineHeight: 1.05, color: '#111318' }}>
                The questions<br />behind the numbers.
              </h2>
              <p style={{ fontSize: '15.5px', lineHeight: 1.7, color: '#68707C', marginTop: '20px', maxWidth: '380px' }}>
                A student score tells you what happened. The important questions are what comes next.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
              {questions.map((row, i) => (
                <div key={row.q} style={{ display: 'flex', gap: '20px', padding: '22px 0', borderBottom: i < questions.length - 1 ? '1px solid rgba(109,74,255,0.15)' : 'none', alignItems: 'flex-start' }}>
                  <p style={{ fontSize: '18px', fontWeight: 700, color: '#5B2BDB', letterSpacing: '-0.02em', minWidth: '110px', flexShrink: 0 }}>{row.q}</p>
                  <p style={{ fontSize: '14.5px', lineHeight: 1.6, color: '#68707C', paddingTop: '3px' }}>{row.a}</p>
                </div>
              ))}
            </div>
          </div>
        </FadeSection>
      </div>
    </section>
  )
}

// ─── Guides ───────────────────────────────────────────────────────────────────

function GuidesSection() {
  return (
    <section style={{ padding: '100px 28px', background: '#fff' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <FadeSection>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '44px', flexWrap: 'wrap', gap: '20px' }}>
            <div>
              <p style={{ fontSize: '9.5px', fontWeight: 700, letterSpacing: '0.12em', color: '#5B2BDB', textTransform: 'uppercase', marginBottom: '10px' }}>Practical Guides</p>
              <h2 style={{ fontSize: 'clamp(28px,3.5vw,44px)', fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.06, color: '#111318' }}>
                Useful thinking for<br />SAT program leaders.
              </h2>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {guides.map((g, i) => {
              const [hov, setHov] = useState(false)
              return (
                <div key={g.title}
                  onMouseEnter={() => setHov(true)}
                  onMouseLeave={() => setHov(false)}
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '24px',
                    padding: '24px 28px', border: `1px solid ${hov ? '#DDD6FE' : '#E8E7EC'}`,
                    borderRadius: '16px', background: '#fff',
                    transform: hov ? 'translateY(-2px)' : 'none',
                    boxShadow: hov ? '0 6px 28px rgba(109,74,255,0.06)' : 'none',
                    transition: 'all .2s cubic-bezier(0.22,1,0.36,1)', cursor: 'pointer',
                    flexWrap: 'wrap',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '11px', background: hov ? 'rgba(109,74,255,0.1)' : '#F7F7F9', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'background .2s' }}>
                      <BookOpen size={16} color={hov ? '#5B2BDB' : '#9299A3'} strokeWidth={1.5} />
                    </div>
                    <div>
                      <p style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.09em', color: '#9299A3', textTransform: 'uppercase', marginBottom: '4px' }}>Guide {String(i + 1).padStart(2, '0')}</p>
                      <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#111318', letterSpacing: '-0.02em' }}>{g.title}</h3>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '24px', flexWrap: 'wrap' }}>
                    <div style={{ padding: '5px 14px', border: '1px solid #E8E7EC', borderRadius: '100px', background: '#FAFAFA' }}>
                      <span style={{ fontSize: '11.5px', color: '#68707C' }}>For: {g.audience}</span>
                    </div>
                    <a href="#" style={{ display: 'flex', alignItems: 'center', gap: hov ? '8px' : '5px', fontSize: '13.5px', fontWeight: 500, color: '#5B2BDB', textDecoration: 'none', transition: 'gap .15s', whiteSpace: 'nowrap' }}>
                      Guide <ArrowRight size={12} />
                    </a>
                  </div>
                </div>
              )
            })}
          </div>
        </FadeSection>
      </div>
    </section>
  )
}

// ─── Newsletter ───────────────────────────────────────────────────────────────

function Newsletter() {
  const [email, setEmail] = useState('')
  const [focus, setFocus] = useState(false)
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email.trim()) setSent(true)
  }

  return (
    <section style={{ padding: '0 28px 0' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ background: '#111318', borderRadius: '22px', padding: 'clamp(52px,6vw,72px) clamp(36px,6vw,72px)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }} className="two-col-grid">
          <div>
            <h2 style={{ fontSize: 'clamp(28px,3.5vw,42px)', fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.06, color: '#fff', marginBottom: '14px' }}>
              Better data.<br />Better decisions.
            </h2>
            <p style={{ fontSize: '15px', lineHeight: 1.68, color: 'rgba(255,255,255,0.45)' }}>
              Get occasional Noesis insights on student performance, SAT strategy and institutional improvement.
            </p>
          </div>

          <div>
            {sent ? (
              <div style={{ padding: '20px 24px', border: '1px solid rgba(109,74,255,0.3)', borderRadius: '14px', background: 'rgba(109,74,255,0.08)', textAlign: 'center' }}>
                <p style={{ fontSize: '15px', fontWeight: 600, color: '#fff', marginBottom: '4px' }}>You\'re in.</p>
                <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)' }}>We\'ll send occasional insights — nothing more.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <input
                  type="email"
                  placeholder="Work email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  onFocus={() => setFocus(true)}
                  onBlur={() => setFocus(false)}
                  style={{
                    flex: 1, minWidth: '200px', padding: '12px 18px',
                    border: `1px solid ${focus ? '#5B2BDB' : 'rgba(255,255,255,0.12)'}`,
                    borderRadius: '100px', background: 'rgba(255,255,255,0.06)',
                    color: '#fff', fontSize: '14px', outline: 'none',
                    transition: 'border-color .18s',
                    fontFamily: 'Inter, sans-serif',
                  }}
                />
                <button type="submit"
                  style={{ display: 'flex', alignItems: 'center', gap: '7px', padding: '12px 22px', background: '#5B2BDB', color: '#fff', border: 'none', borderRadius: '100px', fontSize: '14px', fontWeight: 500, cursor: 'pointer', whiteSpace: 'nowrap', transition: 'background .18s' }}
                  onMouseEnter={e => (e.currentTarget.style.background = '#5636D9')}
                  onMouseLeave={e => (e.currentTarget.style.background = '#5B2BDB')}
                >Get Insights <ArrowRight size={13} /></button>
              </form>
            )}
            <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.2)', marginTop: '14px' }}>No spam. Unsubscribe any time.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Final CTA ────────────────────────────────────────────────────────────────

function FinalCTA() {
  const [hov, setHov] = useState(false)
  const [demoOpen, setDemoOpen] = useState(false)
  return (
    <>
    <section style={{ padding: '100px 28px', textAlign: 'center' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <FadeSection>
          <div style={{ width: '44px', height: '44px', borderRadius: '50%', border: '1px solid #E8E7EC', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 28px' }}>
            <LogoMark size={20} />
          </div>
          <p style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.12em', color: '#5B2BDB', textTransform: 'uppercase', marginBottom: '20px' }}>Ready to see Noesis?</p>
          <h2 style={{ fontSize: 'clamp(34px,4vw,52px)', fontWeight: 700, letterSpacing: '-0.033em', lineHeight: 1.04, color: '#111318', marginBottom: '18px' }}>
            Move from scores<br />to understanding.
          </h2>
          <p style={{ fontSize: '16px', lineHeight: 1.68, color: '#68707C', marginBottom: '36px' }}>
            See how Noesis Bridge can help your institution understand every student and improve SAT outcomes systematically.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '14px' }}>
            <button
              onClick={() => setDemoOpen(true)}
              onMouseEnter={() => setHov(true)}
              onMouseLeave={() => setHov(false)}
              style={{ display: 'inline-flex', alignItems: 'center', gap: hov ? '11px' : '7px', padding: '13px 30px', background: '#5B2BDB', color: '#fff', border: 'none', borderRadius: '100px', fontSize: '14.5px', fontWeight: 500, cursor: 'pointer', transition: 'background .18s, gap .15s' } as React.CSSProperties}
            >Book a Demo <ArrowRight size={14} /></button>
            <button onClick={() => setDemoOpen(true)} style={{ fontSize: '13px', color: '#9299A3', textDecoration: 'none', transition: 'color .15s' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#111318')}
              onMouseLeave={e => (e.currentTarget.style.color = '#9299A3')}
            >Explore the Platform →</button>
          </div>
        </FadeSection>
      </div>
    </section>
    <DemoModal isOpen={demoOpen} onClose={() => setDemoOpen(false)} />
    </>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Resources() {
  return (
    <div style={{ background: '#fff', minHeight: '100vh' }}>
      <Nav activePage="Resources" />
      <main>
        <Hero />
        <FeaturedResource />
        <ResourceLibrary />
        <InsightFeature />
        <GuidesSection />
        <Newsletter />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}
