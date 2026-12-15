import { Route, Routes, useLocation } from 'react-router-dom'
import Navigation from './components/Navigation/Navigation.jsx'
import Footer from './components/Footer/Footer.jsx'
import IntroSequence from './components/IntroSequence/IntroSequence.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'
import Home from './pages/Home.jsx'
import Renderings from './pages/Renderings.jsx'
import Motion from './pages/Motion.jsx'
import Services from './pages/Services.jsx'
import Guide from './pages/Guide.jsx'
import Portfolio from './pages/Portfolio.jsx'
import Contact from './pages/Contact.jsx'
import NotFound from './pages/NotFound.jsx'

const titles = {
  '/': 'The Luminary | Jewellery Rendering Atelier',
  '/renderings': 'Renderings | The Luminary',
  '/motion': 'Motion | The Luminary',
  '/services': 'Services | The Luminary',
  '/rendering-guide': 'What is Jewellery Rendering? | The Luminary',
  '/hevin-bhagat': 'Hevin Bhagat — Portfolio | The Luminary',
  '/contact': 'Contact | The Luminary',
}

function App() {
  const { pathname } = useLocation()
  document.title = titles[pathname] ?? 'The Luminary'

  return (
    <div className="site-shell">
      <IntroSequence />
      <ScrollToTop />
      <Navigation />
      <main className="page" key={pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/renderings" element={<Renderings />} />
          <Route path="/motion" element={<Motion />} />
          <Route path="/services" element={<Services />} />
          <Route path="/rendering-guide" element={<Guide />} />
          <Route path="/hevin-bhagat" element={<Portfolio />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
