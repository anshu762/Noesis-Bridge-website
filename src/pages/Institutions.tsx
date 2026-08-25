import { useState, useEffect, useRef } from 'react'
import { ArrowRight, Target, Brain, BarChart2, TrendingUp, ChevronDown, Users, AlertTriangle, CheckCircle2, Bell } from 'lucide-react'
import { Nav, Footer, LogoMark, Sparkline, FadeSection } from '../components/shared'
import DemoModal from '../components/DemoModel.tsx' 

// ─── Tiny helpers ─────────────────────────────────────────────────────────────

function Label({ n, children }: { n?: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: '14px' }}>
      {n && <p style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.12em', color: '#9299A3', textTransform: 'uppercase', marginBottom: '4px' }}>{n}</p>}
      <p style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.12em', color: '#5B2BDB', textTransform: 'uppercase' }}>{children}</p>
    </div>
  )
}

function SH({ children, style = {} }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return <h2 style={{ fontSize: 'clamp(34px,3.8vw,50px)', fontWeight: 700, letterSpacing: '-0.032em', lineHeight: 1.04, color: '#111318', ...style }}>{children}</h2>
}

function Body({ children }: { children: React.ReactNode }) {
  return <p style={{ fontSize: '16.5px', lineHeight: 1.72, color: '#68707C', maxWidth: '460px' }}>{children}</p>
}

// ─── SVG line chart ───────────────────────────────────────────────────────────

function LineChart({ animated }: { animated: boolean }) {
  const W = 560, H = 140
  const scores = [1190, 1218, 1248, 1272, 1326]
  const months = ['Month 1', 'Month 2', 'Month 3', 'Month 4', 'Month 5']
  const minS = 1150, maxS = 1380
  const pad = { l: 48, r: 24, t: 16, b: 32 }
  const cw = W - pad.l - pad.r
  const ch = H - pad.t - pad.b

  const toX = (i: number) => pad.l + (i / (scores.length - 1)) * cw
  const toY = (v: number) => pad.t + ch - ((v - minS) / (maxS - minS)) * ch

  const pts = scores.map((v, i) => `${toX(i)},${toY(v)}`).join(' ')
  const area = `M${toX(0)},${toY(scores[0])} ` + scores.map((v, i) => `L${toX(i)},${toY(v)}`).join(' ') + ` L${toX(scores.length - 1)},${H - pad.b} L${toX(0)},${H - pad.b}Z`

  const totalLen = scores.reduce((acc, _, i) => {
    if (i === 0) return 0
    const dx = toX(i) - toX(i - 1)
    const dy = toY(scores[i]) - toY(scores[i - 1])
    return acc + Math.sqrt(dx * dx + dy * dy)
  }, 0)

  return (
    <svg width="100%" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5B2BDB" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#5B2BDB" stopOpacity="0" />
        </linearGradient>
        <clipPath id="chartClip">
          <rect x={pad.l} y={pad.t} width={animated ? cw : 0} height={ch}
            style={{ transition: 'width 1.4s cubic-bezier(0.22,1,0.36,1)' }}
          />
        </clipPath>
      </defs>

      {/* Grid lines */}
      {[minS + 50, minS + 100, minS + 150, minS + 200].map(v => (
        <g key={v}>
          <line x1={pad.l} y1={toY(v)} x2={W - pad.r} y2={toY(v)} stroke="#F0F0F3" strokeWidth="1" />
          <text x={pad.l - 6} y={toY(v) + 4} textAnchor="end" fontSize="9" fill="#9299A3" fontFamily="Inter,sans-serif">{v}</text>
        </g>
      ))}

      {/* Area */}
      <path d={area} fill="url(#chartFill)" clipPath="url(#chartClip)" />

      {/* Line */}
      <polyline points={pts} fill="none" stroke="#5B2BDB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" clipPath="url(#chartClip)" />

      {/* Dots */}
      {scores.map((v, i) => (
        <circle key={i} cx={toX(i)} cy={toY(v)} r="4" fill="#5B2BDB"
          style={{ opacity: animated ? 1 : 0, transition: `opacity .3s ease ${0.8 + i * 0.12}s` }}
        />
      ))}

      {/* X labels */}
      {months.map((m, i) => (
        <text key={m} x={toX(i)} y={H - 4} textAnchor="middle" fontSize="9" fill="#9299A3" fontFamily="Inter,sans-serif">{m}</text>
      ))}
    </svg>
  )
}

// ─── Program improvement chart ────────────────────────────────────────────────

