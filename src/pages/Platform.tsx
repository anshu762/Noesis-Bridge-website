import { useState, useEffect, useRef } from 'react'
import { ArrowRight, Target, Brain, BarChart2, TrendingUp, Upload, CheckCircle2, GitBranch, ChevronRight } from 'lucide-react'
import { Nav, Footer, LogoMark, Sparkline, RadialGauge, FadeSection } from '../components/shared'
import DemoModal from '../components/DemoModel.tsx' 

// ─── Helpers ──────────────────────────────────────────────────────────────────

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.12em', color: '#5B2BDB', textTransform: 'uppercase', marginBottom: '14px' }}>
      {children}
    </p>
  )
}

function SectionHeadline({ children, style = {} }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <h2 style={{ fontSize: 'clamp(34px,3.8vw,50px)', fontWeight: 700, letterSpacing: '-0.032em', lineHeight: 1.04, color: '#111318', ...style }}>
      {children}
    </h2>
  )
}

function SectionBody({ children }: { children: React.ReactNode }) {
  return (
    <p style={{ fontSize: '16.5px', lineHeight: 1.72, color: '#68707C', maxWidth: '480px' }}>
      {children}
    </p>
  )
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function PlatformHero() {
  const [demoOpen, setDemoOpen] = useState(false)
  return (
    <>
    <section style={{ paddingTop: '148px', paddingBottom: '80px', textAlign: 'center' }}>
      <div style={{ maxWidth: '1160px', margin: '0 auto', padding: '0 28px' }}>
        <Label>The Noesis Platform</Label>
        <h1 style={{ fontSize: 'clamp(46px,6.5vw,72px)', fontWeight: 700, letterSpacing: '-0.035em', lineHeight: 1.01, color: '#111318', maxWidth: '740px', margin: '0 auto 22px' }}>
          Understand every student<br />
          <span style={{ color: '#5B2BDB' }}>beyond the score.</span>
        </h1>
        <p style={{ fontSize: '17.5px', lineHeight: 1.68, color: '#68707C', maxWidth: '560px', margin: '0 auto 40px' }}>
          Noesis turns SAT performance data into a clear understanding of where a student is struggling, how they are learning, and what should happen next.
        </p>
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            onClick={() => setDemoOpen(true)}
            style={{ display: 'flex', alignItems: 'center', gap: '7px', padding: '12px 26px', background: '#5B2BDB', color: '#fff', border: 'none', borderRadius: '100px', fontSize: '14.5px', fontWeight: 500, cursor: 'pointer', transition: 'background .18s, gap .15s' }}
            onMouseEnter={e => { e.currentTarget.style.background = '#5636D9'; e.currentTarget.style.gap = '11px' }}
            onMouseLeave={e => { e.currentTarget.style.background = '#5B2BDB'; e.currentTarget.style.gap = '7px' }}
          >Explore the Intelligence <ArrowRight size={14} /></button>
          <button
            onClick={() => setDemoOpen(true)}
            style={{ padding: '12px 26px', background: '#fff', color: '#111318', border: '1px solid #E8E7EC', borderRadius: '100px', fontSize: '14.5px', fontWeight: 500, cursor: 'pointer', transition: 'border-color .15s' }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = '#9299A3')}
            onMouseLeave={e => (e.currentTarget.style.borderColor = '#E8E7EC')}
          >Book a Demo</button>
        </div>
      </div>
    </section>
    <DemoModal isOpen={demoOpen} onClose={() => setDemoOpen(false)} />
    </>
  )
}

// ─── Hero product visual ──────────────────────────────────────────────────────

