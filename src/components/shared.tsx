import { useState, useEffect, useRef } from 'react'
import { Menu, X, ArrowRight } from 'lucide-react'
import { useNavigate, useLocation } from 'react-router-dom'
import DemoModal from './DemoModel.jsx' // adjust path if your file is elsewhere

// ─── Logo mark ────────────────────────────────────────────────────────────────

export function LogoMark({ size = 70, color = '#111318' }: { size?: number; color?: string }) {
  return (
    <img
      src="/logo-removebg-preview.png"
      alt="Noesis Bridge"
      className="logo-mark"
      style={{ width: size, height: size, display: 'block' }}
    />
  )
}

// ─── Nav ─────────────────────────────────────────────────────────────────────

export function Nav({ activePage = '' }: { activePage?: string }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [demoOpen, setDemoOpen] = useState(false)

  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  const links = [
    { label: 'Platform', path: '/platform' },
    { label: 'For Institutions', path: '/institutions' },
    { label: 'How It Works', path: '/how-it-works' },
    { label: 'Resources', path: '/resources' },
  ]

  return (
    <>
      <nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          height: '128px',
          background: scrolled ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.82)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: `1px solid ${scrolled ? '#E8E7EC' : 'transparent'}`,
          transition: 'border-color .25s, background .25s',
        }}
      >
        <div
          style={{
            maxWidth: '1160px',
            margin: '0 auto',
            padding: '0 28px',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div
            onClick={() => navigate('/')}
            style={{ display: 'flex', alignItems: 'center', gap: '9px', cursor: 'pointer' }}
          >
            <img
              src="/logo-removebg-preview.png"
              alt="Noesis Bridge"
              style={{ maxWidth: '150px', maxHeight: '100px', display: 'block' }}
            />
          </div>

          <div style={{ display: 'flex', gap: '28px', alignItems: 'center' }} className="nav-links">
            {links.map(({ label, path }) => {
              const isActive = activePage === label || location.pathname === path
              return (
                <a
                  key={label}
                  href="#"
                  onClick={(e) => {
                    e.preventDefault()
                    if (path !== '#') navigate(path)
                  }}
                  style={{
                    fontSize: '13.5px',
                    fontWeight: isActive ? 500 : 450,
                    color: isActive ? '#111318' : '#68707C',
                    textDecoration: 'none',
                    transition: 'color .15s',
                    borderBottom: isActive ? '1.5px solid #6D4AFF' : '1.5px solid transparent',
                    paddingBottom: '2px',
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) (e.currentTarget as HTMLElement).style.color = '#111318'
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) (e.currentTarget as HTMLElement).style.color = '#68707C'
                  }}
                >
                  {label}
                </a>
              )
            })}
          </div>

          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <button
              className="mobile-hamburger"
              onClick={() => setMobileOpen(!mobileOpen)}
              style={{
                display: 'none',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: '#111318',
                padding: '4px',
              }}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div
            style={{
              position: 'absolute',
              top: '68px',
              left: 0,
              right: 0,
              background: '#fff',
              borderBottom: '1px solid #E8E7EC',
              padding: '20px 24px 28px',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {links.map(({ label, path }) => (
              <a
                key={label}
                href="#"
                onClick={(e) => {
                  e.preventDefault()
                  if (path !== '#') navigate(path)
                }}
                style={{
                  fontSize: '15px',
                  fontWeight: 450,
                  color: '#111318',
                  textDecoration: 'none',
                  padding: '12px 0',
                  borderBottom: '1px solid #F3F3F5',
                }}
              >
                {label}
              </a>
            ))}
            <button
              onClick={() => {
                setDemoOpen(true)
                setMobileOpen(false)
              }}
              style={{
                marginTop: '18px',
                padding: '12px',
                background: '#111318',
                color: '#fff',
                border: 'none',
                borderRadius: '100px',
                fontSize: '14px',
                fontWeight: 500,
                cursor: 'pointer',
              }}
            >
              Book a Demo →
            </button>
          </div>
        )}
      </nav>

      <DemoModal isOpen={demoOpen} onClose={() => setDemoOpen(false)} />
    </>
  )
}

