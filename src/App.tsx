import { HashRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Platform from './pages/Platform'
import Institutions from './pages/Institutions'
import HowItWorks from './pages/HowItWorks'
import Resources from './pages/Resources'

const css = `
  @keyframes fadeSlideIn {
    from { opacity: 0; transform: translateY(8px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes floatY {
    0%, 100% { transform: translateY(0); }
    50%       { transform: translateY(-8px); }
  }
  @media (max-width: 960px) {
    .nav-links        { display: none !important; }
    .mobile-hamburger { display: flex !important; }
    .hero-layout      { flex-direction: column !important; gap: 52px !important; align-items: flex-start !important; }
    .hero-card-wrap   { width: 100% !important; max-width: 380px !important; }
    .two-col-grid     { grid-template-columns: 1fr !important; gap: 52px !important; }
    .four-col-grid    { grid-template-columns: 1fr 1fr !important; }
    .six-col-grid     { grid-template-columns: repeat(3,1fr) !important; }
    .dash-sidebar     { display: none !important; }
    .dash-inner-grid  { grid-template-columns: 1fr !important; }
    .tab-grid         { grid-template-columns: 1fr !important; }
    .score-grid       { grid-template-columns: 1fr 1fr 1fr !important; }
    .insight-grid     { grid-template-columns: 1fr 1fr !important; }
    .subdomain-grid   { grid-template-columns: 1fr !important; }
    .loop-flow        { flex-direction: column !important; gap: 12px !important; align-items: center !important; }
  }
  @media (max-width: 600px) {
    .four-col-grid  { grid-template-columns: 1fr !important; }
    .six-col-grid   { grid-template-columns: 1fr 1fr !important; }
    .score-grid     { grid-template-columns: 1fr 1fr !important; }
    .insight-grid   { grid-template-columns: 1fr !important; }
  }
`

export default function App() {
  return (
    <>
      <style>{css}</style>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/platform" element={<Platform />} />
          <Route path="/institutions" element={<Institutions />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/resources" element={<Resources />} />
        </Routes>
      </HashRouter>
    </>
  )
}