function HeroProductVisual() {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold: 0.05 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section style={{ padding: '0 28px 88px' }}>
      <div ref={ref} style={{ maxWidth: '1100px', margin: '0 auto', opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(36px)', transition: 'opacity .8s ease, transform .8s cubic-bezier(0.22,1,0.36,1)' }}>
        <div style={{ border: '1px solid #DDDCE8', borderRadius: '22px', overflow: 'hidden', boxShadow: '0 4px 48px rgba(17,19,24,0.08)' }}>
          {/* Browser bar */}
          <div style={{ padding: '12px 20px', background: '#F7F7F9', borderBottom: '1px solid #E8E7EC', display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ display: 'flex', gap: '6px' }}>
              {['#FF5F57','#FEBC2E','#28C840'].map(c => <span key={c} style={{ width: '10px', height: '10px', borderRadius: '50%', background: c, opacity: .85 }} />)}
            </div>
            <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
              <div style={{ padding: '4px 16px', background: '#EEEEF2', borderRadius: '7px', fontSize: '10.5px', color: '#9299A3', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#5B2BDB', opacity: .7 }} />
                app.noesisbridge.com / intelligence / aarav-mehta
              </div>
            </div>
          </div>

          {/* Content */}
          <div style={{ background: '#fff', padding: '28px 32px' }}>
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '24px', flexWrap: 'wrap', gap: '12px' }}>
              <div>
                <p style={{ fontSize: '9.5px', fontWeight: 700, letterSpacing: '0.1em', color: '#9299A3', textTransform: 'uppercase', marginBottom: '4px' }}>Student Intelligence</p>
                <h3 style={{ fontSize: '20px', fontWeight: 700, color: '#111318', letterSpacing: '-0.025em', marginBottom: '2px' }}>Aarav Mehta</h3>
                <p style={{ fontSize: '12px', color: '#9299A3' }}>SAT Score: <span style={{ color: '#111318', fontWeight: 600 }}>1280</span> <span style={{ color: '#5B2BDB', fontWeight: 600 }}>+80 pts</span></p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '5px 11px', border: '1px solid #DDD6FE', borderRadius: '100px', background: '#F3F0FF' }}>
                <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#5B2BDB', boxShadow: '0 0 0 2px rgba(109,74,255,.2)' }} />
                <span style={{ fontSize: '10px', fontWeight: 600, color: '#5B2BDB' }}>Live analysis</span>
              </div>
            </div>

            {/* Score overview */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: '8px', marginBottom: '24px' }} className="score-grid">
              {[
                { label: 'Overall', val: '1280', sub: null },
                { label: 'Math', val: '640', sub: null },
                { label: 'Reading & Writing', val: '640', sub: null },
                { label: 'Mastery', val: '72%', sub: null, purple: true },
                { label: 'Confidence', val: 'Improving', sub: null, purple: true },
              ].map(c => (
                <div key={c.label} style={{ padding: '14px 16px', border: `1px solid ${c.purple ? '#DDD6FE' : '#E8E7EC'}`, borderRadius: '12px', background: c.purple ? '#F3F0FF' : '#FAFAFA' }}>
                  <p style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.08em', color: '#9299A3', textTransform: 'uppercase', marginBottom: '5px' }}>{c.label}</p>
                  <p style={{ fontSize: '20px', fontWeight: 700, letterSpacing: '-0.04em', color: c.purple ? '#5B2BDB' : '#111318' }}>{c.val}</p>
                </div>
              ))}
            </div>

            {/* Insight cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '8px' }} className="insight-grid">
              {[
                { label: 'Primary Gap', val: 'Problem Solving', Icon: Brain, highlight: true },
                { label: 'Behavior', val: 'Errors under time pressure', Icon: GitBranch },
                { label: 'Mistake Pattern', val: 'Inference questions', Icon: BarChart2 },
                { label: 'Next Action', val: 'Targeted Practice', Icon: Target, highlight: true },
              ].map(c => (
                <div key={c.label} style={{ padding: '14px 16px', border: `1px solid ${c.highlight ? '#DDD6FE' : '#E8E7EC'}`, borderRadius: '12px', background: c.highlight ? '#F3F0FF' : '#fff' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
                    <c.Icon size={11} color={c.highlight ? '#5B2BDB' : '#9299A3'} strokeWidth={1.5} />
                    <p style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.08em', color: '#9299A3', textTransform: 'uppercase' }}>{c.label}</p>
                  </div>
                  <p style={{ fontSize: '13px', fontWeight: 600, color: c.highlight ? '#111318' : '#111318', letterSpacing: '-0.01em' }}>{c.val}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Section 01: 31 Subdomain Analysis ───────────────────────────────────────

const subdomains = [
  { name: 'Algebra', mastery: 91, trend: '↑', accuracy: 88, attempts: 42 },
  { name: 'Advanced Math', mastery: 74, trend: '→', accuracy: 71, attempts: 38 },
  { name: 'Problem Solving', mastery: 52, trend: '↓', accuracy: 61, attempts: 38, weak: true },
  { name: 'Geometry', mastery: 87, trend: '↑', accuracy: 84, attempts: 31 },
  { name: 'Data Analysis', mastery: 68, trend: '→', accuracy: 65, attempts: 29 },
  { name: 'Statistics', mastery: 79, trend: '↑', accuracy: 76, attempts: 25 },
  { name: 'Info & Ideas', mastery: 83, trend: '↑', accuracy: 80, attempts: 44 },
  { name: 'Craft & Structure', mastery: 71, trend: '→', accuracy: 68, attempts: 36 },
  { name: 'Expr. of Ideas', mastery: 76, trend: '↑', accuracy: 73, attempts: 33 },
  { name: 'Standard English', mastery: 88, trend: '↑', accuracy: 85, attempts: 28 },
  { name: 'Inference', mastery: 49, trend: '↓', accuracy: 54, attempts: 41, weak: true },
  { name: 'Command of Evidence', mastery: 65, trend: '→', accuracy: 62, attempts: 35 },
]

function SubdomainSection() {
  const [selected, setSelected] = useState(2)
  const [hovered, setHovered] = useState(-1)
  const s = subdomains[selected]

  return (
    <section style={{ padding: '120px 28px', background: '#FAF9FC' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <FadeSection>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'flex-start', marginBottom: '64px' }} className="two-col-grid">
            <div>
              <p style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.12em', color: '#9299A3', textTransform: 'uppercase', marginBottom: '8px' }}>01 / 05</p>
              <Label>31 Subdomain Analysis</Label>
              <SectionHeadline style={{ marginBottom: '20px' }}>
                See where the score<br />is actually being lost.
              </SectionHeadline>
              <SectionBody>
                Move beyond section-level scores. Noesis breaks SAT performance into 31 subdomains so educators can identify the specific areas affecting student performance.
              </SectionBody>
            </div>
            <div />
          </div>
        </FadeSection>

        {/* Interactive dashboard */}
        <FadeSection delay={100}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '16px', background: '#fff', border: '1px solid #E8E7EC', borderRadius: '20px', overflow: 'hidden' }} className="subdomain-grid">

            {/* Left: subdomain list */}
            <div style={{ padding: '24px' }}>
              <p style={{ fontSize: '9.5px', fontWeight: 700, letterSpacing: '0.1em', color: '#9299A3', textTransform: 'uppercase', marginBottom: '18px' }}>
                Subdomain Performance — Aarav Mehta
              </p>

              {/* Column headers */}
              <div style={{ display: 'grid', gridTemplateColumns: '180px 1fr 56px 40px', gap: '8px', padding: '0 12px', marginBottom: '8px' }}>
                {['Subdomain', 'Mastery', '', 'Trend'].map(h => (
                  <p key={h} style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '0.08em', color: '#C8CBD0', textTransform: 'uppercase' }}>{h}</p>
                ))}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                {subdomains.map((d, i) => {
                  const isSelected = selected === i
                  const isHov = hovered === i
                  return (
                    <div
                      key={d.name}
                      onClick={() => setSelected(i)}
                      onMouseEnter={() => setHovered(i)}
                      onMouseLeave={() => setHovered(-1)}
                      style={{
                        display: 'grid', gridTemplateColumns: '180px 1fr 56px 40px', gap: '8px',
                        alignItems: 'center', padding: '10px 12px', borderRadius: '10px',
                        background: isSelected ? '#F3F0FF' : isHov ? '#FAFAFA' : d.weak ? 'rgba(109,74,255,0.03)' : 'transparent',
                        border: `1px solid ${isSelected ? '#DDD6FE' : 'transparent'}`,
                        cursor: 'pointer', transition: 'all .15s ease',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        {d.weak && (
                          <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#5B2BDB', flexShrink: 0 }} />
                        )}
                        {!d.weak && <span style={{ width: '5px', flexShrink: 0 }} />}
                        <span style={{ fontSize: '13px', fontWeight: isSelected ? 600 : 450, color: '#111318' }}>{d.name}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div style={{ flex: 1, height: '4px', background: '#F0F0F3', borderRadius: '2px', overflow: 'hidden' }}>
                          <div style={{ height: '100%', width: `${d.mastery}%`, background: d.mastery < 60 ? '#5B2BDB' : '#E0DFE8', borderRadius: '2px', transition: 'width .6s ease' }} />
                        </div>
                      </div>
                      <span style={{ fontSize: '12px', fontWeight: 700, color: d.mastery < 60 ? '#5B2BDB' : '#111318', textAlign: 'right' }}>{d.mastery}%</span>
                      <span style={{ fontSize: '13px', color: d.trend === '↑' ? '#22C55E' : d.trend === '↓' ? '#5B2BDB' : '#9299A3', textAlign: 'center' }}>{d.trend}</span>
                    </div>
                  )
                })}
                <div style={{ padding: '8px 12px' }}>
                  <span style={{ fontSize: '11.5px', color: '#9299A3', fontStyle: 'italic' }}>+ 19 more subdomains</span>
                </div>
              </div>
            </div>

            {/* Right: detail panel */}
            <div style={{ padding: '24px', borderLeft: '1px solid #E8E7EC', background: '#FAFAFA', display: 'flex', flexDirection: 'column', gap: '0' }}>
              <p style={{ fontSize: '9.5px', fontWeight: 700, letterSpacing: '0.1em', color: '#9299A3', textTransform: 'uppercase', marginBottom: '14px' }}>Subdomain Insight</p>

              <div key={s.name} style={{ animation: 'fadeSlideIn .3s ease' }}>
                <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#111318', letterSpacing: '-0.025em', marginBottom: '4px' }}>{s.name}</h3>
                <p style={{ fontSize: '13px', color: s.mastery < 60 ? '#5B2BDB' : '#9299A3', fontWeight: 500, marginBottom: '22px' }}>
                  {s.mastery}% mastery · {s.trend === '↓' ? 'Needs attention' : s.trend === '↑' ? 'On track' : 'Stable'}
                </p>

                <RadialGauge value={s.mastery} size={80} />
                <div style={{ height: '20px' }} />

                {[
                  { label: 'Accuracy', val: `${s.accuracy}%` },
                  { label: 'Questions attempted', val: `${s.attempts}` },
                  { label: 'Recent trend', val: s.trend === '↓' ? '↓ 8% last 3 sessions' : s.trend === '↑' ? '↑ 5% last 3 sessions' : 'Stable' },
                ].map(r => (
                  <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '9px 0', borderBottom: '1px solid #E8E7EC' }}>
                    <span style={{ fontSize: '12px', color: '#9299A3' }}>{r.label}</span>
                    <span style={{ fontSize: '12px', fontWeight: 600, color: '#111318' }}>{r.val}</span>
                  </div>
                ))}

                <div style={{ marginTop: '16px', padding: '14px', background: '#F3F0FF', border: '1px solid #DDD6FE', borderRadius: '12px', marginBottom: '16px' }}>
                  <p style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.09em', color: '#5B2BDB', textTransform: 'uppercase', marginBottom: '6px' }}>Noesis Insight</p>
                  <p style={{ fontSize: '12.5px', color: '#111318', lineHeight: 1.6 }}>
                    {s.mastery < 60
                      ? `${s.name} is currently one of the strongest constraints on this student's score.`
                      : `${s.name} is performing above average. Monitor for consistency under test conditions.`}
                  </p>
                </div>

                <a href="#" style={{ fontSize: '12px', color: '#5B2BDB', fontWeight: 500, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px', transition: 'gap .15s' }}
                  onMouseEnter={e => (e.currentTarget.style.gap = '8px')}
                  onMouseLeave={e => (e.currentTarget.style.gap = '4px')}
                >View detailed analysis <ArrowRight size={11} /></a>
              </div>
            </div>
          </div>
        </FadeSection>

        {/* Statement */}
        <FadeSection delay={150}>
          <div style={{ textAlign: 'center', paddingTop: '64px' }}>
            <p style={{ fontSize: 'clamp(22px,3vw,36px)', fontWeight: 700, letterSpacing: '-0.025em', color: '#111318' }}>
              31 subdomains.{' '}
              <span style={{ color: '#9299A3' }}>One complete picture of student performance.</span>
            </p>
          </div>
        </FadeSection>
      </div>
    </section>
  )
}

