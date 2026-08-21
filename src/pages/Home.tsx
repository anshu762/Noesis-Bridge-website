import { useState, useEffect, useRef } from 'react'
import {
  Target, Brain, TrendingUp, BarChart2, ArrowRight, ChevronDown,
  Users, Zap, CheckCircle2, GitBranch, BookOpen,
} from 'lucide-react'
import { Nav, Footer, LogoMark, Sparkline, RadialGauge } from '../components/shared'
import DemoModal from '../components/DemoModel.tsx' 

// ─── Mini bar chart ───────────────────────────────────────────────────────────

function ScoreDistChart() {
  const bins = [
    { count: 4 }, { count: 11 }, { count: 31 }, { count: 68 },
    { count: 82 }, { count: 51 }, { count: 24 },
  ]
  const [anim, setAnim] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setAnim(true) }, { threshold: 0.3 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])
  const max = 82, h = 80
  return (
    <div ref={ref}>
      <svg width="100%" viewBox={`0 0 ${bins.length * 36} ${h + 20}`} preserveAspectRatio="xMidYMid meet" style={{ overflow: 'visible' }}>
        {bins.map((b, i) => {
          const bh = anim ? (b.count / max) * h : 0
          return (
            <g key={i}>
              <rect x={i * 36 + 4} y={h - bh} width={28} height={bh} rx="3"
                fill={b.count === max ? '#5B2BDB' : '#E8E7EC'}
                style={{ transition: `height .7s cubic-bezier(0.22,1,0.36,1) ${i * .06}s, y .7s cubic-bezier(0.22,1,0.36,1) ${i * .06}s` }}
              />
              <text x={i * 36 + 18} y={h + 14} textAnchor="middle" fontSize="7.5" fill="#9299A3" fontFamily="Inter,sans-serif">
                {['900','1000','1100','1200','1300','1400','1500'][i]}
              </text>
            </g>
          )
        })}
        <line x1="0" y1={h} x2={bins.length * 36} y2={h} stroke="#E8E7EC" strokeWidth="1" />
      </svg>
    </div>
  )
}

function SubdomainBreakdown({ mastery }: { mastery: number }) {
  const domains = [
    { label: 'Algebra', val: mastery + 14 },
    { label: 'Problem Solving', val: mastery },
    { label: 'Advanced Math', val: mastery + 20 },
    { label: 'Geometry', val: mastery + 8 },
    { label: 'Reading', val: mastery + 24 },
    { label: 'Writing', val: mastery + 18 },
  ]
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
      {domains.map(d => (
        <div key={d.label} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '10px', color: '#9299A3', minWidth: '90px', whiteSpace: 'nowrap' }}>{d.label}</span>
          <div style={{ flex: 1, height: '4px', background: '#F0F0F3', borderRadius: '2px', overflow: 'hidden' }}>
            <div style={{ height: '100%', borderRadius: '2px', background: d.val < 55 ? '#5B2BDB' : d.val < 70 ? '#9B8AFB' : '#E8E7EC', width: `${Math.min(d.val, 100)}%`, transition: 'width .8s cubic-bezier(0.22,1,0.36,1)' }} />
          </div>
          <span style={{ fontSize: '10px', fontWeight: 600, color: d.val < 55 ? '#5B2BDB' : '#9299A3', minWidth: '28px', textAlign: 'right' }}>{Math.min(d.val, 100)}%</span>
        </div>
      ))}
    </div>
  )
}

// ─── Data ────────────────────────────────────────────────────────────────────

const students = [
  { id: 1, name: 'Aarav Mehta', initials: 'AM', constraint: 'Problem Solving', score: 1280, change: 80, mastery: 52, recommendation: 'Targeted Practice', trend: [1080,1120,1140,1160,1200,1240,1280] },
  { id: 2, name: 'Riya Shah', initials: 'RS', constraint: 'Advanced Math', score: 1410, change: 60, mastery: 68, recommendation: 'Hard Question Drill', trend: [1240,1280,1300,1330,1360,1390,1410] },
  { id: 3, name: 'Kabir Rao', initials: 'KR', constraint: 'Reading & Writing', score: 1160, change: 110, mastery: 41, recommendation: 'Concept Reinforcement', trend: [920,980,1010,1060,1090,1130,1160] },
]

// ─── Stat card ────────────────────────────────────────────────────────────────

function StatCard({ label, value, sub, positive = true }: { label: string; value: string; sub: string; positive?: boolean }) {
  const [hov, setHov] = useState(false)
  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ padding: '18px 20px', border: '1px solid #E8E7EC', borderRadius: '14px', background: '#fff', boxShadow: hov ? '0 6px 24px rgba(17,19,24,0.07)' : '0 1px 4px rgba(17,19,24,0.03)', transform: hov ? 'translateY(-2px)' : 'translateY(0)', transition: 'all .18s ease', cursor: 'default' }}>
      <p style={{ fontSize: '9.5px', fontWeight: 600, letterSpacing: '0.1em', color: '#9299A3', textTransform: 'uppercase', marginBottom: '8px' }}>{label}</p>
      <p style={{ fontSize: '26px', fontWeight: 700, color: '#111318', letterSpacing: '-0.04em', marginBottom: '4px' }}>{value}</p>
      <p style={{ fontSize: '11px', color: positive ? '#5B2BDB' : '#9299A3', fontWeight: 500 }}>{sub}</p>
    </div>
  )
}

// ─── Dashboard ────────────────────────────────────────────────────────────────

