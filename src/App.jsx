import Navbar from './components/Navbar'
import ScrollProgress from './components/ScrollProgress'
import Marquee from './components/Marquee'
import Hero from './components/Hero'
import About from './components/About'
import Stats from './components/Stats'
import Events from './components/Events'
import Schedule from './components/Schedule'
import Speakers from './components/Speakers'
import Sponsors from './components/Sponsors'
import Faq from './components/Faq'
import Registration from './components/Registration'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import DiagonalDivider from './components/DiagonalDivider'

export default function App() {
  return (
    <div className="font-body">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Stats />
        <Events />
        <DiagonalDivider tone="dark" />
        <Schedule />
        <Speakers />
        <Sponsors />
        <Faq />
        <Registration />
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}