// ─── Footer ───────────────────────────────────────────────────────────────────

export function Footer() {
  return (
    <footer style={{ borderTop: '1px solid #E8E7EC', padding: '36px 28px' }}>
      <div
        style={{
          maxWidth: '1100px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '20px',
        }}
      >
        <div>
          <img
            src="/logo-removebg-preview.png"
            alt="Noesis Bridge"
            style={{ maxWidth: '150px', maxHeight: '100px', display: 'block', marginTop: '40px' }}
          />
          <p style={{ fontSize: '12px', color: '#9299A3' }}>SAT intelligence for institutions.</p>
        </div>
        <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
          {['Platform', 'For Institutions', 'Resources', 'Privacy', 'Terms'].map((l) => (
            <a
              key={l}
              href="#"
              style={{
                fontSize: '12.5px',
                color: '#9299A3',
                textDecoration: 'none',
                transition: 'color .15s',
              }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.color = '#111318')}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.color = '#9299A3')}
            >
              {l}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}

// ─── Sparkline ────────────────────────────────────────────────────────────────

export function Sparkline({ data, color = '#6D4AFF' }: { data: number[]; color?: string }) {
  const min = Math.min(...data),
    max = Math.max(...data)
  const w = 120,
    h = 40
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w
    const y = h - ((v - min) / (max - min + 1)) * (h - 6) - 3
    return `${x},${y}`
  }).join(' ')
  const id = `sg-${color.replace('#', '')}-${Math.random().toString(36).slice(2, 6)}`
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} fill="none">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.12" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={`0,${h} ${pts} ${w},${h}`} fill={`url(#${id})`} />
      <polyline
        points={pts}
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  )
}

// ─── Radial gauge ─────────────────────────────────────────────────────────────

export function RadialGauge({
  value,
  size = 72,
  color = '#6D4AFF',
}: {
  value: number
  size?: number
  color?: string
}) {
  const r = size / 2 - 6
  const circ = 2 * Math.PI * r
  const offset = circ - (value / 100) * circ
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <circle cx={size / 2} cy={size / 2} r={r} stroke="#F0F0F3" strokeWidth="5" fill="none" />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        stroke={color}
        strokeWidth="5"
        fill="none"
        strokeDasharray={circ}
        strokeDashoffset={offset}
        strokeLinecap="round"
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
        style={{ transition: 'stroke-dashoffset .9s cubic-bezier(0.22,1,0.36,1)' }}
      />
      <text
        x={size / 2}
        y={size / 2 + 5}
        textAnchor="middle"
        fontSize="14"
        fontWeight="700"
        fill="#111318"
        fontFamily="Inter,sans-serif"
      >
        {value}%
      </text>
    </svg>
  )
}

// ─── Section fade-in wrapper ──────────────────────────────────────────────────