function Dashboard() {
  const [sel, setSel] = useState(0)
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold: 0.05 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])
  const s = students[sel]
  return (
    <section style={{ padding: '0 28px 72px' }}>
      <div ref={ref} style={{ maxWidth: '1100px', margin: '0 auto', opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(40px)', transition: 'opacity .8s cubic-bezier(0.22,1,0.36,1), transform .8s cubic-bezier(0.22,1,0.36,1)' }}>
        <div style={{ border: '1px solid #DDDCE8', borderRadius: '22px', overflow: 'hidden', boxShadow: '0 4px 48px rgba(17,19,24,0.08), 0 1px 6px rgba(17,19,24,0.04)' }}>
          <div style={{ padding: '12px 20px', background: '#F7F7F9', borderBottom: '1px solid #E8E7EC', display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ display: 'flex', gap: '6px' }}>
              {['#FF5F57','#FEBC2E','#28C840'].map(c => <span key={c} style={{ width: '10px', height: '10px', borderRadius: '50%', background: c, opacity: .85 }} />)}
            </div>
            <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
              <div style={{ padding: '4px 16px', background: '#EEEEF2', borderRadius: '7px', fontSize: '10.5px', color: '#9299A3', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#5B2BDB', opacity: .7 }} />
                app.noesisbridge.com / students
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', background: '#fff' }} className="dash-layout">
            <div style={{ width: '180px', borderRight: '1px solid #E8E7EC', flexShrink: 0, padding: '20px 0', background: '#FAFAFA' }} className="dash-sidebar">
              <div style={{ padding: '0 14px', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '7px' }}>
                <LogoMark size={18} />
                <span style={{ fontSize: '11.5px', fontWeight: 600, color: '#111318', letterSpacing: '-0.01em' }}>Noesis <span style={{ color: '#5B2BDB' }}>Bridge</span></span>
              </div>
              {[{ label: 'Overview', Icon: BarChart2 }, { label: 'Students', Icon: Users, active: true }, { label: 'Diagnostics', Icon: Brain }, { label: 'Interventions', Icon: Target }].map(({ label, Icon, active }) => (
                <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 10px', margin: '2px 8px', borderRadius: '8px', background: active ? '#F3F0FF' : 'transparent', cursor: 'pointer' }}>
                  <Icon size={13} color={active ? '#5B2BDB' : '#9299A3'} strokeWidth={active ? 2 : 1.5} />
                  <span style={{ fontSize: '12px', fontWeight: active ? 500 : 400, color: active ? '#111318' : '#9299A3' }}>{label}</span>
                </div>
              ))}
              <div style={{ margin: '24px 12px 0', padding: '12px', background: '#fff', border: '1px solid #E8E7EC', borderRadius: '10px' }}>
                <p style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '0.08em', color: '#9299A3', textTransform: 'uppercase', marginBottom: '10px' }}>Score Dist.</p>
                <ScoreDistChart />
              </div>
            </div>
            <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
              <div style={{ padding: '20px 22px 0', borderBottom: '1px solid #E8E7EC' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', flexWrap: 'wrap', gap: '8px' }}>
                  <div>
                    <p style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '0.1em', color: '#9299A3', textTransform: 'uppercase', marginBottom: '3px' }}>Student Intelligence</p>
                    <h2 style={{ fontSize: '17px', fontWeight: 600, letterSpacing: '-0.025em', color: '#111318', margin: 0 }}>Every student. One clear next step.</h2>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 11px', border: '1px solid #E8E7EC', borderRadius: '8px', fontSize: '11.5px', color: '#68707C', cursor: 'pointer' }}>
                    All students <ChevronDown size={11} />
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '0', borderTop: '1px solid #E8E7EC' }}>
                  {[{ label: 'Students', val: '412', sub: '+18 this month', pos: true }, { label: 'Avg. Score', val: '1,326', sub: '+78 pts this cycle', pos: true }, { label: 'At Risk', val: '34', sub: '8.2% of cohort', pos: false }].map((c, i) => (
                    <div key={c.label} style={{ padding: '14px 16px', borderRight: i < 2 ? '1px solid #E8E7EC' : 'none' }}>
                      <p style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '0.09em', color: '#9299A3', textTransform: 'uppercase', marginBottom: '5px' }}>{c.label}</p>
                      <p style={{ fontSize: '22px', fontWeight: 700, color: '#111318', letterSpacing: '-0.04em', marginBottom: '2px' }}>{c.val}</p>
                      <p style={{ fontSize: '10.5px', color: c.pos ? '#5B2BDB' : '#9299A3', fontWeight: 500 }}>{c.sub}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 256px' }} className="dash-inner-grid">
                <div style={{ padding: '18px 20px', borderRight: '1px solid #E8E7EC' }}>
                  <p style={{ fontSize: '11px', fontWeight: 600, color: '#111318', marginBottom: '10px' }}>Students requiring attention</p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    {students.map((st, i) => {
                      const active = sel === i
                      return (
                        <div key={st.id} onClick={() => setSel(i)}
                          style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px', border: `1px solid ${active ? '#DDD6FE' : '#E8E7EC'}`, borderRadius: '11px', background: active ? '#F3F0FF' : '#fff', cursor: 'pointer', transition: 'all .15s ease' }}
                          onMouseEnter={e => { if (!active) (e.currentTarget as HTMLElement).style.background = '#FAFAFA' }}
                          onMouseLeave={e => { if (!active) (e.currentTarget as HTMLElement).style.background = '#fff' }}
                        >
                          <div style={{ width: '32px', height: '32px', borderRadius: '50%', flexShrink: 0, background: active ? '#DDD6FE' : '#F0F0F3', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <span style={{ fontSize: '10px', fontWeight: 600, color: active ? '#5B2BDB' : '#68707C' }}>{st.initials}</span>
                          </div>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <p style={{ fontSize: '12px', fontWeight: 500, color: '#111318', marginBottom: '1px' }}>{st.name}</p>
                            <p style={{ fontSize: '10px', color: '#9299A3' }}>{st.constraint}</p>
                          </div>
                          <div style={{ opacity: 0.8 }}><Sparkline data={st.trend} color={active ? '#5B2BDB' : '#C8CBD0'} /></div>
                          <div style={{ textAlign: 'right', flexShrink: 0 }}>
                            <p style={{ fontSize: '13px', fontWeight: 700, color: '#111318', letterSpacing: '-0.025em' }}>{st.score}</p>
                            <p style={{ fontSize: '10px', color: '#5B2BDB', fontWeight: 600 }}>+{st.change} pts</p>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                  <div style={{ marginTop: '16px', padding: '14px', border: '1px solid #E8E7EC', borderRadius: '12px', background: '#FAFAFA' }}>
                    <p style={{ fontSize: '9.5px', fontWeight: 600, letterSpacing: '0.08em', color: '#9299A3', textTransform: 'uppercase', marginBottom: '10px' }}>Subdomain Breakdown — {s.name}</p>
                    <SubdomainBreakdown mastery={s.mastery} />
                  </div>
                </div>
                <div style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '0' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                    <span style={{ fontSize: '11.5px', fontWeight: 600, color: '#111318' }}>Noesis diagnosis</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#5B2BDB', boxShadow: '0 0 0 2.5px rgba(109,74,255,0.18)', flexShrink: 0 }} />
                      <span style={{ fontSize: '9.5px', color: '#5B2BDB', fontWeight: 500 }}>Live</span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '9px 11px', background: '#FAFAFA', borderRadius: '10px', marginBottom: '16px' }}>
                    <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#DDD6FE', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <span style={{ fontSize: '9.5px', fontWeight: 700, color: '#5B2BDB' }}>{s.initials}</span>
                    </div>
                    <div>
                      <p style={{ fontSize: '11.5px', fontWeight: 600, color: '#111318' }}>{s.name}</p>
                      <p style={{ fontSize: '9.5px', color: '#9299A3' }}>Score {s.score}</p>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px', padding: '14px', border: '1px solid #E8E7EC', borderRadius: '12px' }}>
                    <RadialGauge value={s.mastery} size={68} />
                    <div>
                      <p style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '0.09em', color: '#9299A3', textTransform: 'uppercase', marginBottom: '4px' }}>Mastery</p>
                      <p style={{ fontSize: '12px', fontWeight: 600, color: '#111318', marginBottom: '3px' }}>{s.constraint}</p>
                      <p style={{ fontSize: '10px', color: s.mastery < 55 ? '#5B2BDB' : '#9299A3' }}>{s.mastery < 55 ? 'Below threshold' : s.mastery < 70 ? 'Developing' : 'On track'}</p>
                    </div>
                  </div>
                  <div style={{ padding: '12px 13px', border: '1px solid #DDD6FE', borderRadius: '11px', background: '#F3F0FF', marginBottom: '12px' }}>
                    <p style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '0.09em', color: '#9299A3', textTransform: 'uppercase', marginBottom: '8px' }}>Recommended Action</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                      <div style={{ width: '24px', height: '24px', borderRadius: '7px', background: 'rgba(109,74,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <Target size={12} color="#5B2BDB" />
                      </div>
                      <span style={{ fontSize: '12px', fontWeight: 600, color: '#111318' }}>{s.recommendation}</span>
                    </div>
                  </div>
                  <div style={{ padding: '11px 13px', border: '1px solid #E8E7EC', borderRadius: '11px', marginBottom: '12px' }}>
                    <p style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '0.09em', color: '#9299A3', textTransform: 'uppercase', marginBottom: '8px' }}>Score Trajectory</p>
                    <Sparkline data={s.trend} color="#5B2BDB" />
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4px' }}>
                      <span style={{ fontSize: '9.5px', color: '#9299A3' }}>{s.trend[0]}</span>
                      <span style={{ fontSize: '9.5px', fontWeight: 600, color: '#5B2BDB' }}>{s.trend[s.trend.length - 1]}</span>
                    </div>
                  </div>
                  <a href="#" style={{ fontSize: '11px', color: '#5B2BDB', fontWeight: 500, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px', transition: 'gap .15s' }}
                    onMouseEnter={e => (e.currentTarget.style.gap = '8px')}
                    onMouseLeave={e => (e.currentTarget.style.gap = '4px')}
                  >Full student intelligence <ArrowRight size={11} /></a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Hero card ────────────────────────────────────────────────────────────────

function HeroCard() {
  const [tick, setTick] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setTick(n => (n + 1) % 3), 2800)
    return () => clearInterval(t)
  }, [])
  const cards = [
    { name: 'Aarav Mehta', initials: 'AM', score: 1280, change: '+80', tag: 'Problem Solving', mastery: 52, trend: [1080,1120,1160,1200,1240,1280] },
    { name: 'Riya Shah', initials: 'RS', score: 1410, change: '+60', tag: 'Advanced Math', mastery: 68, trend: [1240,1280,1320,1360,1390,1410] },
    { name: 'Kabir Rao', initials: 'KR', score: 1160, change: '+110', tag: 'Reading & Writing', mastery: 41, trend: [920,980,1040,1090,1130,1160] },
  ]
  const c = cards[tick]
  return (
    <div style={{ position: 'relative', flexShrink: 0, width: '380px' }} className="hero-card-wrap">
      <div style={{ position: 'absolute', inset: '-32px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(109,74,255,0.05) 0%, transparent 70%)', pointerEvents: 'none' }} />
      <div style={{ background: '#fff', border: '1px solid #E8E7EC', borderRadius: '20px', padding: '22px', boxShadow: '0 8px 48px rgba(17,19,24,0.09)', position: 'relative' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
          <span style={{ fontSize: '11px', fontWeight: 600, color: '#111318' }}>Noesis diagnosis</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '3px 8px', background: '#F3F0FF', borderRadius: '100px' }}>
            <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#5B2BDB', boxShadow: '0 0 0 2px rgba(109,74,255,0.2)' }} />
            <span style={{ fontSize: '9.5px', fontWeight: 600, color: '#5B2BDB' }}>Live</span>
          </div>
        </div>
        <div key={c.name} style={{ animation: 'fadeSlideIn 0.4s ease' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
            <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#DDD6FE', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <span style={{ fontSize: '11px', fontWeight: 700, color: '#5B2BDB' }}>{c.initials}</span>
            </div>
            <div>
              <p style={{ fontSize: '13px', fontWeight: 600, color: '#111318' }}>{c.name}</p>
              <p style={{ fontSize: '10.5px', color: '#9299A3' }}>{c.tag}</p>
            </div>
            <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
              <p style={{ fontSize: '18px', fontWeight: 700, color: '#111318', letterSpacing: '-0.03em' }}>{c.score}</p>
              <p style={{ fontSize: '11px', color: '#5B2BDB', fontWeight: 600 }}>{c.change} pts</p>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '14px', background: '#FAFAFA', borderRadius: '12px', marginBottom: '14px' }}>
            <RadialGauge value={c.mastery} size={62} />
            <div>
              <p style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '0.09em', color: '#9299A3', textTransform: 'uppercase', marginBottom: '3px' }}>Mastery</p>
              <p style={{ fontSize: '12.5px', fontWeight: 600, color: '#111318', marginBottom: '2px' }}>{c.tag}</p>
              <p style={{ fontSize: '10px', color: c.mastery < 55 ? '#5B2BDB' : '#9299A3' }}>{c.mastery < 55 ? '↓ Below threshold' : '↗ Developing'}</p>
            </div>
          </div>
          <div style={{ marginBottom: '14px' }}>
            <p style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '0.08em', color: '#9299A3', textTransform: 'uppercase', marginBottom: '6px' }}>Score trajectory</p>
            <Sparkline data={c.trend} color="#5B2BDB" />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '11px 13px', background: '#F3F0FF', border: '1px solid #DDD6FE', borderRadius: '10px' }}>
            <div style={{ width: '22px', height: '22px', borderRadius: '6px', background: 'rgba(109,74,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Target size={11} color="#5B2BDB" />
            </div>
            <div>
              <p style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '0.07em', color: '#9299A3', textTransform: 'uppercase' }}>Next action</p>
              <p style={{ fontSize: '11.5px', fontWeight: 600, color: '#111318' }}>{c.mastery < 55 ? 'Targeted Practice' : c.mastery < 70 ? 'Hard Question Drill' : 'Concept Reinforcement'}</p>
            </div>
          </div>
        </div>
      </div>
      <div style={{ position: 'absolute', bottom: '-18px', left: '-28px', background: '#fff', border: '1px solid #E8E7EC', borderRadius: '14px', padding: '12px 16px', boxShadow: '0 4px 24px rgba(17,19,24,0.08)', animation: 'floatY 4s ease-in-out infinite' }}>
        <p style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '0.08em', color: '#9299A3', textTransform: 'uppercase', marginBottom: '3px' }}>Cohort avg.</p>
        <p style={{ fontSize: '20px', fontWeight: 700, color: '#111318', letterSpacing: '-0.04em' }}>1,326</p>
        <p style={{ fontSize: '10px', color: '#5B2BDB', fontWeight: 600 }}>↑ +78 pts this cycle</p>
      </div>
      <div style={{ position: 'absolute', top: '24px', right: '-24px', background: '#fff', border: '1px solid #E8E7EC', borderRadius: '14px', padding: '10px 14px', boxShadow: '0 4px 24px rgba(17,19,24,0.08)', animation: 'floatY 4s ease-in-out 2s infinite' }}>
        <p style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '0.08em', color: '#9299A3', textTransform: 'uppercase', marginBottom: '3px' }}>At risk</p>
        <p style={{ fontSize: '18px', fontWeight: 700, color: '#111318', letterSpacing: '-0.04em' }}>34</p>
        <p style={{ fontSize: '10px', color: '#9299A3' }}>8.2% of cohort</p>
      </div>
    </div>
  )
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function Hero() {
  const [demoOpen, setDemoOpen] = useState(false)
  return (
    <section style={{ paddingTop: '148px', paddingBottom: '72px' }}>
      <div style={{ maxWidth: '1160px', margin: '0 auto', padding: '0 28px', display: 'flex', alignItems: 'center', gap: '72px', justifyContent: 'space-between' }} className="hero-layout">
        <div style={{ flex: 1, maxWidth: '540px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '5px 13px', border: '1px solid #DDD6FE', borderRadius: '100px', background: '#F3F0FF', marginBottom: '36px' }}>
            <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#5B2BDB', flexShrink: 0 }} />
            <span style={{ fontSize: '10.5px', fontWeight: 600, letterSpacing: '0.08em', color: '#5B2BDB', textTransform: 'uppercase' }}>SAT Intelligence for Institutions</span>
          </div>
          <h1 style={{ fontSize: 'clamp(42px,5.5vw,68px)', fontWeight: 700, letterSpacing: '-0.035em', lineHeight: 1.02, color: '#111318', margin: '0 0 22px' }}>
            Know why your<br />students aren&apos;t<br /><span style={{ color: '#5B2BDB' }}>improving.</span>
          </h1>
          <p style={{ fontSize: '17px', lineHeight: 1.7, color: '#68707C', margin: '0 0 40px', maxWidth: '460px' }}>
            Noesis Bridge gives SAT institutions the intelligence to diagnose every student, prescribe the right intervention, and systematically improve outcomes.
          </p>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button style={{ display: 'flex', alignItems: 'center', gap: '7px', padding: '12px 26px', background: '#5B2BDB', color: '#fff', border: 'none', borderRadius: '100px', fontSize: '14px', fontWeight: 500, cursor: 'pointer', transition: 'background .18s, gap .15s' }}
            onClick={() => setDemoOpen(true)}
              onMouseEnter={e => { e.currentTarget.style.background = '#5636D9'; e.currentTarget.style.gap = '11px' }}
              onMouseLeave={e => { e.currentTarget.style.background = '#5B2BDB'; e.currentTarget.style.gap = '7px' }}
            >See Noesis in Action <ArrowRight size={14} /></button>
            <button style={{ display: 'flex', alignItems: 'center', gap: '7px', padding: '12px 26px', background: '#fff', color: '#111318', border: '1px solid #E8E7EC', borderRadius: '100px', fontSize: '14px', fontWeight: 500, cursor: 'pointer', transition: 'border-color .15s' }}
            onClick={() => setDemoOpen(true)}
              onMouseEnter={e => (e.currentTarget.style.borderColor = '#9299A3')}
              onMouseLeave={e => (e.currentTarget.style.borderColor = '#E8E7EC')}
            >Book a Demo</button>
          </div>
          <div style={{ display: 'flex', gap: '36px', marginTop: '48px', paddingTop: '32px', borderTop: '1px solid #E8E7EC' }}>
            {[['412', 'Active students'], ['31', 'SAT subdomains'], ['+78 pts', 'Avg. score lift']].map(([val, label]) => (
              <div key={label}>
                <p style={{ fontSize: '22px', fontWeight: 700, color: '#111318', letterSpacing: '-0.04em', marginBottom: '2px' }}>{val}</p>
                <p style={{ fontSize: '12px', color: '#9299A3' }}>{label}</p>
              </div>
            ))}
          </div>
        </div>
        <HeroCard />
      </div>
      <DemoModal isOpen={demoOpen} onClose={() => setDemoOpen(false)} />
    </section>
  )
}

// ─── Trust strip ──────────────────────────────────────────────────────────────

function TrustStrip() {
  return (
    <section style={{ padding: '16px 28px 88px', textAlign: 'center' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto', borderTop: '1px solid #E8E7EC', paddingTop: '40px' }}>
        <p style={{ fontSize: '9.5px', fontWeight: 600, letterSpacing: '0.14em', color: '#C8CBD0', textTransform: 'uppercase', marginBottom: '18px' }}>Built for institutions serious about SAT outcomes</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '40px', flexWrap: 'wrap' }}>
          {['Schools', 'Test Prep Institutes', 'Education Groups', 'Academic Programs'].map(l => (
            <span key={l} style={{ fontSize: '13px', fontWeight: 500, color: '#D2D4D8' }}>{l}</span>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Problem section ──────────────────────────────────────────────────────────

function ProblemSection() {
  const [active, setActive] = useState(-1)
  const steps = [
    { tag: 'WHY', text: 'Problem Solving weakness', Icon: Brain, detail: '52% subdomain mastery — below 65% threshold' },
    { tag: 'WHY', text: 'Repeated mistake pattern', Icon: GitBranch, detail: 'Same error type across 7 practice sessions' },
    { tag: 'WHY', text: 'Low hard-question accuracy', Icon: BarChart2, detail: '28% accuracy on difficulty 4–5 questions' },
  ]
  return (
    <section style={{ padding: '104px 28px' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '88px', alignItems: 'center' }} className="two-col-grid">
        <div>
          <p style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.1em', color: '#5B2BDB', textTransform: 'uppercase', marginBottom: '18px' }}>The Problem</p>
          <h2 style={{ fontSize: 'clamp(34px,3.8vw,50px)', fontWeight: 700, letterSpacing: '-0.032em', lineHeight: 1.04, color: '#111318', marginBottom: '24px' }}>
            A score tells you<br /><span style={{ color: '#9299A3' }}>where a student is.</span>
          </h2>
          <p style={{ fontSize: '16.5px', lineHeight: 1.72, color: '#68707C', maxWidth: '400px', marginBottom: '40px' }}>
            But it doesn&apos;t tell you why they&apos;re there, what is holding them back, or what the teacher should do next.
          </p>
          <div style={{ display: 'flex', gap: '24px' }}>
            {[['Score', 'Where they are'], ['Diagnosis', 'Why it happened'], ['Action', 'What to do next']].map(([step, desc], i) => (
              <div key={step}>
                <p style={{ fontSize: '14px', fontWeight: 700, color: i === 2 ? '#5B2BDB' : '#111318', letterSpacing: '-0.02em', marginBottom: '2px' }}>{step}</p>
                <p style={{ fontSize: '11px', color: '#9299A3' }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '18px 20px', border: '1px solid #E8E7EC', borderRadius: '14px', background: '#fff', boxShadow: '0 2px 16px rgba(17,19,24,0.04)' }}>
            <p style={{ fontSize: '9.5px', fontWeight: 600, letterSpacing: '0.1em', color: '#9299A3', textTransform: 'uppercase', marginBottom: '6px' }}>Student Score</p>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
                <span style={{ fontSize: '38px', fontWeight: 700, color: '#111318', letterSpacing: '-0.04em' }}>1280</span>
                <span style={{ fontSize: '13.5px', fontWeight: 600, color: '#5B2BDB' }}>+80 pts</span>
              </div>
              <Sparkline data={[1080,1120,1160,1200,1240,1280]} color="#5B2BDB" />
            </div>
          </div>
          {steps.map((item, i) => (
            <div key={i} onMouseEnter={() => setActive(i)} onMouseLeave={() => setActive(-1)}>
              <div style={{ width: '1.5px', height: '16px', background: active === i ? '#5B2BDB' : '#E8E7EC', marginLeft: '28px', transition: 'background .2s' }} />
              <div style={{ padding: '14px 18px', border: `1px solid ${active === i ? '#DDD6FE' : '#E8E7EC'}`, borderRadius: '12px', background: active === i ? '#F3F0FF' : '#FAFAFA', width: '100%', transition: 'all .2s ease', cursor: 'default' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: active === i ? '6px' : '0', transition: 'margin .2s' }}>
                  <span style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.08em', color: active === i ? '#5B2BDB' : '#9299A3', textTransform: 'uppercase', minWidth: '26px', transition: 'color .2s' }}>{item.tag}</span>
                  <item.Icon size={12} color={active === i ? '#5B2BDB' : '#9299A3'} strokeWidth={1.5} />
                  <span style={{ fontSize: '13px', color: '#111318', fontWeight: 450 }}>{item.text}</span>
                </div>
                {active === i && <p style={{ fontSize: '11px', color: '#9299A3', paddingLeft: '52px', animation: 'fadeSlideIn .2s ease' }}>{item.detail}</p>}
              </div>
            </div>
          ))}
          <div>
            <div style={{ width: '1.5px', height: '16px', background: '#DDD6FE', marginLeft: '28px' }} />
            <div style={{ padding: '16px 18px', border: '1px solid #DDD6FE', borderRadius: '12px', background: '#F3F0FF', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.08em', color: '#5B2BDB', textTransform: 'uppercase', minWidth: '26px' }}>NEXT</span>
              <div style={{ width: '24px', height: '24px', borderRadius: '7px', background: 'rgba(109,74,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Target size={12} color="#5B2BDB" />
              </div>
              <span style={{ fontSize: '13.5px', color: '#111318', fontWeight: 600 }}>Targeted intervention</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Approach section ─────────────────────────────────────────────────────────

function ApproachSection() {
  const cards = [
    { num: '01', label: 'Diagnose', desc: 'Map every student across 31 subdomains using our deterministic diagnostic framework.', Icon: Brain,
      visual: () => <div style={{ display: 'flex', gap: '3px', alignItems: 'flex-end', height: '40px', marginTop: '12px' }}>{[38,52,61,44,78,55,68,42,73,59].map((v,i) => <div key={i} style={{ flex: 1, borderRadius: '2px 2px 0 0', background: v < 50 ? '#5B2BDB' : '#E8E7EC', height: `${(v/78)*38}px` }} />)}</div> },
    { num: '02', label: 'Understand', desc: 'Reveal behavioral learning and mistake patterns beneath the surface score.', Icon: BarChart2,
      visual: () => <div style={{ marginTop: '12px' }}>{[{ label: 'Mistake pattern', val: 78 },{ label: 'Concept gap', val: 52 },{ label: 'Speed issue', val: 34 }].map(r => <div key={r.label} style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '5px' }}><span style={{ fontSize: '9px', color: '#9299A3', minWidth: '76px' }}>{r.label}</span><div style={{ flex: 1, height: '4px', background: '#F0F0F3', borderRadius: '2px', overflow: 'hidden' }}><div style={{ height: '100%', width: `${r.val}%`, background: '#5B2BDB', borderRadius: '2px' }} /></div></div>)}</div> },
    { num: '03', label: 'Intervene', desc: 'Turn diagnostic insight into a student-specific, targeted practice plan.', Icon: Target,
      visual: () => <div style={{ marginTop: '12px', display: 'flex', flexDirection: 'column', gap: '5px' }}>{[{ label: 'Focus area', val: 'Problem Solving', color: '#5B2BDB' },{ label: 'Practice mode', val: 'Hard questions' },{ label: 'Est. sessions', val: '4–6 sessions' }].map(r => <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 10px', background: '#F7F7F9', borderRadius: '7px' }}><span style={{ fontSize: '9.5px', color: '#9299A3' }}>{r.label}</span><span style={{ fontSize: '9.5px', fontWeight: 600, color: (r as any).color || '#111318' }}>{r.val}</span></div>)}</div> },
    { num: '04', label: 'Improve', desc: 'Track score trends, confidence, and whether the intervention actually worked.', Icon: TrendingUp,
      visual: () => <div style={{ marginTop: '12px' }}><Sparkline data={[1100,1140,1160,1200,1240,1280]} color="#5B2BDB" /><div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4px' }}><span style={{ fontSize: '9px', color: '#9299A3' }}>Start</span><span style={{ fontSize: '9px', fontWeight: 600, color: '#5B2BDB' }}>+180 pts</span></div></div> },
  ]
  return (
    <section style={{ padding: '104px 28px', background: '#FAF9FC' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <p style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.1em', color: '#5B2BDB', textTransform: 'uppercase', marginBottom: '14px' }}>The Noesis Approach</p>
          <h2 style={{ fontSize: 'clamp(34px,3.8vw,50px)', fontWeight: 700, letterSpacing: '-0.032em', lineHeight: 1.04, color: '#111318' }}>
            From performance data<br />to <span style={{ color: '#5B2BDB' }}>understanding.</span>
          </h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '12px' }} className="four-col-grid">
          {cards.map(({ num, label, desc, Icon, visual: Visual }) => {
            const [hov, setHov] = useState(false)
            return (
              <div key={num} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
                style={{ padding: '24px 20px 20px', background: '#fff', border: `1px solid ${hov ? '#DDD6FE' : '#E8E7EC'}`, borderRadius: '18px', transform: hov ? 'translateY(-4px)' : 'translateY(0)', boxShadow: hov ? '0 12px 40px rgba(109,74,255,0.09)' : '0 1px 4px rgba(17,19,24,0.03)', transition: 'all .22s cubic-bezier(0.22,1,0.36,1)', cursor: 'default' }}
              >
                <div style={{ width: '34px', height: '34px', borderRadius: '10px', background: hov ? 'rgba(109,74,255,0.1)' : '#F7F7F9', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '18px', transition: 'background .2s' }}>
                  <Icon size={15} color={hov ? '#5B2BDB' : '#9299A3'} strokeWidth={1.5} />
                </div>
                <p style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.06em', color: hov ? '#5B2BDB' : '#C8CBD0', textTransform: 'uppercase', marginBottom: '8px', transition: 'color .2s' }}>{num}</p>
                <h3 style={{ fontSize: '15.5px', fontWeight: 600, color: '#111318', letterSpacing: '-0.02em', marginBottom: '7px' }}>{label}</h3>
                <p style={{ fontSize: '13px', lineHeight: 1.62, color: '#68707C' }}>{desc}</p>
                <Visual />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// ─── Intelligence showcase ────────────────────────────────────────────────────

function IntelligenceSection() {
  const [tab, setTab] = useState(0)
  const tabs = ['Learning DNA', 'Mistake Patterns', 'Score Trajectory', 'Intervention Plan']
   const [demoOpen, setDemoOpen] = useState(false)
  const panels = [
    { headline: '31 Subdomain Analytics', sub: 'Every student mapped across every SAT domain — not just a total score, but a precise capability fingerprint.',
      visual: () => <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: '6px' }}>{[{label:'Linear equations',val:82},{label:'Problem solving',val:52},{label:'Quadratic functions',val:61},{label:'Geometry',val:74},{label:'Data analysis',val:48},{label:'Advanced algebra',val:69},{label:'Inference',val:57},{label:'Command of evidence',val:78}].map(d => <div key={d.label} style={{ padding: '10px 12px', border: '1px solid #E8E7EC', borderRadius: '10px', background: '#fff' }}><p style={{ fontSize: '9.5px', color: '#9299A3', marginBottom: '6px' }}>{d.label}</p><div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><div style={{ flex: 1, height: '4px', background: '#F0F0F3', borderRadius: '2px', overflow: 'hidden' }}><div style={{ height: '100%', width: `${d.val}%`, background: d.val < 60 ? '#5B2BDB' : '#E0DFE8', borderRadius: '2px' }} /></div><span style={{ fontSize: '10px', fontWeight: 700, color: d.val < 60 ? '#5B2BDB' : '#111318', minWidth: '24px' }}>{d.val}%</span></div></div>)}</div> },
    { headline: 'Behavioral Mistake Analysis', sub: "Identify whether errors come from concept gaps, speed pressure, careless mistakes, or repeated blind spots.",
      visual: () => <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>{[{type:'Concept gap',freq:34,icon:'◈'},{type:'Careless error',freq:22,icon:'◇'},{type:'Speed trap',freq:18,icon:'◎'},{type:'Blind spot',freq:14,icon:'●'}].map((m,i) => <div key={m.type} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', border: '1px solid #E8E7EC', borderRadius: '12px', background: '#fff' }}><span style={{ fontSize: '14px', color: i===0?'#5B2BDB':'#9299A3', width: '18px' }}>{m.icon}</span><span style={{ fontSize: '13px', color: '#111318', fontWeight: 500, flex: 1 }}>{m.type}</span><div style={{ width: '100px', height: '4px', background: '#F0F0F3', borderRadius: '2px', overflow: 'hidden' }}><div style={{ height: '100%', width: `${(m.freq/34)*100}%`, background: i===0?'#5B2BDB':'#E8E7EC', borderRadius: '2px' }} /></div><span style={{ fontSize: '11px', fontWeight: 600, color: i===0?'#5B2BDB':'#9299A3', minWidth: '24px', textAlign: 'right' }}>{m.freq}</span></div>)}</div> },
    { headline: 'Score Trajectory Tracking', sub: 'Visualise how each student is trending across mock attempts — and whether they are on target for their goal.',
      visual: () => <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '8px' }}>{students.map(st => <div key={st.id} style={{ padding: '12px', border: '1px solid #E8E7EC', borderRadius: '12px', background: '#fff' }}><div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}><div style={{ width: '24px', height: '24px', borderRadius: '50%', background: '#DDD6FE', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><span style={{ fontSize: '8px', fontWeight: 700, color: '#5B2BDB' }}>{st.initials}</span></div><span style={{ fontSize: '10.5px', fontWeight: 500, color: '#111318' }}>{st.name.split(' ')[0]}</span></div><Sparkline data={st.trend} color="#5B2BDB" /><div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2px' }}><span style={{ fontSize: '9px', color: '#9299A3' }}>{st.trend[0]}</span><span style={{ fontSize: '9px', fontWeight: 700, color: '#5B2BDB' }}>{st.score}</span></div></div>)}</div> },
    // { headline: 'One-Click Improvement Plans', sub: 'Turn diagnostic insight into a specific, actionable plan — shared with teachers, students, and parents.',
    //   visual: () => <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>{[{week:'Week 1',action:'Problem Solving — easy & medium',done:true},{week:'Week 2',action:'Hard question accuracy drill',done:true},{week:'Week 3',action:'Timed practice: 35 questions',done:false},{week:'Week 4',action:'Full Bluebook mock + review',done:false}].map((w,i) => <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', border: `1px solid ${w.done?'#DDD6FE':'#E8E7EC'}`, borderRadius: '12px', background: w.done?'#F3F0FF':'#fff' }}><div style={{ width: '18px', height: '18px', borderRadius: '50%', border: `1.5px solid ${w.done?'#5B2BDB':'#E8E7EC'}`, background: w.done?'#5B2BDB':'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{w.done&&<span style={{ fontSize: '9px', color: '#fff', fontWeight: 700 }}>✓</span>}</div><span style={{ fontSize: '9.5px', fontWeight: 600, color: '#9299A3', minWidth: '44px' }}>{w.week}</span><span style={{ fontSize: '12.5px', color: w.done?'#111318':'#68707C', fontWeight: w.done?500:400 }}>{w.action}</span></div>)}</div> },
  ]
  const p = panels[tab]
  return (
    <section style={{ padding: '0 28px 104px', background: '#FAF9FC' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', borderTop: '1px solid #E8E7EC', paddingTop: '72px' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <p style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.1em', color: '#5B2BDB', textTransform: 'uppercase', marginBottom: '14px' }}>Intelligence Platform</p>
          <h2 style={{ fontSize: 'clamp(34px,3.8vw,50px)', fontWeight: 700, letterSpacing: '-0.032em', lineHeight: 1.04, color: '#111318' }}>
            Built for how institutions<br /><span style={{ color: '#5B2BDB' }}>actually think.</span>
          </h2>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '4px', marginBottom: '36px', flexWrap: 'wrap' }}>
          {tabs.map((t, i) => (
            <button key={t} onClick={() => setTab(i)} style={{ padding: '8px 18px', border: `1px solid ${tab===i?'#DDD6FE':'#E8E7EC'}`, borderRadius: '100px', background: tab===i?'#F3F0FF':'#fff', color: tab===i?'#5B2BDB':'#68707C', fontSize: '13px', fontWeight: tab===i?600:450, cursor: 'pointer', transition: 'all .18s ease' }}>{t}</button>
          ))}
        </div>
        <div key={tab} style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: '32px', alignItems: 'start', animation: 'fadeSlideIn .35s ease' }} className="tab-grid">
          <div>
            <h3 style={{ fontSize: '22px', fontWeight: 700, letterSpacing: '-0.025em', color: '#111318', marginBottom: '14px' }}>{p.headline}</h3>
            <p style={{ fontSize: '15.5px', lineHeight: 1.7, color: '#68707C', marginBottom: '28px' }}>{p.sub}</p>
            <button style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '10px 20px', background: '#5B2BDB', color: '#fff', border: 'none', borderRadius: '100px', fontSize: '13px', fontWeight: 500, cursor: 'pointer', transition: 'background .18s, gap .15s' }}
            onClick={() => setDemoOpen(true)}
              onMouseEnter={e => { e.currentTarget.style.background = '#5636D9'; e.currentTarget.style.gap = '10px' }}
              onMouseLeave={e => { e.currentTarget.style.background = '#5B2BDB'; e.currentTarget.style.gap = '6px' }}
            >Explore feature <ArrowRight size={13} /></button>
          </div>
          <div style={{ padding: '24px', background: '#fff', border: '1px solid #E8E7EC', borderRadius: '18px' }}>
            <p.visual />
          </div>
        </div>
      </div>
      <DemoModal isOpen={demoOpen} onClose={() => setDemoOpen(false)} />
    </section>
  )
}

// ─── Diff section ─────────────────────────────────────────────────────────────

function DiffSection() {
  return (
    <section style={{ padding: '104px 28px', textAlign: 'center' }}>
      <div style={{ maxWidth: '700px', margin: '0 auto' }}>
        <p style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.1em', color: '#5B2BDB', textTransform: 'uppercase', marginBottom: '52px' }}>The Difference</p>
        <h2 style={{ fontSize: 'clamp(40px,5.5vw,64px)', fontWeight: 700, letterSpacing: '-0.036em', lineHeight: 1.01, color: '#111318', marginBottom: '12px' }}>
          Most platforms tell you<br /><span style={{ color: '#C8CBD0' }}>what happened.</span>
        </h2>
        <div style={{ width: '48px', height: '1px', background: '#E8E7EC', margin: '44px auto' }} />
        <h2 style={{ fontSize: 'clamp(40px,5.5vw,64px)', fontWeight: 700, letterSpacing: '-0.036em', lineHeight: 1.01, color: '#111318' }}>
          Noesis tells you<br /><span style={{ color: '#5B2BDB' }}>what to do next.</span>
        </h2>
      </div>
    </section>
  )
}

// ─── Features strip ───────────────────────────────────────────────────────────

function FeaturesStrip() {
  const features = [
    { Icon: Brain, label: 'Learning DNA', desc: '31 Subdomain Analytics' },
    { Icon: Zap, label: 'Early Identification', desc: 'Weak student signals' },
    { Icon: Target, label: 'Targeted Practice', desc: 'Improvement plans' },
    { Icon: BookOpen, label: '20+ Bluebook Mocks', desc: '1000+ Questions' },
    { Icon: BarChart2, label: 'Mistake Patterns', desc: 'Behavioral analysis' },
    { Icon: CheckCircle2, label: 'Parent Reports', desc: 'One-page insights' },
  ]
  return (
    <section style={{ padding: '0 28px 108px' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ borderTop: '1px solid #E8E7EC', paddingTop: '52px' }}>
          <p style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.1em', color: '#9299A3', textTransform: 'uppercase', marginBottom: '32px', textAlign: 'center' }}>Platform capabilities</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: '8px' }} className="six-col-grid">
            {features.map(({ Icon, label, desc }) => {
              const [hov, setHov] = useState(false)
              return (
                <div key={label} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
                  style={{ padding: '18px 14px', border: `1px solid ${hov?'#DDD6FE':'#E8E7EC'}`, borderRadius: '14px', textAlign: 'center', transition: 'all .18s ease', transform: hov?'translateY(-2px)':'none', background: hov?'#F3F0FF':'#fff', cursor: 'default' }}>
                  <Icon size={16} color={hov?'#5B2BDB':'#9299A3'} strokeWidth={1.5} style={{ marginBottom: '10px', transition: 'color .18s' }} />
                  <p style={{ fontSize: '12px', fontWeight: 600, color: '#111318', marginBottom: '3px' }}>{label}</p>
                  <p style={{ fontSize: '10.5px', color: '#9299A3' }}>{desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── CTA ──────────────────────────────────────────────────────────────────────

function CTASection() {
  const [hov, setHov] = useState(false)
    const [demoOpen, setDemoOpen] = useState(false)
  return (
    <section style={{ padding: '0 28px 100px' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', background: '#111318', borderRadius: '24px', padding: 'clamp(64px,8vw,96px) 48px', textAlign: 'center' }}>
        <div style={{ width: '44px', height: '44px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 28px' }}>
          <LogoMark size={20} color="rgba(255,255,255,0.7)" />
        </div>
        <h2 style={{ fontSize: 'clamp(30px,4vw,50px)', fontWeight: 700, letterSpacing: '-0.032em', lineHeight: 1.04, color: '#fff', maxWidth: '520px', margin: '0 auto 18px' }}>
          Build an SAT program that improves every student.
        </h2>
        <p style={{ fontSize: '16px', lineHeight: 1.68, color: 'rgba(255,255,255,0.45)', maxWidth: '440px', margin: '0 auto 38px' }}>
          See how Noesis Bridge can transform the way your institution understands and improves student performance.
        </p>
        <button onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
        onClick={() => setDemoOpen(true)}
          style={{ display: 'inline-flex', alignItems: 'center', gap: hov?'11px':'7px', padding: '12px 26px', background: hov?'#5B2BDB':'#fff', color: hov?'#fff':'#111318', border: 'none', borderRadius: '100px', fontSize: '14px', fontWeight: 500, cursor: 'pointer', transition: 'background .2s, color .2s, gap .15s' } as React.CSSProperties}
        >Book a Demo <ArrowRight size={14} /></button>
      </div>
      <DemoModal isOpen={demoOpen} onClose={() => setDemoOpen(false)} />
    </section>
  )
}

// ─── Home page ────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <div style={{ background: '#fff', minHeight: '100vh' }}>
      <Nav />
      <main>
        <Hero />
        <Dashboard />
        <TrustStrip />
        <ProblemSection />
        <ApproachSection />
        <IntelligenceSection />
        <DiffSection />
        <FeaturesStrip />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
