import { useState, useEffect, useRef } from 'react'
import { ArrowRight, FileText, Search, Brain, User, Target, TrendingUp, Zap } from 'lucide-react'
import { Nav, Footer, LogoMark, FadeSection } from '../components/shared'
import DemoModal from '../components/DemoModel.tsx' 

// ─── Helpers ──────────────────────────────────────────────────────────────────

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
  return <p style={{ fontSize: '16.5px', lineHeight: 1.72, color: '#68707C', maxWidth: '440px' }}>{children}</p>
}

// ─── Progress spark ──────────────────────────────────────────────────────────

function ProgressChart({ animated }: { animated: boolean }) {
  const W = 520, H = 130
  const pad = { l: 48, r: 20, t: 14, b: 32 }
  const cw = W - pad.l - pad.r
  const ch = H - pad.t - pad.b
  const scores = [1180, 1210, 1235, 1262, 1280]
  const labels = ['Diagnostic', 'Mock 1', 'Mock 2', 'Mock 3', 'Current']
  const minS = 1150, maxS = 1320
  const toX = (i: number) => pad.l + (i / (scores.length - 1)) * cw
  const toY = (v: number) => pad.t + ch - ((v - minS) / (maxS - minS)) * ch
  const pts = scores.map((v, i) => `${toX(i)},${toY(v)}`).join(' ')
  const area = `M${toX(0)},${toY(scores[0])} ` + scores.map((v, i) => `L${toX(i)},${toY(v)}`).join(' ') + ` L${toX(scores.length - 1)},${H - pad.b} L${toX(0)},${H - pad.b}Z`

  return (
    <svg width="100%" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id="progFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5B2BDB" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#5B2BDB" stopOpacity="0" />
        </linearGradient>
        <clipPath id="progClip">
          <rect x={pad.l} y={0} width={animated ? cw : 0} height={H}
            style={{ transition: 'width 1.3s cubic-bezier(0.22,1,0.36,1)' }}
          />
        </clipPath>
      </defs>
      {[1180, 1220, 1260].map(v => (
        <g key={v}>
          <line x1={pad.l} y1={toY(v)} x2={W - pad.r} y2={toY(v)} stroke="#F0F0F3" strokeWidth="1" />
          <text x={pad.l - 6} y={toY(v) + 4} textAnchor="end" fontSize="8.5" fill="#9299A3" fontFamily="Inter,sans-serif">{v}</text>
        </g>
      ))}
      <path d={area} fill="url(#progFill)" clipPath="url(#progClip)" />
      <polyline points={pts} fill="none" stroke="#5B2BDB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" clipPath="url(#progClip)" />
      {scores.map((v, i) => (
        <circle key={i} cx={toX(i)} cy={toY(v)} r="4" fill="#5B2BDB"
          style={{ opacity: animated ? 1 : 0, transition: `opacity .3s ease ${0.8 + i * 0.12}s` }}
        />
      ))}
      {labels.map((l, i) => (
        <text key={l} x={toX(i)} y={H - 4} textAnchor="middle" fontSize="8.5" fill="#9299A3" fontFamily="Inter,sans-serif">{l}</text>
      ))}
    </svg>
  )
}

// ─── Radar (Learning DNA) ─────────────────────────────────────────────────────

function RadarMini() {
  const dims = ['Accuracy', 'Consistency', 'Speed', 'Difficulty', 'Mastery', 'Confidence']
  const vals = [0.88, 0.72, 0.65, 0.55, 0.78, 0.60]
  const cx = 90, cy = 90, r = 64
  const n = dims.length
  const angle = (i: number) => (i / n) * Math.PI * 2 - Math.PI / 2
  const pt = (i: number, scale: number) => ({
    x: cx + Math.cos(angle(i)) * r * scale,
    y: cy + Math.sin(angle(i)) * r * scale,
  })
  const rings = [0.25, 0.5, 0.75, 1]
  return (
    <svg width="180" height="180" viewBox="0 0 180 180">
      {rings.map(sc => (
        <polygon key={sc}
          points={dims.map((_, i) => { const p = pt(i, sc); return `${p.x},${p.y}` }).join(' ')}
          fill="none" stroke="#E8E7EC" strokeWidth="1"
        />
      ))}
      {dims.map((_, i) => {
        const p = pt(i, 1)
        return <line key={i} x1={cx} y1={cy} x2={p.x} y2={p.y} stroke="#E8E7EC" strokeWidth="1" />
      })}
      <polygon
        points={vals.map((v, i) => { const p = pt(i, v); return `${p.x},${p.y}` }).join(' ')}
        fill="rgba(109,74,255,0.12)" stroke="#5B2BDB" strokeWidth="1.5"
      />
      {dims.map((d, i) => {
        const p = pt(i, 1.22)
        return <text key={d} x={p.x} y={p.y} textAnchor="middle" dominantBaseline="middle" fontSize="7.5" fill="#9299A3" fontFamily="Inter,sans-serif">{d}</text>
      })}
      <text x={cx} y={cy - 6} textAnchor="middle" fontSize="10" fontWeight="700" fill="#111318" fontFamily="Inter,sans-serif">AARAV</text>
      <text x={cx} y={cy + 9} textAnchor="middle" fontSize="7.5" fill="#9299A3" fontFamily="Inter,sans-serif">Learning DNA</text>
    </svg>
  )
}