export function FadeSection({
  children,
  delay = 0,
}: {
  children: React.ReactNode
  delay?: number
}) {
  const [vis, setVis] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVis(true)
      },
      { threshold: 0.08 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      style={{
        opacity: vis ? 1 : 0,
        transform: vis ? 'translateY(0)' : 'translateY(28px)',
        transition: `opacity .65s ease ${delay}ms, transform .65s cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  )
}





























// import { useState, useEffect, useRef } from 'react'
// import { Menu, X, ArrowRight } from 'lucide-react'
// import { useNavigate, useLocation } from 'react-router-dom'
// import DemoModal from './DemoModel.tsx' // adjust path if your file is elsewhere


// // ─── Logo mark ────────────────────────────────────────────────────────────────


// export function LogoMark({ size = 70, color = '#111318' }: { size?: number; color?: string }) {
//   return (
//     <img src="/favicon-removebg-preview.png" alt="Noesis Bridge" className="logo-mark" style={{ width: size, height: size }} />
//   )
// }


// // ─── Nav ─────────────────────────────────────────────────────────────────────


// export function Nav({ activePage = '' }: { activePage?: string }) {
//   const [mobileOpen, setMobileOpen] = useState(false)
//   const [scrolled, setScrolled] = useState(false)
//   const [demoOpen, setDemoOpen] = useState(false)

//   const navigate = useNavigate()
//   const location = useLocation()

//   useEffect(() => {
//     const fn = () => setScrolled(window.scrollY > 12)
//     window.addEventListener('scroll', fn)
//     return () => window.removeEventListener('scroll', fn)
//   }, [])

//   useEffect(() => { setMobileOpen(false) }, [location.pathname])

//   const links = [
//     { label: 'Platform', path: '/platform' },
//     { label: 'For Institutions', path: '/institutions' },
//     { label: 'How It Works', path: '/how-it-works' },
//     { label: 'Resources', path: '/resources' },
//   ]

//   return (
//     <>
//       <nav style={{
//         position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50, height: '128px',
//         background: scrolled ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.82)',
//         backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
//         borderBottom: `1px solid ${scrolled ? '#E8E7EC' : 'transparent'}`,
//         transition: 'border-color .25s, background .25s',
//       }}>
//         <div style={{ maxWidth: '1160px', margin: '0 auto', padding: '0 28px', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
//           <div
//             onClick={() => navigate('/')}
//             style={{ display: 'flex', alignItems: 'center', gap: '9px', cursor: 'pointer' }}
//           >
//              <div className="flex flex-center gap-9 cursor-pointer max-w-[150px] max-h-[100px]">
//               <img src="./public/logo-removebg-preview.png" alt="Noesis Bridge" className="max-w-full max-h-full" />
//              </div>
//           </div>

//           <div style={{ display: 'flex', gap: '28px', alignItems: 'center' }} className="nav-links">
//             {links.map(({ label, path }) => {
//               const isActive = activePage === label || location.pathname === path
//               return (
//                 <a
//                   key={label}
//                   href="#"
//                   onClick={e => { e.preventDefault(); if (path !== '#') navigate(path) }}
//                   style={{
//                     fontSize: '13.5px', fontWeight: isActive ? 500 : 450,
//                     color: isActive ? '#111318' : '#68707C',
//                     textDecoration: 'none', transition: 'color .15s',
//                     borderBottom: isActive ? '1.5px solid #6D4AFF' : '1.5px solid transparent',
//                     paddingBottom: '2px',
//                   }}
//                   onMouseEnter={e => { if (!isActive) (e.currentTarget as HTMLElement).style.color = '#111318' }}
//                   onMouseLeave={e => { if (!isActive) (e.currentTarget as HTMLElement).style.color = '#68707C' }}
//                 >{label}</a>
//               )
//             })}
//           </div>

//           <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
//             <button
//               className="mobile-hamburger"
//               onClick={() => setMobileOpen(!mobileOpen)}
//               style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', color: '#111318', padding: '4px' }}
//             >
//               {mobileOpen ? <X size={20} /> : <Menu size={20} />}
//             </button>
//           </div>
//         </div>

//         {mobileOpen && (
//           <div style={{ position: 'absolute', top: '68px', left: 0, right: 0, background: '#fff', borderBottom: '1px solid #E8E7EC', padding: '20px 24px 28px', display: 'flex', flexDirection: 'column' }}>
//             {links.map(({ label, path }) => (
//               <a key={label} href="#"
//                 onClick={e => { e.preventDefault(); if (path !== '#') navigate(path) }}
//                 style={{ fontSize: '15px', fontWeight: 450, color: '#111318', textDecoration: 'none', padding: '12px 0', borderBottom: '1px solid #F3F3F5' }}
//               >{label}</a>
//             ))}
//             <button
//               onClick={() => {
//                 setDemoOpen(true)
//                 setMobileOpen(false)
//               }}
//               style={{ marginTop: '18px', padding: '12px', background: '#111318', color: '#fff', border: 'none', borderRadius: '100px', fontSize: '14px', fontWeight: 500, cursor: 'pointer' }}
//             >
//               Book a Demo →
//             </button>
//           </div>
//         )}
//       </nav>

//       <DemoModal isOpen={demoOpen} onClose={() => setDemoOpen(false)} />
//     </>
//   )
// }


// // ─── Footer ───────────────────────────────────────────────────────────────────


// export function Footer() {
//   return (
//     <footer style={{ borderTop: '1px solid #E8E7EC', padding: '36px 28px' }}>
//       <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px' }}>
//         <div>
//           {/* <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '5px' }}>
//             <LogoMark size={20} />
//             <span style={{ fontSize: '13.5px', fontWeight: 600, color: '#111318', letterSpacing: '-0.02em' }}>
//               Noesis <span style={{ color: '#6D4AFF' }}>Nexus</span>
//             </span>
//           </div> */}
//           <div className="flex flex-center gap-9 cursor-pointer mt-10">
//               <img src="./public/logo-removebg-preview.png" alt="Noesis Bridge" className="max-w-[150px] max-h-[100px]" />
//           </div>
//           <p style={{ fontSize: '12px', color: '#9299A3' }}>SAT intelligence for institutions.</p>
//         </div>
//         <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
//           {['Platform', 'For Institutions', 'Resources', 'Privacy', 'Terms'].map(l => (
//             <a key={l} href="#" style={{ fontSize: '12.5px', color: '#9299A3', textDecoration: 'none', transition: 'color .15s' }}
//               onMouseEnter={e => ((e.target as HTMLElement).style.color = '#111318')}
//               onMouseLeave={e => ((e.target as HTMLElement).style.color = '#9299A3')}
//             >{l}</a>
//           ))}
//         </div>
//       </div>
//     </footer>
//   )
// }


// // ─── Sparkline ────────────────────────────────────────────────────────────────


// export function Sparkline({ data, color = '#6D4AFF' }: { data: number[]; color?: string }) {
//   const min = Math.min(...data), max = Math.max(...data)
//   const w = 120, h = 40
//   const pts = data.map((v, i) => {
//     const x = (i / (data.length - 1)) * w
//     const y = h - ((v - min) / (max - min + 1)) * (h - 6) - 3
//     return `${x},${y}`
//   }).join(' ')
//   const id = `sg-${color.replace('#', '')}-${Math.random().toString(36).slice(2,6)}`
//   return (
//     <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} fill="none">
//       <defs>
//         <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
//           <stop offset="0%" stopColor={color} stopOpacity="0.12" />
//           <stop offset="100%" stopColor={color} stopOpacity="0" />
//         </linearGradient>
//       </defs>
//       <polygon points={`0,${h} ${pts} ${w},${h}`} fill={`url(#${id})`} />
//       <polyline points={pts} stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
//     </svg>
//   )
// }


// // ─── Radial gauge ─────────────────────────────────────────────────────────────


// export function RadialGauge({ value, size = 72, color = '#6D4AFF' }: { value: number; size?: number; color?: string }) {
//   const r = size / 2 - 6
//   const circ = 2 * Math.PI * r
//   const offset = circ - (value / 100) * circ
//   return (
//     <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
//       <circle cx={size / 2} cy={size / 2} r={r} stroke="#F0F0F3" strokeWidth="5" fill="none" />
//       <circle cx={size / 2} cy={size / 2} r={r} stroke={color} strokeWidth="5" fill="none"
//         strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
//         transform={`rotate(-90 ${size / 2} ${size / 2})`}
//         style={{ transition: 'stroke-dashoffset .9s cubic-bezier(0.22,1,0.36,1)' }}
//       />
//       <text x={size / 2} y={size / 2 + 5} textAnchor="middle" fontSize="14" fontWeight="700" fill="#111318" fontFamily="Inter,sans-serif">{value}%</text>
//     </svg>
//   )
// }


// // ─── Section fade-in wrapper ──────────────────────────────────────────────────


// export function FadeSection({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
//   const [vis, setVis] = useState(false)
//   const ref = useRef<HTMLDivElement>(null)

//   useEffect(() => {
//     const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true) }, { threshold: 0.08 })
//     if (ref.current) obs.observe(ref.current)
//     return () => obs.disconnect()
//   }, [])

//   return (
//     <div ref={ref} style={{
//       opacity: vis ? 1 : 0,
//       transform: vis ? 'translateY(0)' : 'translateY(28px)',
//       transition: `opacity .65s ease ${delay}ms, transform .65s cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
//     }}>
//       {children}
//     </div>
//   )
// }