// ─── Section 02: Learning DNA ─────────────────────────────────────────────────

function RadarChart({ data, size = 240 }: { data: { label: string; value: number }[] }) {
  const cx = size / 2, cy = size / 2
  const r = size / 2 - 36
  const n = data.length
  const angleStep = (2 * Math.PI) / n

  const point = (i: number, radius: number) => {
    const angle = i * angleStep - Math.PI / 2
    return { x: cx + radius * Math.cos(angle), y: cy + radius * Math.sin(angle) }
  }

  const dataPath = data.map((d, i) => {
    const p = point(i, (d.value / 100) * r)
    return `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`
  }).join(' ') + 'Z'

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {/* Grid rings */}
      {[0.25, 0.5, 0.75, 1].map(frac => (
        <polygon key={frac}
          points={data.map((_, i) => { const p = point(i, r * frac); return `${p.x},${p.y}` }).join(' ')}
          fill="none" stroke="#E8E7EC" strokeWidth="1"
        />
      ))}
      {/* Spokes */}
      {data.map((_, i) => {
        const p = point(i, r)
        return <line key={i} x1={cx} y1={cy} x2={p.x} y2={p.y} stroke="#E8E7EC" strokeWidth="1" />
      })}
      {/* Data polygon */}
      <path d={dataPath} fill="rgba(109,74,255,0.08)" stroke="#5B2BDB" strokeWidth="1.5" strokeLinejoin="round" />
      {/* Data points */}
      {data.map((d, i) => {
        const p = point(i, (d.value / 100) * r)
        return <circle key={i} cx={p.x} cy={p.y} r="3.5" fill="#5B2BDB" />
      })}
      {/* Labels */}
      {data.map((d, i) => {
        const p = point(i, r + 18)
        return (
          <text key={i} x={p.x} y={p.y} textAnchor="middle" dominantBaseline="middle"
            fontSize="9" fontWeight="600" fill="#9299A3" fontFamily="Inter,sans-serif"
            style={{ textTransform: 'uppercase', letterSpacing: '0.06em' }}
          >{d.label}</text>
        )
      })}
      {/* Center */}
      <text x={cx} y={cy - 8} textAnchor="middle" fontSize="11" fontWeight="700" fill="#111318" fontFamily="Inter,sans-serif">AARAV</text>
      <text x={cx} y={cy + 6} textAnchor="middle" fontSize="8" fontWeight="600" fill="#9299A3" fontFamily="Inter,sans-serif">LEARNING DNA</text>
    </svg>
  )
}