// ─── Stage bar ─────────────────────────────────────────────────────────────────

const stages = [
  { num: '01', label: 'Assess', desc: 'Capture performance data', Icon: FileText },
  { num: '02', label: 'Diagnose', desc: 'Break down 31 subdomains', Icon: Search },
  { num: '03', label: 'Understand', desc: 'Build the student picture', Icon: Brain },
  { num: '04', label: 'Act', desc: 'Deliver targeted intervention', Icon: Target },
  { num: '05', label: 'Measure', desc: 'Track genuine improvement', Icon: TrendingUp },
  { num: '06', label: 'Improve', desc: 'Cycle repeats and compounds', Icon: Zap },
]

function StageBar({ activeIdx, onHover }: { activeIdx: number; onHover: (i: number) => void }) {
  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 28px', position: 'relative' }}>
      {/* connecting line */}
      <div style={{ position: 'absolute', top: '28px', left: 'calc(28px + 4.16%)', right: 'calc(28px + 4.16%)', height: '1px', background: '#E8E7EC', zIndex: 0 }} />
      <div style={{ position: 'absolute', top: '28px', left: 'calc(28px + 4.16%)', height: '1px', zIndex: 1, background: '#5B2BDB', transition: 'width .6s cubic-bezier(0.22,1,0.36,1)', width: `calc(${(activeIdx / (stages.length - 1)) * 91.68}%)` }} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: '0', position: 'relative', zIndex: 2 }}>
        {stages.map((s, i) => {
          const active = i === activeIdx
          const done = i < activeIdx
          return (
            <div key={s.label}
              onMouseEnter={() => onHover(i)}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', cursor: 'pointer', padding: '0 8px' }}
            >
              <div style={{
                width: '56px', height: '56px', borderRadius: '50%',
                border: `1.5px solid ${active ? '#5B2BDB' : done ? '#DDD6FE' : '#E8E7EC'}`,
                background: active ? '#5B2BDB' : done ? '#F3F0FF' : '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: active ? '0 0 0 5px rgba(109,74,255,0.1)' : 'none',
                transition: 'all .3s cubic-bezier(0.22,1,0.36,1)',
              }}>
                <s.Icon size={18} color={active ? '#fff' : done ? '#5B2BDB' : '#9299A3'} strokeWidth={1.5} />
              </div>
              <div style={{ textAlign: 'center' }}>
                <p style={{ fontSize: '9px', fontWeight: 700, color: '#9299A3', letterSpacing: '0.09em', marginBottom: '2px' }}>{s.num}</p>
                <p style={{ fontSize: '13px', fontWeight: 600, color: active ? '#5B2BDB' : '#111318', transition: 'color .2s' }}>{s.label}</p>
                <p style={{ fontSize: '10.5px', color: '#9299A3', lineHeight: 1.45 }}>{s.desc}</p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function Hero({ activeStage, setActiveStage }: { activeStage: number; setActiveStage: (i: number) => void }) {
  const [demoOpen, setDemoOpen] = useState(false)
  return (
    <>
    <section style={{ paddingTop: '148px', paddingBottom: '60px', textAlign: 'center' }}>
      <div style={{ maxWidth: '1160px', margin: '0 auto', padding: '0 28px' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '5px 13px', border: '1px solid #DDD6FE', borderRadius: '100px', background: '#F3F0FF', marginBottom: '36px' }}>
          <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#5B2BDB', flexShrink: 0 }} />
          <span style={{ fontSize: '10.5px', fontWeight: 600, letterSpacing: '0.08em', color: '#5B2BDB', textTransform: 'uppercase' }}>How Noesis Works</span>
        </div>
        <h1 style={{ fontSize: 'clamp(44px,6vw,70px)', fontWeight: 700, letterSpacing: '-0.035em', lineHeight: 1.02, color: '#111318', maxWidth: '680px', margin: '0 auto 22px' }}>
          From a test score<br />to a <span style={{ color: '#5B2BDB' }}>clear strategy.</span>
        </h1>
        <p style={{ fontSize: '17px', lineHeight: 1.68, color: '#68707C', maxWidth: '540px', margin: '0 auto 40px' }}>
          Noesis connects assessment, diagnosis, student behavior and targeted intervention into one continuous improvement cycle.
        </p>
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '72px' }}>
          <button
            style={{ display: 'flex', alignItems: 'center', gap: '7px', padding: '12px 26px', background: '#5B2BDB', color: '#fff', border: 'none', borderRadius: '100px', fontSize: '14.5px', fontWeight: 500, cursor: 'pointer', transition: 'background .18s, gap .15s' }}
             onClick={() => setDemoOpen(true)}
            onMouseEnter={e => { e.currentTarget.style.background = '#5636D9'; e.currentTarget.style.gap = '11px' }}
            onMouseLeave={e => { e.currentTarget.style.background = '#5B2BDB'; e.currentTarget.style.gap = '7px' }}
          >See the Process <ArrowRight size={14} /></button>
          <button
            style={{ padding: '12px 26px', background: '#fff', color: '#111318', border: '1px solid #E8E7EC', borderRadius: '100px', fontSize: '14.5px', fontWeight: 500, cursor: 'pointer', transition: 'border-color .15s' }}
            onClick={() => setDemoOpen(true)}
            onMouseEnter={e => (e.currentTarget.style.borderColor = '#9299A3')}
            onMouseLeave={e => (e.currentTarget.style.borderColor = '#E8E7EC')}
          >Book a Demo</button>
        </div>

        {/* Stage bar */}
        <StageBar activeIdx={activeStage} onHover={setActiveStage} />
      </div>
    </section>
    <DemoModal isOpen={demoOpen} onClose={() => setDemoOpen(false)} />
    </>
  )
}

// ─── Section 01: Assess ───────────────────────────────────────────────────────

function AssessSection({ active }: { active: boolean }) {
  return (
    <section id="step-0" style={{ padding: '120px 28px', background: '#FAF9FC' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <FadeSection>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }} className="two-col-grid">
            <div>
              <Label n="01 / 06">Assess</Label>
              <SH style={{ marginBottom: '20px' }}>Start with evidence.</SH>
              <Body>Every student begins with assessment data. Noesis brings that performance into a structured environment that can be analyzed at a deeper level.</Body>
            </div>

            {/* Assessment card */}
            <div style={{ opacity: active ? 1 : 0.7, transition: 'opacity .3s', transform: active ? 'scale(1.01)' : 'scale(1)', transition2: 'transform .3s' } as React.CSSProperties}>
              <div style={{ background: '#fff', border: `1px solid ${active ? '#DDD6FE' : '#E8E7EC'}`, borderRadius: '20px', overflow: 'hidden', transition: 'border-color .3s', boxShadow: active ? '0 8px 48px rgba(109,74,255,0.1)' : '0 2px 16px rgba(17,19,24,0.04)' }}>
                <div style={{ padding: '16px 20px', borderBottom: '1px solid #E8E7EC', background: '#FAFAFA', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <FileText size={13} color="#9299A3" strokeWidth={1.5} />
                  <p style={{ fontSize: '11px', fontWeight: 600, color: '#111318' }}>SAT Practice Test</p>
                  <div style={{ marginLeft: 'auto', padding: '3px 10px', background: '#F3F0FF', border: '1px solid #DDD6FE', borderRadius: '100px' }}>
                    <span style={{ fontSize: '9.5px', fontWeight: 600, color: '#5B2BDB' }}>Completed</span>
                  </div>
                </div>

                <div style={{ padding: '22px 22px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '22px' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#DDD6FE', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <span style={{ fontSize: '11px', fontWeight: 700, color: '#5B2BDB' }}>AM</span>
                    </div>
                    <div>
                      <p style={{ fontSize: '14px', fontWeight: 600, color: '#111318' }}>Aarav Mehta</p>
                      <p style={{ fontSize: '11px', color: '#9299A3' }}>SAT 2026 Prep · Cohort A</p>
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '8px', marginBottom: '20px' }}>
                    {[{ l: 'Questions', v: '44' }, { l: 'Math', v: '22' }, { l: 'R & W', v: '22' }, { l: 'Score', v: '1280', purple: true }].map(m => (
                      <div key={m.l} style={{ padding: '10px 12px', border: `1px solid ${(m as any).purple ? '#DDD6FE' : '#E8E7EC'}`, borderRadius: '10px', background: (m as any).purple ? '#F3F0FF' : '#FAFAFA', textAlign: 'center' }}>
                        <p style={{ fontSize: '8px', fontWeight: 600, color: '#9299A3', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '4px' }}>{m.l}</p>
                        <p style={{ fontSize: '18px', fontWeight: 700, color: (m as any).purple ? '#5B2BDB' : '#111318', letterSpacing: '-0.03em' }}>{m.v}</p>
                      </div>
                    ))}
                  </div>

                  <div style={{ padding: '12px 16px', background: '#111318', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '13px', fontWeight: 600, color: '#fff' }}>Assessment complete.</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#5B2BDB' }}>
                      <span style={{ fontSize: '12px', fontWeight: 600 }}>Analysis ready</span>
                      <ArrowRight size={12} />
                    </div>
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

// ─── Section 02: Diagnose ─────────────────────────────────────────────────────

function DiagnoseSection({ active }: { active: boolean }) {
  const subdomains = [
    { name: 'Algebra', pct: 91 },
    { name: 'Geometry', pct: 87 },
    { name: 'Advanced Math', pct: 74 },
    { name: 'Problem Solving', pct: 52, highlight: true },
  ]

  return (
    <section id="step-1" style={{ padding: '120px 28px', background: '#fff' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <FadeSection>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }} className="two-col-grid">

            {/* Visual panel */}
            <div style={{ opacity: active ? 1 : 0.7, transition: 'opacity .3s' }}>
              {/* Transition flow */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0', marginBottom: '24px' }}>
                {[
                  { label: '1280 SAT Score', sub: 'Raw assessment result' },
                  { label: 'Diagnostic Analysis', sub: 'Deterministic Framework applied' },
                  { label: '31 Subdomains', sub: 'Performance mapped', purple: true },
                ].map((row, i) => (
                  <div key={row.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0' }}>
                    <div style={{ padding: '10px 20px', border: `1px solid ${(row as any).purple ? '#DDD6FE' : '#E8E7EC'}`, borderRadius: '10px', background: (row as any).purple ? '#F3F0FF' : '#FAFAFA', width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', transition: 'border-color .3s' }}>
                      <p style={{ fontSize: '13px', fontWeight: 600, color: (row as any).purple ? '#5B2BDB' : '#111318' }}>{row.label}</p>
                      <p style={{ fontSize: '10.5px', color: '#9299A3' }}>{row.sub}</p>
                    </div>
                    {i < 2 && <div style={{ width: '1.5px', height: '16px', background: '#E8E7EC' }} />}
                  </div>
                ))}
              </div>

              {/* Subdomain rows */}
              <div style={{ background: '#fff', border: `1px solid ${active ? '#DDD6FE' : '#E8E7EC'}`, borderRadius: '16px', overflow: 'hidden', transition: 'border-color .3s', boxShadow: active ? '0 6px 36px rgba(109,74,255,0.09)' : 'none' }}>
                {subdomains.map((s, i) => (
                  <div key={s.name} style={{ padding: '12px 16px', borderBottom: i < subdomains.length - 1 ? '1px solid #F5F5F7' : 'none', background: s.highlight ? '#FBF9FF' : '#fff' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                      <p style={{ fontSize: '12.5px', fontWeight: s.highlight ? 600 : 450, color: s.highlight ? '#5B2BDB' : '#111318' }}>{s.name}</p>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        {s.highlight && <span style={{ fontSize: '9px', fontWeight: 700, color: '#5B2BDB', textTransform: 'uppercase', letterSpacing: '0.08em', padding: '2px 7px', background: '#DDD6FE', borderRadius: '100px' }}>Needs attention</span>}
                        <p style={{ fontSize: '12.5px', fontWeight: 700, color: s.highlight ? '#5B2BDB' : '#111318' }}>{s.pct}%</p>
                      </div>
                    </div>
                    <div style={{ height: '4px', background: '#F0F0F3', borderRadius: '2px' }}>
                      <div style={{ height: '100%', width: `${s.pct}%`, background: s.highlight ? '#5B2BDB' : '#C8CBD0', borderRadius: '2px', transition: 'width .6s cubic-bezier(0.22,1,0.36,1)' }} />
                    </div>
                  </div>
                ))}
                <div style={{ padding: '12px 16px', background: '#111318', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <p style={{ fontSize: '10px', fontWeight: 600, color: 'rgba(255,255,255,.4)', textTransform: 'uppercase', letterSpacing: '0.09em' }}>Primary area requiring attention</p>
                  <p style={{ fontSize: '13px', fontWeight: 700, color: '#5B2BDB' }}>Problem Solving</p>
                </div>
              </div>
            </div>

            <div>
              <Label n="02 / 06">Diagnose</Label>
              <SH style={{ marginBottom: '20px' }}>A score is only<br />the starting point.</SH>
              <Body>The Deterministic Diagnostic Framework identifies where the student's performance is breaking down — not just how much, but exactly where.</Body>
            </div>
          </div>
        </FadeSection>
      </div>
    </section>
  )
}

// ─── Section 03: Understand ───────────────────────────────────────────────────

function UnderstandSection({ active }: { active: boolean }) {
  const patterns = [
    { label: 'Repeated concept errors', count: 18, highlight: false },
    { label: 'Time-pressure errors', count: 12, highlight: true },
    { label: 'Hard-question difficulty', count: 7, highlight: false },
  ]

  return (
    <section id="step-2" style={{ padding: '120px 28px', background: '#FAF9FC' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <FadeSection>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'flex-start' }} className="two-col-grid">
            <div>
              <Label n="03 / 06">Understand</Label>
              <SH style={{ marginBottom: '20px' }}>Go beyond what<br />the student got wrong.</SH>
              <Body>Noesis combines performance information with Learning DNA and behavioral and mistake patterns to build a deeper picture of the student.</Body>
            </div>

            <div style={{ opacity: active ? 1 : 0.7, transition: 'opacity .3s' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>

                {/* Learning DNA radar */}
                <div style={{ background: '#fff', border: `1px solid ${active ? '#DDD6FE' : '#E8E7EC'}`, borderRadius: '16px', padding: '16px', transition: 'border-color .3s', boxShadow: active ? '0 4px 24px rgba(109,74,255,0.08)' : 'none', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <p style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.1em', color: '#9299A3', textTransform: 'uppercase', marginBottom: '10px' }}>Learning DNA</p>
                  <RadarMini />
                </div>

                {/* Pattern recognition */}
                <div style={{ background: '#fff', border: `1px solid ${active ? '#DDD6FE' : '#E8E7EC'}`, borderRadius: '16px', padding: '16px', transition: 'border-color .3s', boxShadow: active ? '0 4px 24px rgba(109,74,255,0.08)' : 'none' }}>
                  <p style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.1em', color: '#9299A3', textTransform: 'uppercase', marginBottom: '14px' }}>Pattern Recognition</p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {patterns.map(p => (
                      <div key={p.label} style={{ padding: '10px 12px', border: `1px solid ${p.highlight ? '#DDD6FE' : '#E8E7EC'}`, borderRadius: '10px', background: p.highlight ? '#F3F0FF' : '#FAFAFA' }}>
                        <p style={{ fontSize: '11px', fontWeight: 500, color: p.highlight ? '#5B2BDB' : '#68707C', marginBottom: '2px' }}>{p.label}</p>
                        <p style={{ fontSize: '16px', fontWeight: 700, color: p.highlight ? '#5B2BDB' : '#111318', letterSpacing: '-0.03em' }}>{p.count}</p>
                        <p style={{ fontSize: '9px', color: '#9299A3' }}>occurrences</p>
                      </div>
                    ))}
                  </div>

                  <div style={{ marginTop: '10px', padding: '10px 12px', background: '#111318', borderRadius: '10px' }}>
                    <p style={{ fontSize: '8.5px', fontWeight: 700, color: 'rgba(255,255,255,.35)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '3px' }}>Pattern Detected</p>
                    <p style={{ fontSize: '12px', fontWeight: 500, color: '#fff' }}>Performance drops under time pressure.</p>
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

// ─── Section 04: Student Story ───────────────────────────────────────────────

function StudentStorySection() {
  return (
    <section id="step-3" style={{ padding: '120px 28px', background: '#fff' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <FadeSection>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2 style={{ fontSize: 'clamp(34px,3.8vw,50px)', fontWeight: 700, letterSpacing: '-0.032em', lineHeight: 1.04, color: '#111318' }}>
              Turn hundreds of data points<br />into one clear student story.
            </h2>
          </div>

          {/* Summary card */}
          <div style={{ maxWidth: '680px', margin: '0 auto', background: '#fff', border: '1px solid #E8E7EC', borderRadius: '22px', overflow: 'hidden', boxShadow: '0 4px 36px rgba(17,19,24,0.06)' }}>
            {/* Header */}
            <div style={{ padding: '22px 28px', borderBottom: '1px solid #E8E7EC', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <p style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.1em', color: '#9299A3', textTransform: 'uppercase', marginBottom: '4px' }}>Student Performance Summary</p>
                <p style={{ fontSize: '20px', fontWeight: 700, color: '#111318', letterSpacing: '-0.03em' }}>Aarav Mehta</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ fontSize: '32px', fontWeight: 700, color: '#111318', letterSpacing: '-0.05em', lineHeight: 1 }}>1280</p>
                <p style={{ fontSize: '12px', fontWeight: 600, color: '#5B2BDB' }}>+80 pts</p>
              </div>
            </div>

            {/* Body */}
            <div style={{ padding: '22px 28px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {[
                { label: 'How is this student doing?', content: <span style={{ fontSize: '14px', fontWeight: 600, color: '#5B2BDB' }}>Improving</span> },
                { label: 'Strengths', content: (
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    {['Strong algebraic reasoning', 'Consistent familiar-concept performance'].map(s => (
                      <span key={s} style={{ padding: '4px 12px', background: '#F7F7F9', border: '1px solid #E8E7EC', borderRadius: '100px', fontSize: '12px', color: '#111318' }}>{s}</span>
                    ))}
                  </div>
                )},
                { label: 'Areas to watch', content: (
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    {['Problem Solving', 'Hard Question Accuracy'].map(s => (
                      <span key={s} style={{ padding: '4px 12px', background: '#F3F0FF', border: '1px solid #DDD6FE', borderRadius: '100px', fontSize: '12px', color: '#5B2BDB', fontWeight: 500 }}>{s}</span>
                    ))}
                  </div>
                )},
                { label: 'Behavioral observation', content: <span style={{ fontSize: '13.5px', color: '#68707C', fontStyle: 'italic' }}>Performance decreases under time pressure.</span> },
              ].map(row => (
                <div key={row.label}>
                  <p style={{ fontSize: '9.5px', fontWeight: 700, color: '#9299A3', textTransform: 'uppercase', letterSpacing: '0.09em', marginBottom: '8px' }}>{row.label}</p>
                  {row.content}
                </div>
              ))}

              <div style={{ padding: '16px 20px', background: '#FAF9FC', border: '1px solid #E8E7EC', borderRadius: '14px' }}>
                <p style={{ fontSize: '9.5px', fontWeight: 700, color: '#9299A3', textTransform: 'uppercase', letterSpacing: '0.09em', marginBottom: '6px' }}>Noesis Summary</p>
                <p style={{ fontSize: '13.5px', lineHeight: 1.65, color: '#68707C' }}>Student demonstrates strong concept retention but requires targeted support when difficulty and time pressure increase.</p>
              </div>

              <div style={{ padding: '14px 18px', background: '#111318', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <p style={{ fontSize: '9px', fontWeight: 700, color: 'rgba(255,255,255,.3)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '3px' }}>Next Focus</p>
                  <p style={{ fontSize: '14px', fontWeight: 600, color: '#fff' }}>Targeted Problem Solving Practice</p>
                </div>
                <Target size={16} color="#5B2BDB" />
              </div>
            </div>
          </div>
        </FadeSection>
      </div>
    </section>
  )
}

// ─── Section 05: Act ──────────────────────────────────────────────────────────

function ActSection({ active }: { active: boolean }) {
  const [clicked, setClicked] = useState(false)
  const steps = [
    { label: 'Identified Gap', val: 'Problem Solving' },
    { label: 'Recommended Action', val: 'Targeted Practice' },
    { label: 'Focus', val: 'Problem Solving Concepts' },
    { label: 'Reassess', val: 'Measure response after intervention' },
  ]

  return (
    <section id="step-4" style={{ padding: '120px 28px', background: '#FAF9FC' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <FadeSection>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'flex-start' }} className="two-col-grid">
            <div>
              <Label n="05 / 06">Act</Label>
              <SH style={{ marginBottom: '20px' }}>Understanding is useful only when it changes what happens next.</SH>
              <Body>Noesis turns identified needs into targeted practice and improvement plans.</Body>
            </div>

            <div style={{ opacity: active ? 1 : 0.7, transition: 'opacity .3s' }}>
              {/* Flow */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0', marginBottom: '24px' }}>
                {steps.map((s, i) => (
                  <div key={s.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                    <div style={{ padding: '12px 16px', border: '1px solid #E8E7EC', borderRadius: '11px', background: '#fff', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <p style={{ fontSize: '10px', fontWeight: 600, color: '#9299A3', textTransform: 'uppercase', letterSpacing: '0.07em' }}>{s.label}</p>
                      <p style={{ fontSize: '13px', fontWeight: 600, color: '#111318' }}>{s.val}</p>
                    </div>
                    {i < steps.length - 1 && <div style={{ width: '1.5px', height: '14px', background: '#DDD6FE', margin: '0 24px' }} />}
                  </div>
                ))}
              </div>

              {/* Action card */}
              <div style={{ background: active ? '#111318' : '#F7F7F9', border: `1px solid ${active ? '#111318' : '#E8E7EC'}`, borderRadius: '16px', padding: '22px 22px', transition: 'all .3s' }}>
                <p style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.1em', color: active ? 'rgba(255,255,255,.3)' : '#9299A3', textTransform: 'uppercase', marginBottom: '10px' }}>Next Best Action</p>
                <p style={{ fontSize: '22px', fontWeight: 700, color: active ? '#fff' : '#111318', letterSpacing: '-0.03em', marginBottom: '4px' }}>Targeted Practice</p>
                <p style={{ fontSize: '14px', color: '#5B2BDB', fontWeight: 500, marginBottom: '2px' }}>Problem Solving</p>
                <p style={{ fontSize: '12px', color: active ? 'rgba(255,255,255,.35)' : '#9299A3', marginBottom: '18px' }}>18 recommended questions</p>
                <button
                  onClick={() => setClicked(!clicked)}
                  style={{ width: '100%', padding: '11px', background: clicked ? '#5B2BDB' : 'rgba(109,74,255,0.1)', color: clicked ? '#fff' : '#5B2BDB', border: `1px solid ${clicked ? '#5B2BDB' : 'rgba(109,74,255,0.2)'}`, borderRadius: '10px', fontSize: '13px', fontWeight: 600, cursor: 'pointer', transition: 'all .2s', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
                >
                  {clicked ? 'Practice Assigned ✓' : 'Assign Practice →'}
                </button>
              </div>
            </div>
          </div>
        </FadeSection>
      </div>
    </section>
  )
}

// ─── Section 06: Measure ─────────────────────────────────────────────────────

function MeasureSection({ active }: { active: boolean }) {
  const [chartAnim, setChartAnim] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setChartAnim(true) }, { threshold: 0.2 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="step-5" style={{ padding: '120px 28px', background: '#fff' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <FadeSection>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }} className="two-col-grid">
            <div>
              <Label n="06 / 06">Measure</Label>
              <SH style={{ marginBottom: '20px' }}>Know whether the intervention worked.</SH>
              <Body>Track improvement over time instead of treating every assessment as an isolated score.</Body>

              <div style={{ marginTop: '36px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {[
                  { label: 'Score', val: '1180 → 1280' },
                  { label: 'Mastery', val: '61% → 72%' },
                  { label: 'Confidence', val: 'Improving', purple: true },
                ].map(m => (
                  <div key={m.label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', border: `1px solid ${(m as any).purple ? '#DDD6FE' : '#E8E7EC'}`, borderRadius: '12px', background: (m as any).purple ? '#F3F0FF' : '#FAFAFA' }}>
                    <p style={{ fontSize: '11px', fontWeight: 600, color: '#9299A3', textTransform: 'uppercase', letterSpacing: '0.07em' }}>{m.label}</p>
                    <p style={{ fontSize: '15px', fontWeight: 700, color: (m as any).purple ? '#5B2BDB' : '#111318', letterSpacing: '-0.02em' }}>{m.val}</p>
                  </div>
                ))}
              </div>
            </div>

            <div ref={ref} style={{ opacity: active ? 1 : 0.7, transition: 'opacity .3s' }}>
              <div style={{ background: '#fff', border: `1px solid ${active ? '#DDD6FE' : '#E8E7EC'}`, borderRadius: '18px', padding: '22px', transition: 'border-color .3s', boxShadow: active ? '0 6px 36px rgba(109,74,255,0.09)' : '0 2px 16px rgba(17,19,24,0.04)' }}>
                <p style={{ fontSize: '11px', fontWeight: 600, color: '#111318', marginBottom: '18px' }}>Student Progress</p>
                <ProgressChart animated={chartAnim} />
              </div>
            </div>
          </div>
        </FadeSection>
      </div>
    </section>
  )
}

// ─── The Loop (dark) ──────────────────────────────────────────────────────────

function TheLoop() {
  const loopStages = ['ASSESS', 'DIAGNOSE', 'UNDERSTAND', 'ACT', 'MEASURE', 'IMPROVE', 'ASSESS AGAIN']

  return (
    <section style={{ padding: '100px 28px', background: '#111318' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', textAlign: 'center' }}>
        <FadeSection>
          <p style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.12em', color: '#5B2BDB', textTransform: 'uppercase', marginBottom: '28px' }}>The Noesis Improvement Loop</p>
          <h2 style={{ fontSize: 'clamp(36px,4.5vw,56px)', fontWeight: 700, letterSpacing: '-0.033em', lineHeight: 1.04, color: '#fff', marginBottom: '56px' }}>
            The process doesn't<br />end with a score.
          </h2>

          {/* Loop diagram */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', gap: '0', position: 'relative', marginBottom: '48px' }}>
            {loopStages.map((s, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0' }}>
                <div style={{ padding: '10px 18px', border: `1px solid ${i === loopStages.length - 1 ? '#5B2BDB' : 'rgba(255,255,255,0.1)'}`, borderRadius: '100px', background: i === loopStages.length - 1 ? 'rgba(109,74,255,0.15)' : 'transparent' }}>
                  <span style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.06em', color: i === loopStages.length - 1 ? '#5B2BDB' : 'rgba(255,255,255,0.55)' }}>{s}</span>
                </div>
                {i < loopStages.length - 1 && (
                  <div style={{ width: '24px', height: '1px', background: i === loopStages.length - 2 ? '#5B2BDB' : 'rgba(255,255,255,0.15)', margin: '0 2px' }} />
                )}
              </div>
            ))}
          </div>

          <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: '4px', padding: '20px 36px', border: '1px solid rgba(109,74,255,0.25)', borderRadius: '16px', background: 'rgba(109,74,255,0.06)', marginBottom: '36px' }}>
            <p style={{ fontSize: '22px', fontWeight: 700, color: '#fff', letterSpacing: '-0.025em', textAlign: 'center' }}>CONTINUOUS<br />STUDENT<br />IMPROVEMENT</p>
          </div>

          <p style={{ fontSize: '16px', lineHeight: 1.72, color: 'rgba(255,255,255,0.45)', maxWidth: '480px', margin: '0 auto' }}>
            Every assessment creates more understanding.<br />Every intervention creates a new opportunity to improve.
          </p>
        </FadeSection>
      </div>
    </section>
  )
}

// ─── At Scale ─────────────────────────────────────────────────────────────────

function AtScale() {
  const oneStudent = ['Learning DNA', '31 Subdomains', 'Behavior', 'Mistakes', 'Intervention', 'Improvement']
  const program = ['Students', 'Risk', 'Teacher Actions', 'Program Performance', 'Score Improvement']

  return (
    <section style={{ padding: '120px 28px', background: '#fff' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <FadeSection>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <Label>At Scale</Label>
            <SH style={{ marginBottom: '18px' }}>One student at a time.<br />One institution at a time.</SH>
            <Body style={{ margin: '0 auto' } as React.CSSProperties}>The same intelligence that helps a teacher understand one student can help an institution understand its entire SAT program.</Body>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 60px 1fr', gap: '0', alignItems: 'center', maxWidth: '800px', margin: '0 auto' }}>
            {/* One student */}
            <div style={{ background: '#FAFAFA', border: '1px solid #E8E7EC', borderRadius: '18px', padding: '24px' }}>
              <p style={{ fontSize: '9.5px', fontWeight: 700, letterSpacing: '0.1em', color: '#9299A3', textTransform: 'uppercase', marginBottom: '14px' }}>One Student</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {oneStudent.map(s => (
                  <div key={s} style={{ padding: '8px 12px', background: '#fff', border: '1px solid #E8E7EC', borderRadius: '8px', fontSize: '12px', fontWeight: 450, color: '#68707C' }}>{s}</div>
                ))}
              </div>
            </div>

            {/* Arrow */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
              <div style={{ width: '1px', height: '32px', background: '#DDD6FE' }} />
              <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: '#F3F0FF', border: '1px solid #DDD6FE', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <ArrowRight size={9} color="#5B2BDB" />
              </div>
              <div style={{ width: '1px', height: '32px', background: '#DDD6FE' }} />
            </div>

            {/* Entire program */}
            <div style={{ background: '#F3F0FF', border: '1px solid #DDD6FE', borderRadius: '18px', padding: '24px' }}>
              <p style={{ fontSize: '9.5px', fontWeight: 700, letterSpacing: '0.1em', color: '#5B2BDB', textTransform: 'uppercase', marginBottom: '14px' }}>Entire Program</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {program.map(s => (
                  <div key={s} style={{ padding: '8px 12px', background: '#fff', border: '1px solid #DDD6FE', borderRadius: '8px', fontSize: '12px', fontWeight: 450, color: '#68707C' }}>{s}</div>
                ))}
              </div>
            </div>
          </div>
        </FadeSection>
      </div>
    </section>
  )
}

// ─── Differentiation ─────────────────────────────────────────────────────────

function DiffStatement() {
  return (
    <section style={{ padding: '120px 28px', background: '#FAF9FC', textAlign: 'center' }}>
      <div style={{ maxWidth: '680px', margin: '0 auto' }}>
        <FadeSection>
          <p style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.12em', color: '#5B2BDB', textTransform: 'uppercase', marginBottom: '44px' }}>The Noesis Difference</p>
          <h2 style={{ fontSize: 'clamp(38px,5vw,60px)', fontWeight: 700, letterSpacing: '-0.034em', lineHeight: 1.03, color: '#111318', marginBottom: '12px' }}>
            The test is not<br />
            <span style={{ color: '#C8CBD0' }}>the end of the process.</span>
          </h2>
          <div style={{ width: '40px', height: '1px', background: '#E8E7EC', margin: '40px auto' }} />
          <h2 style={{ fontSize: 'clamp(38px,5vw,60px)', fontWeight: 700, letterSpacing: '-0.034em', lineHeight: 1.03, color: '#111318' }}>
            {"It's where"}<br />
            <span style={{ color: '#5B2BDB' }}>understanding begins.</span>
          </h2>
        </FadeSection>
      </div>
    </section>
  )
}

// ─── Final CTA ────────────────────────────────────────────────────────────────

function FinalCTA() {
  const [hov, setHov] = useState(false)
  const [demoOpen, setDemoOpen] = useState(false)
  return (
    <section style={{ padding: '0 28px 100px' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', background: '#111318', borderRadius: '24px', padding: 'clamp(64px,8vw,96px) 48px', textAlign: 'center' }}>
        <div style={{ width: '44px', height: '44px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 28px' }}>
          <LogoMark size={20} color="rgba(255,255,255,0.6)" />
        </div>
        <h2 style={{ fontSize: 'clamp(30px,4vw,50px)', fontWeight: 700, letterSpacing: '-0.032em', lineHeight: 1.04, color: '#fff', maxWidth: '480px', margin: '0 auto 18px' }}>
          See how Noesis turns assessment into action.
        </h2>
        <p style={{ fontSize: '16px', lineHeight: 1.68, color: 'rgba(255,255,255,0.45)', maxWidth: '480px', margin: '0 auto 36px' }}>
          Discover how your institution can move from scores and reports to a clearer understanding of every student's next step.
        </p>
        <button
          onClick={() => setDemoOpen(true)}
          onMouseEnter={() => setHov(true)}
          onMouseLeave={() => setHov(false)}
          style={{ display: 'inline-flex', alignItems: 'center', gap: hov ? '11px' : '7px', padding: '12px 26px', background: hov ? '#5B2BDB' : '#fff', color: hov ? '#fff' : '#111318', border: 'none', borderRadius: '100px', fontSize: '14px', fontWeight: 500, cursor: 'pointer', transition: 'background .2s, color .2s, gap .15s', marginBottom: '16px' } as React.CSSProperties}
        >Book a Demo <ArrowRight size={14} /></button>
        <div>
          <button
            onClick={() => setDemoOpen(true)}
            style={{ fontSize: '12.5px', color: 'rgba(255,255,255,0.35)', textDecoration: 'none', transition: 'color .15s' }}
            onMouseEnter={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.7)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.35)')}
          >
            Explore the Platform →
          </button>
        </div>
      </div>
      <DemoModal isOpen={demoOpen} onClose={() => setDemoOpen(false)} />
    </section>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function HowItWorks() {
  const [activeStage, setActiveStage] = useState(0)

  // Track which section is in view and update active stage
  useEffect(() => {
    window.scrollTo(0, 0)

    const stepIds = ['step-0', 'step-1', 'step-2', 'step-3', 'step-4', 'step-5']
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const idx = stepIds.indexOf(e.target.id)
          if (idx >= 0) setActiveStage(idx)
        }
      })
    }, { threshold: 0.4 })

    stepIds.forEach(id => {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [])

  return (
    <div style={{ background: '#fff', minHeight: '100vh' }}>
      <Nav activePage="How It Works" />
      <main>
        <Hero activeStage={activeStage} setActiveStage={setActiveStage} />
        <AssessSection active={activeStage === 0} />
        <DiagnoseSection active={activeStage === 1} />
        <UnderstandSection active={activeStage === 2} />
        <StudentStorySection />
        <ActSection active={activeStage === 4} />
        <MeasureSection active={activeStage === 5} />
        <TheLoop />
        <AtScale />
        <DiffStatement />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}