function ImprovementChart({ animated }: { animated: boolean }) {
  const W = 520
  const H = 190
  const pad = { l: 54, r: 24, t: 16, b: 38 }
  const chartWidth = W - pad.l - pad.r
  const chartHeight = H - pad.t - pad.b

  const attempts = ['Mock 1', 'Mock 2', 'Mock 3', 'Mock 4', 'Mock 5']

  const series = [
    {
      label: 'Reading & Writing',
      scores: [560, 590, 610, 640, 680],
      color: '#5B2BDB',
    },
    {
      label: 'Math',
      scores: [520, 540, 555, 575, 600],
      color: '#9299A3',
    },
    {
      label: 'Total',
      scores: [1080, 1130, 1165, 1215, 1280],
      color: '#111318',
    },
  ]

  const minScore = 400
  const maxScore = 1600

  const toX = (index: number) =>
    pad.l + (index / (attempts.length - 1)) * chartWidth

  const toY = (score: number) =>
    pad.t +
    chartHeight -
    ((score - minScore) / (maxScore - minScore)) * chartHeight

  return (
    <svg
      width="100%"
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Mock test score trends"
    >
      {[400, 800, 1200, 1600].map((score) => (
        <g key={score}>
          <line
            x1={pad.l}
            y1={toY(score)}
            x2={W - pad.r}
            y2={toY(score)}
            stroke="#F0F0F3"
            strokeWidth="1"
          />
          <text
            x={pad.l - 8}
            y={toY(score) + 4}
            textAnchor="end"
            fontSize="9"
            fill="#9299A3"
            fontFamily="Inter,sans-serif"
          >
            {score}
          </text>
        </g>
      ))}

      {series.map((item) => {
        const points = item.scores
          .map((score, index) => `${toX(index)},${toY(score)}`)
          .join(' ')

        return (
          <g key={item.label}>
            <polyline
              points={points}
              fill="none"
              stroke={item.color}
              strokeWidth={item.label === 'Total' ? 2.5 : 2}
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                opacity: animated ? 1 : 0,
                transition: 'opacity .8s ease',
              }}
            />

            {item.scores.map((score, index) => (
              <circle
                key={`${item.label}-${index}`}
                cx={toX(index)}
                cy={toY(score)}
                r="3.5"
                fill={item.color}
                style={{
                  opacity: animated ? 1 : 0,
                  transition: `opacity .35s ease ${index * 100}ms`,
                }}
              />
            ))}
          </g>
        )
      })}

      {attempts.map((attempt, index) => (
        <text
          key={attempt}
          x={toX(index)}
          y={H - 15}
          textAnchor="middle"
          fontSize="9"
          fill="#9299A3"
          fontFamily="Inter,sans-serif"
        >
          {attempt}
        </text>
      ))}

      {series.map((item, index) => {
        const legendX = pad.l + index * 145

        return (
          <g key={`legend-${item.label}`}>
            <line
              x1={legendX}
              y1={H - 1}
              x2={legendX + 16}
              y2={H - 1}
              stroke={item.color}
              strokeWidth="2"
            />
            <text
              x={legendX + 22}
              y={H + 2}
              fontSize="8.5"
              fill="#68707C"
              fontFamily="Inter,sans-serif"
            >
              {item.label}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function Hero() {
  const [demoOpen, setDemoOpen] = useState(false)
  return (
    <>
    <section style={{ paddingTop: '148px', paddingBottom: '72px', textAlign: 'center' }}>
      <div style={{ maxWidth: '1160px', margin: '0 auto', padding: '0 28px' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '5px 13px', border: '1px solid #DDD6FE', borderRadius: '100px', background: '#F3F0FF', marginBottom: '36px' }}>
          <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#5B2BDB', flexShrink: 0 }} />
          <span style={{ fontSize: '10.5px', fontWeight: 600, letterSpacing: '0.08em', color: '#5B2BDB', textTransform: 'uppercase' }}>For Institutions</span>
        </div>
        <h1 style={{ fontSize: 'clamp(44px,6vw,70px)', fontWeight: 700, letterSpacing: '-0.035em', lineHeight: 1.02, color: '#111318', maxWidth: '780px', margin: '0 auto 22px' }}>
          Know the health of<br /><span style={{ color: '#5B2BDB' }}>your entire SAT program.</span>
        </h1>
        <p style={{ fontSize: '17.5px', lineHeight: 1.68, color: '#68707C', maxWidth: '580px', margin: '0 auto 40px' }}>
          Noesis Bridge gives institutions a clear view of student performance, emerging risks, intervention needs and improvement across the entire SAT program.
        </p>
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            style={{ display: 'flex', alignItems: 'center', gap: '7px', padding: '12px 26px', background: '#5B2BDB', color: '#fff', border: 'none', borderRadius: '100px', fontSize: '14.5px', fontWeight: 500, cursor: 'pointer', transition: 'background .18s, gap .15s' }}
            onClick={() => setDemoOpen(true)}
            onMouseEnter={e => { e.currentTarget.style.background = '#5636D9'; e.currentTarget.style.gap = '11px' }}
            onMouseLeave={e => { e.currentTarget.style.background = '#5B2BDB'; e.currentTarget.style.gap = '7px' }}
          >See the Institution Dashboard <ArrowRight size={14} /></button>
          <button
            style={{ padding: '12px 26px', background: '#fff', color: '#111318', border: '1px solid #E8E7EC', borderRadius: '100px', fontSize: '14.5px', fontWeight: 500, cursor: 'pointer', transition: 'border-color .15s' }}
            onClick={() => setDemoOpen(true)}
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

// ─── Hero dashboard ───────────────────────────────────────────────────────────

const riskStudents = [
  { name: 'Aarav Mehta', initials: 'AM', score: 1280, concern: 'Problem Solving', action: 'Needs intervention', level: 'high' },
  { name: 'Riya Shah', initials: 'RS', score: 1190, concern: 'Reading & Writing', action: 'Early risk', level: 'medium' },
  { name: 'Kabir Rao', initials: 'KR', score: 1380, concern: 'Hard Question Mastery', action: 'Plateauing', level: 'low' },
  { name: 'Meera Patel', initials: 'MP', score: 1210, concern: 'Advanced Math', action: 'Needs intervention', level: 'high' },
]

function DashboardMetricCard({
  label,
  value,
  sub,
  purple = false,
  borderRight = false,
}: {
  label: string
  value: string
  sub: string
  purple?: boolean
  borderRight?: boolean
}) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: '18px 20px',
        borderRight: borderRight ? '1px solid #E8E7EC' : 'none',
        background: hovered ? '#FAFAFA' : '#fff',
        transition: 'background .15s',
        cursor: 'default',
      }}
    >
      <p
        style={{
          fontSize: '9px',
          fontWeight: 700,
          letterSpacing: '0.09em',
          color: '#9299A3',
          textTransform: 'uppercase',
          marginBottom: '6px',
        }}
      >
        {label}
      </p>

      <p
        style={{
          fontSize: '28px',
          fontWeight: 700,
          color: '#111318',
          letterSpacing: '-0.04em',
          marginBottom: '3px',
        }}
      >
        {value}
      </p>

      <p
        style={{
          fontSize: '11px',
          fontWeight: 500,
          color: purple ? '#5B2BDB' : '#9299A3',
        }}
      >
        {sub}
      </p>
    </div>
  )
}

function HeroDashboard() {
  const [selStudent, setSelStudent] = useState(-1)
  const [chartAnim, setChartAnim] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setChartAnim(true) } }, { threshold: 0.05 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  const metrics = [
    { label: 'Students', value: '412', sub: 'Active this cycle' },
    { label: 'Average SAT Score', value: '1,326', sub: '↑ 78 pts', purple: true },
    { label: 'Improving', value: '287', sub: '69.7% of students', purple: true },
    { label: 'At Risk', value: '34', sub: '8.2% of students' },
  ]

  return (
    <section style={{ padding: '0 28px 80px' }}>
      <div ref={ref} style={{ maxWidth: '1100px', margin: '0 auto', opacity: chartAnim ? 1 : 0, transform: chartAnim ? 'translateY(0)' : 'translateY(36px)', transition: 'opacity .8s ease, transform .8s cubic-bezier(0.22,1,0.36,1)' }}>
        <div style={{ border: '1px solid #DDDCE8', borderRadius: '22px', overflow: 'hidden', boxShadow: '0 4px 48px rgba(17,19,24,0.08)' }}>

          {/* Browser bar */}
          <div style={{ padding: '12px 20px', background: '#F7F7F9', borderBottom: '1px solid #E8E7EC', display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ display: 'flex', gap: '6px' }}>
              {['#FF5F57', '#FEBC2E', '#28C840'].map(c => <span key={c} style={{ width: '10px', height: '10px', borderRadius: '50%', background: c, opacity: .85 }} />)}
            </div>
            <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
              <div style={{ padding: '4px 16px', background: '#EEEEF2', borderRadius: '7px', fontSize: '10.5px', color: '#9299A3', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#5B2BDB', opacity: .7 }} />
                app.noesisbridge.com / institution / overview
              </div>
            </div>
          </div>

          <div style={{ background: '#fff' }}>
            {/* Dashboard header */}
            <div style={{ padding: '20px 24px', borderBottom: '1px solid #E8E7EC', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
              <div>
                <p style={{ fontSize: '9.5px', fontWeight: 700, letterSpacing: '0.1em', color: '#9299A3', textTransform: 'uppercase', marginBottom: '3px' }}>Institution Overview</p>
                <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#111318', letterSpacing: '-0.025em' }}>SAT Program Performance</h3>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 12px', border: '1px solid #E8E7EC', borderRadius: '8px', fontSize: '12px', color: '#68707C', cursor: 'pointer' }}>
                All cohorts <ChevronDown size={11} />
              </div>
            </div>

            {/* Metric cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', borderBottom: '1px solid #E8E7EC' }} className="metric-4-grid">
              {metrics.map((m, i) => {
                const [hov, setHov] = useState(false)
                return (
                  <div key={m.label}
                    onMouseEnter={() => setHov(true)}
                    onMouseLeave={() => setHov(false)}
                    style={{
                      padding: '18px 20px',
                      borderRight: i < 3 ? '1px solid #E8E7EC' : 'none',
                      background: hov ? '#FAFAFA' : '#fff',
                      transition: 'background .15s',
                      cursor: 'default',
                    }}
                  >
                    <p style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.09em', color: '#9299A3', textTransform: 'uppercase', marginBottom: '6px' }}>{m.label}</p>
                    <p style={{ fontSize: '28px', fontWeight: 700, color: '#111318', letterSpacing: '-0.04em', marginBottom: '3px' }}>{m.value}</p>
                    <p style={{ fontSize: '11px', fontWeight: 500, color: m.purple ? '#5B2BDB' : '#9299A3' }}>{m.sub}</p>
                  </div>
                )
              })}
            </div>

            {/* Chart + risk panel */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px' }} className="dash-inner-grid">

              {/* Chart */}
              <div style={{ padding: '20px 24px', borderRight: '1px solid #E8E7EC' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                  <p style={{ fontSize: '11px', fontWeight: 600, color: '#111318' }}>SAT Score Trajectory</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ padding: '8px 16px', background: '#F3F0FF', border: '1px solid #DDD6FE', borderRadius: '10px' }}>
                      <p style={{ fontSize: '9px', fontWeight: 600, color: '#9299A3', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '2px' }}>Program Trend</p>
                      <p style={{ fontSize: '15px', fontWeight: 700, color: '#5B2BDB', letterSpacing: '-0.025em' }}>↑ +78 points</p>
                    </div>
                  </div>
                </div>
                <LineChart animated={chartAnim} />
              </div>

              {/* Risk panel */}
              <div style={{ padding: '20px' }}>
                <p style={{ fontSize: '11px', fontWeight: 600, color: '#111318', marginBottom: '12px' }}>Students requiring attention</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                  {riskStudents.map((s, i) => (
                    <div key={s.name}
                      onClick={() => setSelStudent(selStudent === i ? -1 : i)}
                      style={{
                        padding: '10px 12px', border: `1px solid ${selStudent === i ? '#DDD6FE' : '#E8E7EC'}`,
                        borderRadius: '11px', background: selStudent === i ? '#F3F0FF' : '#fff',
                        cursor: 'pointer', transition: 'all .15s ease',
                      }}
                      onMouseEnter={e => { if (selStudent !== i) (e.currentTarget as HTMLElement).style.background = '#FAFAFA' }}
                      onMouseLeave={e => { if (selStudent !== i) (e.currentTarget as HTMLElement).style.background = '#fff' }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
                        <div style={{ width: '30px', height: '30px', borderRadius: '50%', flexShrink: 0, background: selStudent === i ? '#DDD6FE' : '#F0F0F3', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <span style={{ fontSize: '9px', fontWeight: 700, color: selStudent === i ? '#5B2BDB' : '#68707C' }}>{s.initials}</span>
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <p style={{ fontSize: '12px', fontWeight: 500, color: '#111318' }}>{s.name}</p>
                          <p style={{ fontSize: '10px', color: '#9299A3' }}>{s.concern}</p>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <p style={{ fontSize: '13px', fontWeight: 700, color: '#111318', letterSpacing: '-0.02em' }}>{s.score}</p>
                          <p style={{ fontSize: '9.5px', color: s.level === 'high' ? '#5B2BDB' : '#9299A3', fontWeight: 500 }}>{s.action}</p>
                        </div>
                      </div>
                      {selStudent === i && (
                        <div style={{ marginTop: '8px', paddingTop: '8px', borderTop: '1px solid #DDD6FE', display: 'flex', alignItems: 'center', gap: '8px', animation: 'fadeSlideIn .2s ease' }}>
                          <div style={{ width: '22px', height: '22px', borderRadius: '6px', background: 'rgba(109,74,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <Target size={11} color="#5B2BDB" />
                          </div>
                          <span style={{ fontSize: '11.5px', fontWeight: 600, color: '#5B2BDB' }}>
                            {s.level === 'high' ? 'Targeted Practice' : s.level === 'medium' ? 'Early diagnostic review' : 'Hard question drill'}
                          </span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Section 01: See Every Student ───────────────────────────────────────────

const allStudents = [
  { name: 'Aarav Mehta', initials: 'AM', score: 1280, trend: [1080,1140,1200,1240,1280], risk: 'High', gap: 'Problem Solving', last: '3 days ago' },
  { name: 'Riya Shah', initials: 'RS', score: 1190, trend: [1100,1130,1160,1180,1190], risk: 'Medium', gap: 'Reading & Writing', last: '1 day ago' },
  { name: 'Kabir Rao', initials: 'KR', score: 1380, trend: [1240,1280,1320,1360,1380], risk: 'Low', gap: 'Hard Questions', last: '5 days ago' },
  { name: 'Meera Patel', initials: 'MP', score: 1210, trend: [1120,1150,1180,1200,1210], risk: 'High', gap: 'Advanced Math', last: '2 days ago' },
  { name: 'Arjun Nair', initials: 'AN', score: 1450, trend: [1300,1340,1380,1420,1450], risk: 'Low', gap: '—', last: '4 days ago' },
]

function SeeEveryStudent() {
  const [selRow, setSelRow] = useState(1)
  const filters = ['Cohort', 'Grade', 'Score', 'Risk', 'Progress']

  const snapshot = [
    { label: 'Average Score', value: '1,326', purple: true },
    { label: 'Students Improving', value: '287', purple: true },
    { label: 'Students At Risk', value: '34' },
    { label: 'Students Plateauing', value: '41' },
  ]

  return (
    <section style={{ padding: '120px 28px', background: '#FAF9FC' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <FadeSection>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'flex-start', marginBottom: '56px' }} className="two-col-grid">
            <div>
              <Label n="01 / 04">See Every Student</Label>
              <SH style={{ marginBottom: '20px' }}>
                One institution.<br />Every student.<br />
                <span style={{ color: '#5B2BDB' }}>One view.</span>
              </SH>
              <Body>
                Give academic teams a centralized view of student performance without having to piece together information across tests, spreadsheets and reports.
              </Body>
            </div>
            <div />
          </div>
        </FadeSection>

        <FadeSection delay={80}>
          <div style={{ background: '#fff', border: '1px solid #E8E7EC', borderRadius: '20px', overflow: 'hidden' }}>
            {/* Filter bar */}
            <div style={{ padding: '14px 20px', borderBottom: '1px solid #E8E7EC', display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <p style={{ fontSize: '11px', fontWeight: 600, color: '#111318', marginRight: '4px' }}>Student Overview</p>
              {filters.map(f => (
                <button key={f} style={{ padding: '5px 12px', border: '1px solid #E8E7EC', borderRadius: '100px', fontSize: '11.5px', color: '#68707C', background: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', transition: 'border-color .15s' }}
                  onMouseEnter={e => (e.currentTarget.style.borderColor = '#9299A3')}
                  onMouseLeave={e => (e.currentTarget.style.borderColor = '#E8E7EC')}
                >{f} <ChevronDown size={10} /></button>
              ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 220px' }} className="dash-inner-grid">
              {/* Table */}
              <div style={{ borderRight: '1px solid #E8E7EC' }}>
                {/* Headers */}
                <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 80px 80px 80px 120px 100px', gap: '0', padding: '10px 20px', borderBottom: '1px solid #E8E7EC', background: '#FAFAFA' }}>
                  {['Student', 'Score', 'Trend', 'Risk', 'Primary Gap', 'Last Assessment'].map(h => (
                    <p key={h} style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.08em', color: '#9299A3', textTransform: 'uppercase' }}>{h}</p>
                  ))}
                </div>
                {allStudents.map((s, i) => (
                  <div key={s.name} onClick={() => setSelRow(i)}
                    style={{ display: 'grid', gridTemplateColumns: '1.4fr 80px 80px 80px 120px 100px', gap: '0', padding: '11px 20px', borderBottom: '1px solid #F5F5F7', background: selRow === i ? '#F3F0FF' : 'transparent', cursor: 'pointer', transition: 'background .15s', alignItems: 'center' }}
                    onMouseEnter={e => { if (selRow !== i) (e.currentTarget as HTMLElement).style.background = '#FAFAFA' }}
                    onMouseLeave={e => { if (selRow !== i) (e.currentTarget as HTMLElement).style.background = 'transparent' }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: selRow === i ? '#DDD6FE' : '#F0F0F3', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <span style={{ fontSize: '8.5px', fontWeight: 700, color: selRow === i ? '#5B2BDB' : '#68707C' }}>{s.initials}</span>
                      </div>
                      <span style={{ fontSize: '12px', fontWeight: 500, color: '#111318' }}>{s.name}</span>
                    </div>
                    <span style={{ fontSize: '13px', fontWeight: 700, color: '#111318', letterSpacing: '-0.02em' }}>{s.score}</span>
                    <Sparkline data={s.trend} color={selRow === i ? '#5B2BDB' : '#C8CBD0'} />
                    <span style={{ fontSize: '11px', fontWeight: 600, color: s.risk === 'High' ? '#5B2BDB' : s.risk === 'Medium' ? '#9B8AFB' : '#9299A3' }}>{s.risk}</span>
                    <span style={{ fontSize: '11px', color: '#68707C' }}>{s.gap}</span>
                    <span style={{ fontSize: '11px', color: '#9299A3' }}>{s.last}</span>
                  </div>
                ))}
              </div>

              {/* Snapshot */}
              <div style={{ padding: '20px' }}>
                <p style={{ fontSize: '9.5px', fontWeight: 700, letterSpacing: '0.1em', color: '#9299A3', textTransform: 'uppercase', marginBottom: '16px' }}>Program Snapshot</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {snapshot.map(s => (
                    <div key={s.label} style={{ padding: '12px 14px', border: '1px solid #E8E7EC', borderRadius: '12px' }}>
                      <p style={{ fontSize: '9px', fontWeight: 600, color: '#9299A3', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '4px' }}>{s.label}</p>
                      <p style={{ fontSize: '22px', fontWeight: 700, color: s.purple ? '#5B2BDB' : '#111318', letterSpacing: '-0.04em' }}>{s.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </FadeSection>
      </div>
    </section>
  )
}

// ─── Section 02: Identify Weak Students Early ─────────────────────────────────

function EarlyIntervention() {
  const [visStep, setVisStep] = useState(-1)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        [0, 1, 2, 3, 4].forEach(i => setTimeout(() => setVisStep(i), i * 300))
      }
    }, { threshold: 0.2 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  const steps = [
    { label: 'Diagnostic', desc: 'Student completes assessment' },
    { label: 'Early Signal', desc: 'Noesis detects subdomain weakness', purple: true },
    { label: 'Teacher Intervention', desc: 'Action surfaced to educator' },
    { label: 'Targeted Practice', desc: 'Student assigned specific drill' },
    { label: 'Reassessment', desc: 'Progress measured' },
  ]

  return (
    <section style={{ padding: '120px 28px', background: '#fff' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <FadeSection>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'flex-start' }} className="two-col-grid">

            <div>
              <Label n="02 / 04">Early Intervention</Label>
              <SH style={{ marginBottom: '20px' }}>
                Find the students<br />who need help <span style={{ color: '#5B2BDB' }}>early.</span>
              </SH>
              <Body>
                Weak students should not be discovered after multiple assessments. Noesis helps institutions identify students who require attention earlier in the preparation journey.
              </Body>

              {/* Timeline */}
              <div ref={ref} style={{ marginTop: '40px', display: 'flex', flexDirection: 'column', gap: '0' }}>
                {steps.map((s, i) => (
                  <div key={s.label} style={{ display: 'flex', gap: '14px', alignItems: 'flex-start', opacity: visStep >= i ? 1 : 0, transform: visStep >= i ? 'translateY(0)' : 'translateY(12px)', transition: 'opacity .4s ease, transform .4s ease' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
                      <div style={{ width: '28px', height: '28px', borderRadius: '50%', border: `1.5px solid ${s.purple ? '#5B2BDB' : '#E8E7EC'}`, background: s.purple ? '#5B2BDB' : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <span style={{ fontSize: '10px', fontWeight: 700, color: s.purple ? '#fff' : '#9299A3' }}>{i + 1}</span>
                      </div>
                      {i < steps.length - 1 && <div style={{ width: '1.5px', height: '28px', background: i < 1 ? '#DDD6FE' : '#E8E7EC' }} />}
                    </div>
                    <div style={{ paddingBottom: i < steps.length - 1 ? '0' : '0', paddingTop: '4px' }}>
                      <p style={{ fontSize: '13px', fontWeight: 600, color: s.purple ? '#5B2BDB' : '#111318', marginBottom: '1px' }}>{s.label}</p>
                      <p style={{ fontSize: '11.5px', color: '#9299A3', marginBottom: '14px' }}>{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Risk card */}
            <div style={{ paddingTop: '60px' }}>
              <div style={{ background: '#fff', border: '1px solid #E8E7EC', borderRadius: '18px', overflow: 'hidden', boxShadow: '0 4px 32px rgba(17,19,24,0.06)' }}>
                <div style={{ padding: '14px 18px', background: '#F3F0FF', borderBottom: '1px solid #DDD6FE', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#5B2BDB', boxShadow: '0 0 0 2.5px rgba(109,74,255,.2)', flexShrink: 0 }} />
                  <p style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.09em', color: '#5B2BDB', textTransform: 'uppercase' }}>Early Risk Detected</p>
                </div>
                <div style={{ padding: '20px 20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#DDD6FE', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <span style={{ fontSize: '11px', fontWeight: 700, color: '#5B2BDB' }}>AM</span>
                    </div>
                    <div>
                      <p style={{ fontSize: '14px', fontWeight: 600, color: '#111318' }}>Aarav Mehta</p>
                      <p style={{ fontSize: '11px', color: '#9299A3' }}>Detected after Assessment 2</p>
                    </div>
                  </div>

                  {[{ label: 'Risk Level', val: 'High', purple: true }, { label: 'Primary Area', val: 'Problem Solving' }, { label: 'Mastery', val: '52% — below threshold' }, { label: 'Sessions flagged', val: '3 consecutive' }].map(r => (
                    <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #F5F5F7' }}>
                      <span style={{ fontSize: '12px', color: '#9299A3' }}>{r.label}</span>
                      <span style={{ fontSize: '12px', fontWeight: 600, color: (r as any).purple ? '#5B2BDB' : '#111318' }}>{r.val}</span>
                    </div>
                  ))}

                  <div style={{ marginTop: '16px', padding: '12px 14px', background: '#F3F0FF', border: '1px solid #DDD6FE', borderRadius: '11px', marginBottom: '14px' }}>
                    <p style={{ fontSize: '9px', fontWeight: 700, color: '#9299A3', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px' }}>Recommended Action</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                      <Target size={12} color="#5B2BDB" />
                      <span style={{ fontSize: '12.5px', fontWeight: 600, color: '#111318' }}>Targeted Practice</span>
                    </div>
                  </div>

                  <button style={{ width: '100%', padding: '10px', background: '#111318', color: '#fff', border: 'none', borderRadius: '10px', fontSize: '12.5px', fontWeight: 500, cursor: 'pointer', transition: 'background .18s' }}
                    onMouseEnter={e => (e.currentTarget.style.background = '#5B2BDB')}
                    onMouseLeave={e => (e.currentTarget.style.background = '#111318')}
                  >View student →</button>
                </div>
              </div>
            </div>
          </div>
        </FadeSection>
      </div>
    </section>
  )
}

// ─── Section 03: Teacher Action ───────────────────────────────────────────────

const actionCategories = [
  { label: '12 students', sub: 'Need intervention', count: 12, Icon: AlertTriangle,
    students: [{ name: 'Aarav Mehta', pattern: 'Problem Solving gap', freq: 18, action: 'Targeted practice' }, { name: 'Meera Patel', pattern: 'Advanced Math gap', freq: 14, action: 'Concept reinforcement' }] },
  { label: '8 students', sub: 'Repeating mistake patterns', count: 8, Icon: Brain,
    students: [{ name: 'Aarav Mehta', pattern: 'Inference errors', freq: 18, action: 'Targeted inference practice' }, { name: 'Meera Patel', pattern: 'Time-pressure errors', freq: 12, action: 'Timed practice' }] },
  { label: '5 students', sub: 'Plateauing above 1400', count: 5, Icon: TrendingUp,
    students: [{ name: 'Kabir Rao', pattern: 'Hard question avoidance', freq: 9, action: 'Hard question drill' }] },
  { label: '14 students', sub: 'Ready for hard question mastery', count: 14, Icon: CheckCircle2,
    students: [{ name: 'Arjun Nair', pattern: 'Consistent accuracy', freq: 0, action: 'Advance to Level 5 practice' }] },
]

type TeacherStudent = {
  name: string
  initials: string
  score: number
  section: string
  focus: string
  trend: number[]
  status: 'top' | 'improve'
  plan: string
}

const teacherStudents: TeacherStudent[] = [
  {
    name: 'Arjun Nair',
    initials: 'AN',
    score: 1450,
    section: 'Math',
    focus: 'Strong Algebra accuracy',
    trend: [1300, 1340, 1380, 1420, 1450],
    status: 'top',
    plan: 'Hard-question mastery',
  },
  {
    name: 'Kabir Rao',
    initials: 'KR',
    score: 1380,
    section: 'Reading & Writing',
    focus: 'Strong comprehension trend',
    trend: [1240, 1280, 1320, 1360, 1380],
    status: 'top',
    plan: 'Advanced passage practice',
  },
  {
    name: 'Aarav Mehta',
    initials: 'AM',
    score: 1280,
    section: 'Math',
    focus: 'Problem Solving gap',
    trend: [1080, 1140, 1200, 1240, 1280],
    status: 'improve',
    plan: 'Targeted Problem Solving practice',
  },
  {
    name: 'Meera Patel',
    initials: 'MP',
    score: 1210,
    section: 'Math',
    focus: 'Advanced Math gap',
    trend: [1120, 1150, 1180, 1200, 1210],
    status: 'improve',
    plan: 'Concept reinforcement',
  },
  {
    name: 'Riya Shah',
    initials: 'RS',
    score: 1190,
    section: 'Reading & Writing',
    focus: 'Craft and Structure errors',
    trend: [1100, 1130, 1160, 1180, 1190],
    status: 'improve',
    plan: 'Inference and evidence drill',
  },
]

function TeacherStudentRow({ student }: { student: TeacherStudent }) {
  const isTop = student.status === 'top'

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '1.2fr 84px 1fr 110px',
        gap: '12px',
        alignItems: 'center',
        padding: '13px 18px',
        borderBottom: '1px solid #F5F5F7',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '9px', minWidth: 0 }}>
        <div
          style={{
            width: '30px',
            height: '30px',
            borderRadius: '50%',
            background: isTop ? '#F3F0FF' : '#F7F7F9',
            border: `1px solid ${isTop ? '#DDD6FE' : '#E8E7EC'}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <span
            style={{
              fontSize: '9px',
              fontWeight: 700,
              color: isTop ? '#5B2BDB' : '#68707C',
            }}
          >
            {student.initials}
          </span>
        </div>

        <div style={{ minWidth: 0 }}>
          <p
            style={{
              fontSize: '12px',
              fontWeight: 600,
              color: '#111318',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {student.name}
          </p>

          <p
            style={{
              fontSize: '10px',
              color: '#9299A3',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {student.section} · {student.focus}
          </p>
        </div>
      </div>

      <div>
        <p
          style={{
            fontSize: '16px',
            fontWeight: 700,
            color: isTop ? '#5B2BDB' : '#111318',
            letterSpacing: '-0.03em',
          }}
        >
          {student.score}
        </p>

        <p style={{ fontSize: '9px', color: '#9299A3' }}>/1600</p>
      </div>

      <Sparkline
        data={student.trend}
        color={isTop ? '#5B2BDB' : '#C8CBD0'}
      />

      <span
        style={{
          fontSize: '10.5px',
          fontWeight: 600,
          color: isTop ? '#5B2BDB' : '#68707C',
          lineHeight: 1.35,
        }}
      >
        {student.plan}
      </span>
    </div>
  )
}

function TeacherAction() {
  const [activeTab, setActiveTab] = useState<'top' | 'improve'>('improve')

  const topStudents = teacherStudents.filter(
    (student) => student.status === 'top',
  )

  const studentsToImprove = teacherStudents.filter(
    (student) => student.status === 'improve',
  )

  const visibleStudents =
    activeTab === 'top' ? topStudents : studentsToImprove

  return (
    <section style={{ padding: '120px 28px', background: '#FAF9FC' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <FadeSection>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '80px',
              alignItems: 'flex-start',
            }}
            className="two-col-grid"
          >
            <div>
              <Label n="03 / 04">Teacher Visibility</Label>

              <SH style={{ marginBottom: '20px' }}>
                Give every teacher
                <br />
                a clear <span style={{ color: '#5B2BDB' }}>next move.</span>
              </SH>

              <Body>
                Teachers can see top-performing students and students needing
                improvement, then build a focused plan from their latest
                mock-test performance.
              </Body>

              <div style={{ marginTop: '36px' }}>
                <p
                  style={{
                    fontSize: '9.5px',
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    color: '#9299A3',
                    textTransform: 'uppercase',
                    marginBottom: '10px',
                  }}
                >
                  Teacher View
                </p>

                <div style={{ display: 'flex', gap: '8px', marginBottom: '14px' }}>
                  <button
                    type="button"
                    onClick={() => setActiveTab('top')}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '7px',
                      padding: '9px 13px',
                      border: `1px solid ${
                        activeTab === 'top' ? '#DDD6FE' : '#E8E7EC'
                      }`,
                      borderRadius: '10px',
                      background: activeTab === 'top' ? '#F3F0FF' : '#fff',
                      color: activeTab === 'top' ? '#5B2BDB' : '#68707C',
                      fontSize: '11.5px',
                      fontWeight: activeTab === 'top' ? 600 : 500,
                      cursor: 'pointer',
                    }}
                  >
                    Top Students
                    <span
                      style={{
                        minWidth: '20px',
                        height: '20px',
                        padding: '0 5px',
                        borderRadius: '100px',
                        background:
                          activeTab === 'top' ? '#DDD6FE' : '#F7F7F9',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '10px',
                        fontWeight: 700,
                      }}
                    >
                      {topStudents.length}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('improve')}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '7px',
                      padding: '9px 13px',
                      border: `1px solid ${
                        activeTab === 'improve' ? '#DDD6FE' : '#E8E7EC'
                      }`,
                      borderRadius: '10px',
                      background:
                        activeTab === 'improve' ? '#F3F0FF' : '#fff',
                      color:
                        activeTab === 'improve' ? '#5B2BDB' : '#68707C',
                      fontSize: '11.5px',
                      fontWeight: activeTab === 'improve' ? 600 : 500,
                      cursor: 'pointer',
                    }}
                  >
                    Need Improvement
                    <span
                      style={{
                        minWidth: '20px',
                        height: '20px',
                        padding: '0 5px',
                        borderRadius: '100px',
                        background:
                          activeTab === 'improve' ? '#DDD6FE' : '#F7F7F9',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '10px',
                        fontWeight: 700,
                      }}
                    >
                      {studentsToImprove.length}
                    </span>
                  </button>
                </div>

                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                  }}
                >
                  {visibleStudents.map((student) => (
                    <TeacherStudentRow
                      key={student.name}
                      student={student}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div style={{ paddingTop: '56px' }}>
              <div
                style={{
                  background: '#fff',
                  border: '1px solid #E8E7EC',
                  borderRadius: '18px',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    padding: '14px 18px',
                    borderBottom: '1px solid #E8E7EC',
                    background:
                      activeTab === 'top' ? '#F3F0FF' : '#FAFAFA',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  {activeTab === 'top' ? (
                    <TrendingUp size={14} color="#5B2BDB" />
                  ) : (
                    <AlertTriangle size={14} color="#5B2BDB" />
                  )}

                  <p
                    style={{
                      fontSize: '11px',
                      fontWeight: 600,
                      color: '#111318',
                    }}
                  >
                    {activeTab === 'top'
                      ? 'Students ready for advanced work'
                      : 'Students requiring an intervention plan'}
                  </p>
                </div>

                <div
                  style={{
                    padding: '18px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                  }}
                >
                  {[
                    activeTab === 'top'
                      ? ['Review', 'Identify students ready for harder questions.']
                      : ['Review', 'Open the latest domain and subdomain results.'],

                    activeTab === 'top'
                      ? ['Assign', 'Give advanced Math and Reading practice.']
                      : ['Assign', 'Create targeted practice for the main weakness.'],

                    activeTab === 'top'
                      ? ['Track', 'Compare the next mock-test score trend.']
                      : ['Reassess', 'Use the next mock test to measure improvement.'],
                  ].map(([label, description]) => (
                    <div
                      key={label}
                      style={{
                        display: 'flex',
                        gap: '10px',
                        padding: '10px 12px',
                        border: '1px solid #E8E7EC',
                        borderRadius: '10px',
                        background: '#FAFAFA',
                      }}
                    >
                      <span
                        style={{
                          fontSize: '10px',
                          fontWeight: 700,
                          color: '#5B2BDB',
                          minWidth: '44px',
                        }}
                      >
                        {label}
                      </span>

                      <span
                        style={{
                          fontSize: '11px',
                          color: '#68707C',
                          lineHeight: 1.45,
                        }}
                      >
                        {description}
                      </span>
                    </div>
                  ))}

                  <button
                    type="button"
                    style={{
                      marginTop: '2px',
                      width: '100%',
                      padding: '10px',
                      background: '#111318',
                      color: '#fff',
                      border: 'none',
                      borderRadius: '10px',
                      fontSize: '12px',
                      fontWeight: 600,
                      cursor: 'pointer',
                      transition: 'background .18s',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = '#5B2BDB'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = '#111318'
                    }}
                  >
                    {activeTab === 'top'
                      ? 'Plan advanced practice →'
                      : 'Plan student interventions →'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </FadeSection>
      </div>
    </section>
  )
}

// ─── Section 04: Measure Program Improvement ──────────────────────────────────

function MeasureImprovement() {
  const [chartAnim, setChartAnim] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setChartAnim(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 },
    )

    if (ref.current) observer.observe(ref.current)

    return () => observer.disconnect()
  }, [])

  const metrics = [
    {
      label: 'Latest Total Score',
      value: '1,280',
      sub: 'Across latest mock test',
      purple: true,
    },
    {
      label: 'Reading & Writing',
      value: '680',
      sub: '+120 points since Mock 1',
      purple: true,
    },
    {
      label: 'Math',
      value: '600',
      sub: '+80 points since Mock 1',
      purple: false,
    },
    {
      label: 'Score Improvement',
      value: '+200',
      sub: 'Total points gained',
      purple: true,
    },
  ]

  return (
    <section style={{ padding: '120px 28px', background: '#fff' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <FadeSection>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '80px',
              alignItems: 'flex-start',
            }}
            className="two-col-grid"
          >
            <div>
              <Label n="04 / 04">Systemic Score Improvement</Label>

              <SH style={{ marginBottom: '20px' }}>
                Don't just track students.
                <br />
                <span style={{ color: '#5B2BDB' }}>
                  Track every mock test.
                </span>
              </SH>

              <Body>
                Follow score movement across mock-test attempts and see whether
                Reading & Writing, Math, and total performance are improving.
              </Body>

              <div
                style={{
                  marginTop: '36px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                }}
              >
                {metrics.map((metric) => (
                  <div
                    key={metric.label}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '16px',
                      padding: '12px 16px',
                      border: '1px solid #E8E7EC',
                      borderRadius: '12px',
                      background: '#FAFAFA',
                    }}
                  >
                    <div>
                      <p
                        style={{
                          fontSize: '10px',
                          fontWeight: 600,
                          color: '#9299A3',
                          marginBottom: '2px',
                        }}
                      >
                        {metric.label}
                      </p>

                      <p style={{ fontSize: '11px', color: '#9299A3' }}>
                        {metric.sub}
                      </p>
                    </div>

                    <p
                      style={{
                        fontSize: '20px',
                        fontWeight: 700,
                        color: metric.purple ? '#5B2BDB' : '#111318',
                        letterSpacing: '-0.03em',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div ref={ref}>
              <div
                style={{
                  background: '#fff',
                  border: '1px solid #E8E7EC',
                  borderRadius: '18px',
                  padding: '22px',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    gap: '12px',
                    marginBottom: '12px',
                  }}
                >
                  <div>
                    <p
                      style={{
                        fontSize: '11px',
                        fontWeight: 600,
                        color: '#111318',
                        marginBottom: '3px',
                      }}
                    >
                      Mock Test Progress
                    </p>

                    <p style={{ fontSize: '10.5px', color: '#9299A3' }}>
                      All students average
                    </p>
                  </div>

                  <div
                    style={{
                      padding: '7px 10px',
                      background: '#F3F0FF',
                      border: '1px solid #DDD6FE',
                      borderRadius: '9px',
                      textAlign: 'right',
                    }}
                  >
                    <p
                      style={{
                        fontSize: '8px',
                        color: '#9299A3',
                        textTransform: 'uppercase',
                        letterSpacing: '0.07em',
                        marginBottom: '2px',
                      }}
                    >
                      Latest total
                    </p>

                    <p
                      style={{
                        fontSize: '16px',
                        fontWeight: 700,
                        color: '#5B2BDB',
                      }}
                    >
                      1,280
                    </p>
                  </div>
                </div>

                <ImprovementChart animated={chartAnim} />

                <div
                  style={{
                    marginTop: '14px',
                    padding: '11px 13px',
                    background: '#F3F0FF',
                    border: '1px solid #DDD6FE',
                    borderRadius: '10px',
                  }}
                >
                  <p
                    style={{
                      fontSize: '10.5px',
                      lineHeight: 1.5,
                      color: '#68707C',
                    }}
                  >
                    Compare every mock-test attempt to identify score growth,
                    plateaus, and areas that still need intervention.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </FadeSection>
      </div>
    </section>
  )
}

// ─── Program Health ────────────────────────────────────────────────────────────

function ProgramHealth() {
  const areas = [
    { label: 'Student Performance', q: 'How are students performing?', Icon: BarChart2 },
    { label: 'Intervention', q: 'Who needs attention?', Icon: AlertTriangle },
    { label: 'Teacher Action', q: 'Where should teachers focus?', Icon: Users },
    { label: 'Program Outcomes', q: 'Is the program improving?', Icon: TrendingUp },
  ]

  return (
    <section style={{ padding: '120px 28px', background: '#FAF9FC' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <FadeSection>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <h2 style={{ fontSize: 'clamp(34px,3.8vw,50px)', fontWeight: 700, letterSpacing: '-0.032em', lineHeight: 1.04, color: '#111318' }}>
              What is happening<br />
              <span style={{ color: '#9299A3' }}>across your SAT program?</span>
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '0', position: 'relative' }} className="four-col-grid-border">
            {/* Connecting line */}
            <div style={{ position: 'absolute', top: '36px', left: 'calc(12.5%)', right: 'calc(12.5%)', height: '1px', background: 'linear-gradient(to right, #E8E7EC, #DDD6FE, #5B2BDB, #DDD6FE, #E8E7EC)', pointerEvents: 'none', zIndex: 0 }} className="connecting-line" />

            {areas.map(({ label, q, Icon }, i) => {
              const [hov, setHov] = useState(false)
              return (
                <div key={label} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
                  style={{ padding: '32px 24px', textAlign: 'center', position: 'relative', zIndex: 1 }}
                >
                  <div style={{
                    width: '56px', height: '56px', borderRadius: '50%', margin: '0 auto 20px',
                    border: `1.5px solid ${hov ? '#DDD6FE' : '#E8E7EC'}`,
                    background: hov ? '#F3F0FF' : '#fff',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    boxShadow: hov ? '0 0 0 4px rgba(109,74,255,0.07)' : 'none',
                    transition: 'all .2s',
                  }}>
                    <Icon size={20} color={hov ? '#5B2BDB' : '#9299A3'} strokeWidth={1.5} />
                  </div>
                  <p style={{ fontSize: '13px', fontWeight: 700, color: hov ? '#5B2BDB' : '#111318', letterSpacing: '-0.01em', marginBottom: '6px', transition: 'color .2s' }}>{label}</p>
                  <p style={{ fontSize: '12px', color: '#9299A3', lineHeight: 1.55 }}>{q}</p>
                </div>
              )
            })}
          </div>
        </FadeSection>
      </div>
    </section>
  )
}

// ─── Parent Involvement ────────────────────────────────────────────────────────

function ParentSection() {
  return (
    <section style={{ padding: '120px 28px', background: '#fff' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <FadeSection>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }} className="two-col-grid">

            <div>
              <Label>Parent Visibility</Label>
              <SH style={{ marginBottom: '20px' }}>
                Keep parents in the loop<br />without adding work<br />
                <span style={{ color: '#5B2BDB' }}>for your team.</span>
              </SH>
              <Body>
                Give parents a simple view of their student's progress, areas for improvement and preparation journey.
              </Body>
              <div style={{ marginTop: '28px', display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 16px', border: '1px solid #DDD6FE', borderRadius: '12px', background: '#F3F0FF', maxWidth: '340px' }}>
                <Bell size={14} color="#5B2BDB" />
                <span style={{ fontSize: '12.5px', fontWeight: 500, color: '#111318' }}>Parent notified automatically after each assessment</span>
              </div>
            </div>

            {/* Parent report card */}
            <div>
              <div style={{ background: '#fff', border: '1px solid #E8E7EC', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 4px 32px rgba(17,19,24,0.06)' }}>
                <div style={{ padding: '18px 22px', borderBottom: '1px solid #E8E7EC', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <p style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.1em', color: '#9299A3', textTransform: 'uppercase', marginBottom: '3px' }}>SAT Preparation Update</p>
                    <p style={{ fontSize: '16px', fontWeight: 700, color: '#111318', letterSpacing: '-0.02em' }}>Aarav Mehta</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ fontSize: '26px', fontWeight: 700, color: '#111318', letterSpacing: '-0.04em' }}>1280</p>
                    <p style={{ fontSize: '11px', fontWeight: 600, color: '#5B2BDB' }}>+80 pts</p>
                  </div>
                </div>

                <div style={{ padding: '18px 22px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div>
                    <p style={{ fontSize: '9px', fontWeight: 700, color: '#9299A3', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>Strengths</p>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {['Algebra', 'Geometry'].map(s => (
                        <span key={s} style={{ padding: '4px 12px', background: '#F7F7F9', border: '1px solid #E8E7EC', borderRadius: '100px', fontSize: '12px', fontWeight: 500, color: '#111318' }}>{s}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p style={{ fontSize: '9px', fontWeight: 700, color: '#9299A3', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>Focus Areas</p>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {['Problem Solving', 'Hard Questions'].map(s => (
                        <span key={s} style={{ padding: '4px 12px', background: '#F3F0FF', border: '1px solid #DDD6FE', borderRadius: '100px', fontSize: '12px', fontWeight: 500, color: '#5B2BDB' }}>{s}</span>
                      ))}
                    </div>
                  </div>
                  <div style={{ padding: '14px 16px', background: '#111318', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Target size={13} color="#5B2BDB" />
                    <div>
                      <p style={{ fontSize: '9px', fontWeight: 700, color: 'rgba(255,255,255,.4)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '2px' }}>Next Step</p>
                      <p style={{ fontSize: '13px', fontWeight: 600, color: '#fff' }}>Targeted Problem Solving Practice</p>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 12px', border: '1px solid #DDD6FE', borderRadius: '10px', background: '#F3F0FF' }}>
                    <Bell size={11} color="#5B2BDB" />
                    <span style={{ fontSize: '11.5px', fontWeight: 500, color: '#5B2BDB' }}>Parent notified</span>
                    <span style={{ fontSize: '11px', color: '#9299A3', marginLeft: 'auto' }}>Just now</span>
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

// ─── Institutional Operations ─────────────────────────────────────────────────

function InstitutionalOps() {
  const cards = [
    { Icon: Users, label: 'Centralized Visibility', desc: 'Bring student performance into one institutional view.' },
    { Icon: Bell, label: 'Parent Communication', desc: 'Keep families informed through dashboards and notifications.' },
    { Icon: CheckCircle2, label: 'Easy Data Migration', desc: 'Move existing data into the platform with minimal disruption.' },
  ]

  return (
    <section style={{ padding: '0 28px 120px', background: '#fff' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', borderTop: '1px solid #E8E7EC', paddingTop: '80px' }}>
        <FadeSection>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2 style={{ fontSize: 'clamp(28px,3vw,40px)', fontWeight: 700, letterSpacing: '-0.028em', lineHeight: 1.06, color: '#111318' }}>
              Less administration.<br />
              <span style={{ color: '#9299A3' }}>More attention where it matters.</span>
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '12px' }} className="three-col-grid">
            {cards.map(({ Icon, label, desc }) => {
              const [hov, setHov] = useState(false)
              return (
                <div key={label} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
                  style={{ padding: '28px 24px', background: '#fff', border: `1px solid ${hov ? '#DDD6FE' : '#E8E7EC'}`, borderRadius: '18px', transform: hov ? 'translateY(-3px)' : 'none', boxShadow: hov ? '0 10px 36px rgba(109,74,255,0.08)' : '0 1px 4px rgba(17,19,24,0.02)', transition: 'all .2s cubic-bezier(0.22,1,0.36,1)', cursor: 'default' }}
                >
                  <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: hov ? 'rgba(109,74,255,0.1)' : '#F7F7F9', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '18px', transition: 'background .2s' }}>
                    <Icon size={16} color={hov ? '#5B2BDB' : '#9299A3'} strokeWidth={1.5} />
                  </div>
                  <h3 style={{ fontSize: '15px', fontWeight: 600, color: '#111318', letterSpacing: '-0.02em', marginBottom: '8px' }}>{label}</h3>
                  <p style={{ fontSize: '13.5px', lineHeight: 1.62, color: '#68707C' }}>{desc}</p>
                </div>
              )
            })}
          </div>
        </FadeSection>
      </div>
    </section>
  )
}

// ─── Differentiation statement ────────────────────────────────────────────────

function DiffStatement() {
  return (
    <section style={{ padding: '120px 28px', background: '#FAF9FC', textAlign: 'center' }}>
      <div style={{ maxWidth: '700px', margin: '0 auto' }}>
        <FadeSection>
          <p style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.12em', color: '#5B2BDB', textTransform: 'uppercase', marginBottom: '52px' }}>The Institutional Difference</p>
          <h2 style={{ fontSize: 'clamp(38px,5vw,60px)', fontWeight: 700, letterSpacing: '-0.034em', lineHeight: 1.02, color: '#111318', marginBottom: '12px' }}>
            Most platforms help you<br />
            <span style={{ color: '#C8CBD0' }}>run SAT preparation.</span>
          </h2>
          <div style={{ width: '40px', height: '1px', background: '#E8E7EC', margin: '44px auto' }} />
          <h2 style={{ fontSize: 'clamp(38px,5vw,60px)', fontWeight: 700, letterSpacing: '-0.034em', lineHeight: 1.02, color: '#111318', marginBottom: '36px' }}>
            Noesis helps you<br />
            <span style={{ color: '#5B2BDB' }}>improve it.</span>
          </h2>
          <p style={{ fontSize: '17px', lineHeight: 1.8, color: '#68707C' }}>
            See the students.&nbsp;
            Understand the problems.&nbsp;
            Act earlier.&nbsp;
            Measure the outcome.
          </p>
        </FadeSection>
      </div>
    </section>
  )
}

// ─── Final CTA ────────────────────────────────────────────────────────────────

function InstitutionsCTA() {
  const [hov, setHov] = useState(false)
   const [demoOpen, setDemoOpen] = useState(false)
  return (
    <section style={{ padding: '0 28px 100px' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', background: '#111318', borderRadius: '24px', padding: 'clamp(64px,8vw,96px) 48px', textAlign: 'center' }}>
        <div style={{ width: '44px', height: '44px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 28px' }}>
          <LogoMark size={20} color="rgba(255,255,255,0.6)" />
        </div>
        <h2 style={{ fontSize: 'clamp(30px,4vw,50px)', fontWeight: 700, letterSpacing: '-0.032em', lineHeight: 1.04, color: '#fff', maxWidth: '520px', margin: '0 auto 18px' }}>
          Know what is happening across your SAT program.
        </h2>
        <p style={{ fontSize: '16px', lineHeight: 1.68, color: 'rgba(255,255,255,0.45)', maxWidth: '460px', margin: '0 auto 36px' }}>
          See how Noesis Bridge gives your institution the visibility and intelligence to improve student outcomes systematically.
        </p>
        <button
          onClick={() => setDemoOpen(true)}
          onMouseEnter={() => setHov(true)}
          onMouseLeave={() => setHov(false)}
          style={{ display: 'inline-flex', alignItems: 'center', gap: hov ? '11px' : '7px', padding: '12px 26px', background: hov ? '#5B2BDB' : '#fff', color: hov ? '#fff' : '#111318', border: 'none', borderRadius: '100px', fontSize: '14px', fontWeight: 500, cursor: 'pointer', transition: 'background .2s, color .2s, gap .15s', marginBottom: '16px' } as React.CSSProperties}
        >Book a Demo <ArrowRight size={14} /></button>
        <div>
          <a href="#" style={{ fontSize: '12.5px', color: 'rgba(255,255,255,0.35)', textDecoration: 'none', transition: 'color .15s' }}
            onMouseEnter={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.7)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.35)')}
          >Explore the Platform →</a>
        </div>
      </div>
      <DemoModal isOpen={demoOpen} onClose={() => setDemoOpen(false)} />
    </section>
  )
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function Institutions() {
  useEffect(() => { window.scrollTo(0, 0) }, [])
  return (
    <div style={{ background: '#fff', minHeight: '100vh' }}>
      <Nav activePage="For Institutions" />
      <main>
        <Hero />
        <HeroDashboard />
        <SeeEveryStudent />
        <EarlyIntervention />
        <TeacherAction />
        <MeasureImprovement />
        <ProgramHealth />
        <ParentSection />
        <InstitutionalOps />
        <DiffStatement />
        <InstitutionsCTA />
      </main>
      <Footer />
    </div>
  )
}