function LearningDNASection() {
  const [hovDim, setHovDim] = useState(-1)

  const dimensions = [
    { label: 'Accuracy', value: 74, insight: 'High on familiar concepts. Drops on hard-difficulty questions.' },
    { label: 'Consistency', value: 68, insight: 'Improving across recent sessions. Some variance under time pressure.' },
    { label: 'Speed', value: 55, insight: 'Pacing is a constraint. Slower on multi-step reasoning.' },
    { label: 'Difficulty', value: 48, insight: 'Performance drops significantly when question difficulty increases.' },
    { label: 'Mastery', value: 72, insight: 'Strong concept retention on previously encountered material.' },
    { label: 'Confidence', value: 63, insight: 'Gradual upward trend across last four assessments.' },
  ]

  return (
    <section style={{ padding: '120px 28px', background: '#fff' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <FadeSection>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center', marginBottom: '0' }} className="two-col-grid">

            {/* Left: radar */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ position: 'relative', width: '280px', height: '280px' }}>
                <RadarChart data={dimensions} size={280} />
              </div>
              {/* Dimension pills */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', justifyContent: 'center', marginTop: '20px' }}>
                {dimensions.map((d, i) => (
                  <div
                    key={d.label}
                    onMouseEnter={() => setHovDim(i)}
                    onMouseLeave={() => setHovDim(-1)}
                    style={{
                      padding: '5px 12px', borderRadius: '100px',
                      border: `1px solid ${hovDim === i ? '#DDD6FE' : '#E8E7EC'}`,
                      background: hovDim === i ? '#F3F0FF' : '#fff',
                      fontSize: '11px', fontWeight: 600,
                      color: hovDim === i ? '#5B2BDB' : '#68707C',
                      cursor: 'default', transition: 'all .15s',
                    }}
                  >
                    {d.label} <span style={{ color: hovDim === i ? '#5B2BDB' : '#9299A3' }}>{d.value}%</span>
                  </div>
                ))}
              </div>
              {hovDim >= 0 && (
                <div style={{ marginTop: '14px', padding: '12px 16px', border: '1px solid #DDD6FE', borderRadius: '12px', background: '#F3F0FF', maxWidth: '280px', animation: 'fadeSlideIn .2s ease' }}>
                  <p style={{ fontSize: '11.5px', color: '#111318', lineHeight: 1.6 }}>{dimensions[hovDim].insight}</p>
                </div>
              )}
            </div>

            {/* Right: profile */}
            <div>
              <p style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.12em', color: '#9299A3', textTransform: 'uppercase', marginBottom: '8px' }}>02 / 05</p>
              <Label>Learning DNA</Label>
              <SectionHeadline style={{ marginBottom: '20px' }}>
                Every student has a<br />different learning pattern.
              </SectionHeadline>
              <SectionBody>
                Learning DNA brings together the patterns behind a student's performance so educators can understand how that student learns, responds and improves.
              </SectionBody>

              <div style={{ marginTop: '36px', display: 'flex', flexDirection: 'column', gap: '0' }}>
                <p style={{ fontSize: '9.5px', fontWeight: 700, letterSpacing: '0.1em', color: '#9299A3', textTransform: 'uppercase', marginBottom: '16px' }}>Learning Profile</p>
                {[
                  { trait: 'Strong concept retention', detail: 'High accuracy on familiar concepts.' },
                  { trait: 'Difficulty sensitivity', detail: 'Performance drops significantly on harder questions.' },
                  { trait: 'Consistency', detail: 'Improving across recent assessments.' },
                  { trait: 'Confidence', detail: 'Gradual upward trend.' },
                ].map((t, i) => (
                  <div key={i} style={{ padding: '12px 0', borderBottom: '1px solid #E8E7EC' }}>
                    <p style={{ fontSize: '13px', fontWeight: 600, color: '#111318', marginBottom: '2px' }}>{t.trait}</p>
                    <p style={{ fontSize: '12px', color: '#9299A3' }}>{t.detail}</p>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: '20px', padding: '16px', border: '1px solid #DDD6FE', borderRadius: '14px', background: '#F3F0FF' }}>
                <p style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.09em', color: '#5B2BDB', textTransform: 'uppercase', marginBottom: '8px' }}>Noesis Summary</p>
                <p style={{ fontSize: '13.5px', color: '#111318', lineHeight: 1.65, fontStyle: 'italic' }}>
                  "Student performs strongly when concepts are familiar but requires targeted support when difficulty increases."
                </p>
              </div>
            </div>
          </div>
        </FadeSection>
      </div>
    </section>
  )
}

// ─── Section 03: Student Performance Summary ──────────────────────────────────

function SummarySection() {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold: 0.1 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  const delays = [0, 120, 240, 360, 480]

  return (
    <section style={{ padding: '120px 28px', background: '#FAF9FC' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <FadeSection>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'flex-start' }} className="two-col-grid">
            <div>
              <p style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.12em', color: '#9299A3', textTransform: 'uppercase', marginBottom: '8px' }}>03 / 05</p>
              <Label>Student Performance Summary</Label>
              <SectionHeadline style={{ marginBottom: '20px' }}>
                Stop reading dashboards.<br />Get the story.
              </SectionHeadline>
              <SectionBody>
                Noesis turns student performance into a concise summary so educators can quickly understand what is happening without manually interpreting multiple reports.
              </SectionBody>
              <div style={{ marginTop: '32px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <CheckCircle2 size={14} color="#5B2BDB" />
                <span style={{ fontSize: '13px', color: '#68707C' }}>Understand any student in under 20 seconds</span>
              </div>
            </div>

            {/* Summary card */}
            <div ref={ref}>
              <div style={{ background: '#fff', border: '1px solid #E8E7EC', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 4px 32px rgba(17,19,24,0.06)' }}>
                {/* Card header */}
                <div style={{ padding: '20px 24px', borderBottom: '1px solid #E8E7EC', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <p style={{ fontSize: '9.5px', fontWeight: 700, letterSpacing: '0.1em', color: '#9299A3', textTransform: 'uppercase', marginBottom: '3px' }}>Student Summary</p>
                    <p style={{ fontSize: '17px', fontWeight: 700, color: '#111318', letterSpacing: '-0.02em' }}>Aarav Mehta</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ fontSize: '26px', fontWeight: 700, color: '#111318', letterSpacing: '-0.04em' }}>1280</p>
                    <p style={{ fontSize: '12px', fontWeight: 600, color: '#5B2BDB' }}>+80 pts</p>
                  </div>
                </div>

                <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {[
                    {
                      label: 'How is this student doing?',
                      content: <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ padding: '3px 10px', background: '#F3F0FF', border: '1px solid #DDD6FE', borderRadius: '100px', fontSize: '11px', fontWeight: 600, color: '#5B2BDB' }}>Improving</span>
                        <span style={{ fontSize: '12px', color: '#9299A3' }}>Overall trajectory</span>
                      </div>
                    },
                    {
                      label: 'Strengths',
                      content: <ul style={{ margin: 0, padding: '0 0 0 14px', display: 'flex', flexDirection: 'column', gap: '3px' }}>
                        <li style={{ fontSize: '12.5px', color: '#111318' }}>Strong algebraic reasoning</li>
                        <li style={{ fontSize: '12.5px', color: '#111318' }}>Consistent on familiar concepts</li>
                      </ul>
                    },
                    {
                      label: 'Needs attention',
                      content: <ul style={{ margin: 0, padding: '0 0 0 14px', display: 'flex', flexDirection: 'column', gap: '3px' }}>
                        <li style={{ fontSize: '12.5px', color: '#111318' }}>Problem solving</li>
                        <li style={{ fontSize: '12.5px', color: '#111318' }}>Hard question accuracy</li>
                      </ul>
                    },
                    {
                      label: 'Behavioral observation',
                      content: <p style={{ fontSize: '12.5px', color: '#68707C' }}>Performance drops under time pressure.</p>
                    },
                    {
                      label: 'Recommended focus',
                      content: <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 12px', background: '#F3F0FF', border: '1px solid #DDD6FE', borderRadius: '10px' }}>
                        <Target size={12} color="#5B2BDB" />
                        <span style={{ fontSize: '12.5px', fontWeight: 600, color: '#111318' }}>Targeted Problem Solving Practice</span>
                      </div>
                    },
                  ].map((row, i) => (
                    <div
                      key={row.label}
                      style={{
                        opacity: visible ? 1 : 0,
                        transform: visible ? 'translateY(0)' : 'translateY(12px)',
                        transition: `opacity .5s ease ${delays[i]}ms, transform .5s ease ${delays[i]}ms`,
                      }}
                    >
                      <p style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.09em', color: '#9299A3', textTransform: 'uppercase', marginBottom: '6px' }}>{row.label}</p>
                      {row.content}
                    </div>
                  ))}

                  {/* Next best actions */}
                  <div style={{
                    opacity: visible ? 1 : 0,
                    transform: visible ? 'translateY(0)' : 'translateY(12px)',
                    transition: `opacity .5s ease 600ms, transform .5s ease 600ms`,
                    marginTop: '4px', padding: '16px', background: '#111318', borderRadius: '14px',
                  }}>
                    <p style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.09em', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', marginBottom: '10px' }}>Next best action</p>
                    {['Assign targeted practice', 'Review recurring mistakes', 'Reassess after next intervention'].map((a, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: i < 2 ? '6px' : '0' }}>
                        <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#5B2BDB', flexShrink: 0 }} />
                        <span style={{ fontSize: '12.5px', color: '#fff', fontWeight: 450 }}>{a}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </FadeSection>
      </div>
    </section>
  )
}

// ─── Section 04: Behavioral + Mistake Patterns ────────────────────────────────

const mistakePatterns = [
  { type: 'Repeated concept error', count: 18, Icon: Brain },
  { type: 'Time-pressure error', count: 12, Icon: TrendingUp },
  { type: 'Careless error', count: 7, Icon: BarChart2 },
  { type: 'Hard-question avoidance', count: 5, Icon: Target },
]

const responses = [
  { q: '01', correct: true },
  { q: '02', correct: false },
  { q: '03', correct: false },
  { q: '04', correct: false },
  { q: '05', correct: true },
]

function MistakeSection() {
  const [activePat, setActivePat] = useState(0)
  const maxCount = mistakePatterns[0].count

  return (
    <section style={{ padding: '120px 28px', background: '#fff' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <FadeSection>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'flex-start' }} className="two-col-grid">

            <div>
              <p style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.12em', color: '#9299A3', textTransform: 'uppercase', marginBottom: '8px' }}>04 / 05</p>
              <Label>Behavioral Intelligence</Label>
              <SectionHeadline style={{ marginBottom: '20px' }}>
                Don't just see the mistake.<br />See the pattern behind it.
              </SectionHeadline>
              <SectionBody>
                Noesis identifies recurring behavioral and mistake patterns across student responses, helping educators distinguish isolated errors from persistent problems.
              </SectionBody>

              {/* Typography statement */}
              <div style={{ marginTop: '40px', paddingTop: '32px', borderTop: '1px solid #E8E7EC' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <p style={{ fontSize: '15px', color: '#9299A3', letterSpacing: '-0.01em' }}>One wrong answer</p>
                  <p style={{ fontSize: '22px', fontWeight: 700, color: '#E8E7EC', letterSpacing: '-0.02em' }}>=</p>
                  <p style={{ fontSize: '15px', color: '#68707C', letterSpacing: '-0.01em', marginBottom: '12px' }}>Not a problem.</p>
                  <p style={{ fontSize: '15px', color: '#9299A3', letterSpacing: '-0.01em' }}>Repeated wrong answers</p>
                  <p style={{ fontSize: '22px', fontWeight: 700, color: '#5B2BDB', letterSpacing: '-0.02em' }}>=</p>
                  <p style={{ fontSize: '15px', fontWeight: 600, color: '#111318', letterSpacing: '-0.01em', marginBottom: '12px' }}>A pattern.</p>
                  <p style={{ fontSize: '15px', color: '#9299A3', letterSpacing: '-0.01em' }}>A pattern</p>
                  <p style={{ fontSize: '22px', fontWeight: 700, color: '#5B2BDB', letterSpacing: '-0.02em' }}>=</p>
                  <p style={{ fontSize: '15px', fontWeight: 700, color: '#5B2BDB', letterSpacing: '-0.01em' }}>An intervention opportunity.</p>
                </div>
              </div>
            </div>

            {/* Right: interface */}
            <div>
              {/* Patterns */}
              <div style={{ background: '#fff', border: '1px solid #E8E7EC', borderRadius: '16px', padding: '20px', marginBottom: '12px' }}>
                <p style={{ fontSize: '9.5px', fontWeight: 700, letterSpacing: '0.1em', color: '#9299A3', textTransform: 'uppercase', marginBottom: '14px' }}>Mistake Patterns</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {mistakePatterns.map((m, i) => (
                    <div
                      key={m.type}
                      onClick={() => setActivePat(i)}
                      style={{
                        display: 'flex', alignItems: 'center', gap: '12px', padding: '11px 14px',
                        border: `1px solid ${activePat === i ? '#DDD6FE' : '#E8E7EC'}`,
                        borderRadius: '11px',
                        background: activePat === i ? '#F3F0FF' : '#fff',
                        cursor: 'pointer', transition: 'all .15s ease',
                      }}
                    >
                      <m.Icon size={13} color={activePat === i ? '#5B2BDB' : '#9299A3'} strokeWidth={1.5} />
                      <span style={{ flex: 1, fontSize: '13px', fontWeight: activePat === i ? 600 : 450, color: '#111318' }}>{m.type}</span>
                      <div style={{ width: '80px', height: '4px', background: '#F0F0F3', borderRadius: '2px', overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: `${(m.count / maxCount) * 100}%`, background: activePat === i ? '#5B2BDB' : '#D4D2DC', borderRadius: '2px' }} />
                      </div>
                      <span style={{ fontSize: '11px', fontWeight: 700, color: activePat === i ? '#5B2BDB' : '#9299A3', minWidth: '20px', textAlign: 'right' }}>{m.count}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Response timeline */}
              <div style={{ background: '#fff', border: '1px solid #E8E7EC', borderRadius: '16px', padding: '20px' }}>
                <p style={{ fontSize: '9.5px', fontWeight: 700, letterSpacing: '0.1em', color: '#9299A3', textTransform: 'uppercase', marginBottom: '14px' }}>Recent Response Pattern</p>
                <div style={{ display: 'flex', gap: '6px', marginBottom: '14px' }}>
                  {responses.map((r, i) => {
                    const inStreak = i >= 1 && i <= 3
                    return (
                      <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px' }}>
                        <div style={{
                          width: '36px', height: '36px', borderRadius: '10px',
                          background: inStreak ? 'rgba(109,74,255,0.08)' : '#F7F7F9',
                          border: `1.5px solid ${inStreak ? '#DDD6FE' : '#E8E7EC'}`,
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}>
                          <span style={{ fontSize: '14px' }}>{r.correct ? '✓' : '✗'}</span>
                        </div>
                        <span style={{ fontSize: '9px', color: '#9299A3' }}>Q{r.q}</span>
                      </div>
                    )
                  })}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '10px 12px', background: '#F3F0FF', border: '1px solid #DDD6FE', borderRadius: '10px', marginBottom: '12px' }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#5B2BDB', flexShrink: 0 }} />
                  <span style={{ fontSize: '10px', fontWeight: 700, color: '#5B2BDB', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Pattern detected</span>
                  <span style={{ fontSize: '11.5px', color: '#111318', marginLeft: '4px' }}>3 consecutive errors</span>
                </div>
                <p style={{ fontSize: '12.5px', color: '#68707C', lineHeight: 1.6, marginBottom: '12px' }}>
                  "Errors are concentrated around inference-based questions."
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 12px', background: '#111318', borderRadius: '10px' }}>
                  <Target size={11} color="#5B2BDB" />
                  <span style={{ fontSize: '9.5px', fontWeight: 700, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.07em', textTransform: 'uppercase' }}>Recommended action</span>
                  <span style={{ fontSize: '12px', fontWeight: 600, color: '#fff' }}>Targeted inference practice</span>
                </div>
              </div>
            </div>
          </div>
        </FadeSection>
      </div>
    </section>
  )
}

// ─── Section 05: Test Upload ──────────────────────────────────────────────────

function UploadSection() {
  const [state, setState] = useState<'idle' | 'dragging' | 'uploading' | 'done'>('idle')
  const [progress, setProgress] = useState(0)
  const dropRef = useRef<HTMLDivElement>(null)

  const startUpload = () => {
    setState('uploading')
    setProgress(0)
    const t = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(t); setState('done'); return 100 }
        return p + 8
      })
    }, 120)
  }

  const reset = () => { setState('idle'); setProgress(0) }

  return (
    <section style={{ padding: '120px 28px', background: '#FAF9FC' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <FadeSection>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <p style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.12em', color: '#9299A3', textTransform: 'uppercase', marginBottom: '8px' }}>05 / 05</p>
            <Label>Single-Click Test Creation</Label>
            <SectionHeadline style={{ marginBottom: '16px' }}>
              Your test.<br />
              <span style={{ color: '#5B2BDB' }}>One upload away.</span>
            </SectionHeadline>
            <SectionBody>
              Upload an existing PDF, Word or Excel assessment and turn it into a structured digital test with a single workflow.
            </SectionBody>
          </div>
        </FadeSection>

        <FadeSection delay={80}>
          {/* Step indicators */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0', marginBottom: '36px', flexWrap: 'wrap' }}>
            {['Upload', 'Structure', 'Review', 'Publish'].map((step, i) => (
              <div key={step} style={{ display: 'flex', alignItems: 'center' }}>
                <div style={{
                  display: 'flex', alignItems: 'center', gap: '7px',
                  padding: '7px 16px', borderRadius: '100px',
                  border: `1px solid ${i === 0 && state !== 'done' ? '#DDD6FE' : i === 3 && state === 'done' ? '#DDD6FE' : '#E8E7EC'}`,
                  background: (i === 0 && state !== 'done') || (i === 3 && state === 'done') ? '#F3F0FF' : '#fff',
                }}>
                  <span style={{ width: '18px', height: '18px', borderRadius: '50%', background: (i === 0 && state !== 'done') || (i === 3 && state === 'done') ? '#5B2BDB' : '#E8E7EC', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <span style={{ fontSize: '9px', fontWeight: 700, color: (i === 0 && state !== 'done') || (i === 3 && state === 'done') ? '#fff' : '#9299A3' }}>{i + 1}</span>
                  </span>
                  <span style={{ fontSize: '12px', fontWeight: 500, color: '#68707C' }}>{step}</span>
                </div>
                {i < 3 && <ChevronRight size={14} color="#D2D4D8" style={{ margin: '0 2px' }} />}
              </div>
            ))}
          </div>

          {/* Upload area / done state */}
          <div style={{ background: '#fff', border: '1px solid #E8E7EC', borderRadius: '20px', overflow: 'hidden', maxWidth: '680px', margin: '0 auto' }}>
            {state !== 'done' ? (
              <div
                ref={dropRef}
                onDragEnter={e => { e.preventDefault(); setState('dragging') }}
                onDragLeave={() => setState('idle')}
                onDragOver={e => e.preventDefault()}
                onDrop={e => { e.preventDefault(); startUpload() }}
                style={{
                  padding: '64px 48px',
                  border: `2px dashed ${state === 'dragging' ? '#5B2BDB' : '#E8E7EC'}`,
                  borderRadius: '20px',
                  margin: '4px',
                  background: state === 'dragging' ? '#F3F0FF' : '#FAFAFA',
                  textAlign: 'center',
                  transition: 'all .2s ease',
                }}
              >
                {state === 'uploading' ? (
                  <div>
                    <div style={{ width: '48px', height: '48px', borderRadius: '50%', border: '1.5px solid #DDD6FE', background: '#F3F0FF', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                      <Upload size={20} color="#5B2BDB" />
                    </div>
                    <p style={{ fontSize: '14px', fontWeight: 600, color: '#111318', marginBottom: '16px' }}>Processing assessment…</p>
                    <div style={{ height: '4px', background: '#F0F0F3', borderRadius: '2px', maxWidth: '260px', margin: '0 auto', overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${progress}%`, background: '#5B2BDB', borderRadius: '2px', transition: 'width .12s ease' }} />
                    </div>
                    <p style={{ fontSize: '11px', color: '#9299A3', marginTop: '10px' }}>{progress}%</p>
                  </div>
                ) : (
                  <>
                    <div style={{ width: '56px', height: '56px', borderRadius: '16px', border: `1.5px solid ${state === 'dragging' ? '#DDD6FE' : '#E8E7EC'}`, background: state === 'dragging' ? '#F3F0FF' : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', transition: 'all .2s' }}>
                      <Upload size={22} color={state === 'dragging' ? '#5B2BDB' : '#9299A3'} />
                    </div>
                    <p style={{ fontSize: '16px', fontWeight: 600, color: '#111318', marginBottom: '8px' }}>Upload your assessment</p>
                    <p style={{ fontSize: '13.5px', color: '#9299A3', marginBottom: '20px' }}>Drag & drop, or</p>
                    <button
                      onClick={startUpload}
                      style={{ padding: '9px 22px', background: '#5B2BDB', color: '#fff', border: 'none', borderRadius: '100px', fontSize: '13px', fontWeight: 500, cursor: 'pointer', marginBottom: '24px', transition: 'background .18s' }}
                      onMouseEnter={e => (e.currentTarget.style.background = '#5636D9')}
                      onMouseLeave={e => (e.currentTarget.style.background = '#5B2BDB')}
                    >Browse files</button>
                    <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                      {['PDF', 'WORD', 'EXCEL'].map(f => (
                        <span key={f} style={{ padding: '4px 10px', border: '1px solid #E8E7EC', borderRadius: '6px', fontSize: '10px', fontWeight: 700, letterSpacing: '0.06em', color: '#9299A3' }}>{f}</span>
                      ))}
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div style={{ padding: '40px 48px', animation: 'fadeSlideIn .4s ease' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '28px' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#F3F0FF', border: '1px solid #DDD6FE', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <CheckCircle2 size={20} color="#5B2BDB" />
                  </div>
                  <div>
                    <p style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.1em', color: '#5B2BDB', textTransform: 'uppercase', marginBottom: '2px' }}>Test Created</p>
                    <p style={{ fontSize: '16px', fontWeight: 700, color: '#111318', letterSpacing: '-0.02em' }}>SAT Practice Assessment</p>
                  </div>
                  <button onClick={reset} style={{ marginLeft: 'auto', fontSize: '11px', color: '#9299A3', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}>Reset</button>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px', marginBottom: '20px' }}>
                  {[{ l: 'Questions', v: '42' }, { l: 'Math', v: '21' }, { l: 'Reading & Writing', v: '21' }].map(c => (
                    <div key={c.l} style={{ padding: '14px 16px', border: '1px solid #E8E7EC', borderRadius: '12px', textAlign: 'center' }}>
                      <p style={{ fontSize: '22px', fontWeight: 700, color: '#111318', letterSpacing: '-0.04em', marginBottom: '3px' }}>{c.v}</p>
                      <p style={{ fontSize: '10px', color: '#9299A3' }}>{c.l}</p>
                    </div>
                  ))}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', border: '1px solid #DDD6FE', borderRadius: '12px', background: '#F3F0FF' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#5B2BDB' }} />
                    <span style={{ fontSize: '12.5px', fontWeight: 600, color: '#111318' }}>Ready to Publish</span>
                  </div>
                  <button style={{ padding: '7px 18px', background: '#5B2BDB', color: '#fff', border: 'none', borderRadius: '100px', fontSize: '12px', fontWeight: 500, cursor: 'pointer' }}>Publish →</button>
                </div>
              </div>
            )}
          </div>
        </FadeSection>
      </div>
    </section>
  )
}

// ─── Section 06: Intelligence Loop ───────────────────────────────────────────

function IntelligenceLoop() {
  const steps = [
    { step: 'Assess', detail: 'Assessment' },
    { step: 'Analyze', detail: '31 Subdomains' },
    { step: 'Understand', detail: 'Learning DNA' },
    { step: 'Intervene', detail: 'Targeted Action' },
    { step: 'Measure', detail: 'Improvement' },
  ]

  return (
    <section style={{ padding: '120px 28px', background: '#fff' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <FadeSection>
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <h2 style={{ fontSize: 'clamp(36px,4.5vw,56px)', fontWeight: 700, letterSpacing: '-0.033em', lineHeight: 1.03, color: '#111318' }}>
              From one test<br />
              <span style={{ color: '#9299A3' }}>to a complete student picture.</span>
            </h2>
          </div>

          {/* Flow */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0', flexWrap: 'wrap' }} className="loop-flow">
            {steps.map((s, i) => (
              <div key={s.step} style={{ display: 'flex', alignItems: 'center' }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{
                    width: '64px', height: '64px', borderRadius: '50%',
                    border: `1.5px solid ${i === 2 ? '#DDD6FE' : '#E8E7EC'}`,
                    background: i === 2 ? '#F3F0FF' : '#fff',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    margin: '0 auto 10px',
                    boxShadow: i === 2 ? '0 0 0 4px rgba(109,74,255,0.07)' : 'none',
                  }}>
                    <span style={{ fontSize: '11px', fontWeight: 700, color: i === 2 ? '#5B2BDB' : '#9299A3', letterSpacing: '0.04em' }}>{s.step.slice(0, 3).toUpperCase()}</span>
                  </div>
                  <p style={{ fontSize: '12px', fontWeight: 600, color: i === 2 ? '#5B2BDB' : '#111318' }}>{s.step}</p>
                  <p style={{ fontSize: '10.5px', color: '#9299A3', marginTop: '2px' }}>{s.detail}</p>
                </div>
                {i < steps.length - 1 && (
                  <div style={{ display: 'flex', alignItems: 'center', margin: '0 12px', paddingBottom: '28px' }}>
                    <div style={{ width: '32px', height: '1px', background: i >= 1 && i <= 2 ? '#DDD6FE' : '#E8E7EC' }} />
                    <ArrowRight size={12} color={i >= 1 && i <= 2 ? '#DDD6FE' : '#E8E7EC'} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </FadeSection>
      </div>
    </section>
  )
}

// ─── Final differentiation ────────────────────────────────────────────────────

function FinalDiff() {
  return (
    <section style={{ padding: '120px 28px', background: '#FAF9FC', textAlign: 'center' }}>
      <div style={{ maxWidth: '740px', margin: '0 auto' }}>
        <FadeSection>
          <Label>The Noesis Difference</Label>
          <h2 style={{ fontSize: 'clamp(40px,5.5vw,64px)', fontWeight: 700, letterSpacing: '-0.036em', lineHeight: 1.01, color: '#111318', marginBottom: '12px' }}>
            Most SAT platforms<br />
            <span style={{ color: '#C8CBD0' }}>show performance.</span>
          </h2>
          <div style={{ width: '40px', height: '1px', background: '#E8E7EC', margin: '44px auto' }} />
          <h2 style={{ fontSize: 'clamp(40px,5.5vw,64px)', fontWeight: 700, letterSpacing: '-0.036em', lineHeight: 1.01, color: '#111318', marginBottom: '12px' }}>
            Noesis<br />
            <span style={{ color: '#5B2BDB' }}>explains it.</span>
          </h2>
          <div style={{ width: '40px', height: '1px', background: '#E8E7EC', margin: '44px auto' }} />
          <h3 style={{ fontSize: 'clamp(28px,3.5vw,42px)', fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.04, color: '#111318' }}>
            And turns understanding<br />
            into <span style={{ color: '#5B2BDB' }}>action.</span>
          </h3>
        </FadeSection>
      </div>
    </section>
  )
}

// ─── Final CTA ────────────────────────────────────────────────────────────────

function PlatformCTA() {
  const [demoOpen, setDemoOpen] = useState(false)
  const [hov, setHov] = useState(false)
  return (
    <section style={{ padding: '0 28px 100px' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', background: '#111318', borderRadius: '24px', padding: 'clamp(64px,8vw,96px) 48px', textAlign: 'center' }}>
        <div style={{ width: '44px', height: '44px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 28px' }}>
          <LogoMark size={20} color="rgba(255,255,255,0.6)" />
        </div>
        <h2 style={{ fontSize: 'clamp(30px,4vw,50px)', fontWeight: 700, letterSpacing: '-0.032em', lineHeight: 1.04, color: '#fff', maxWidth: '520px', margin: '0 auto 18px' }}>
          See what your SAT data is really telling you.
        </h2>
        <p style={{ fontSize: '16px', lineHeight: 1.68, color: 'rgba(255,255,255,0.45)', maxWidth: '440px', margin: '0 auto 38px' }}>
          Discover how Noesis Bridge helps your institution move from scores and reports to clear, actionable student intelligence.
        </p>
        <button
          onClick={() => setDemoOpen(true)}
          onMouseEnter={() => setHov(true)}
          onMouseLeave={() => setHov(false)}
          style={{ display: 'inline-flex', alignItems: 'center', gap: hov ? '11px' : '7px', padding: '12px 26px', background: hov ? '#5B2BDB' : '#fff', color: hov ? '#fff' : '#111318', border: 'none', borderRadius: '100px', fontSize: '14px', fontWeight: 500, cursor: 'pointer', transition: 'background .2s, color .2s, gap .15s' } as React.CSSProperties}
        >Book a Demo <ArrowRight size={14} /></button>
      </div>
      <DemoModal isOpen={demoOpen} onClose={() => setDemoOpen(false)} />
    </section>
  )
}

// ─── Platform page ────────────────────────────────────────────────────────────

export default function Platform() {
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <div style={{ background: '#fff', minHeight: '100vh' }}>
      <Nav activePage="Platform" />
      <main>
        <PlatformHero />
        <HeroProductVisual />
        <SubdomainSection />
        <LearningDNASection />
        <SummarySection />
        <MistakeSection />
        <UploadSection />
        <IntelligenceLoop />
        <FinalDiff />
        <PlatformCTA />
      </main>
      <Footer />
    </div>
  )
}
