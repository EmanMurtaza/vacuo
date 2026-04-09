import Navbar from './components/Navbar'
import Hero from './components/Hero'
import BottomCards from './components/BottomCards'
import Marquee from './components/Marquee'
import Services from './components/Services'
import Process from './components/Process'
import Stats from './components/Stats'
import FAQ from './components/FAQ'
import CTA from './components/CTA'
import Footer from './components/Footer'

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260212_043536_e0d3c69f-5c0c-4533-8395-fbe962587446.mp4'

function App() {
  return (
    <>
      {/* Fixed full-screen looping muted video background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="none"
        className="fixed inset-0 w-full h-full object-cover brightness-[0.9] z-0"
        src={VIDEO_URL}
      />

      {/* All page content above the video */}
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <BottomCards />
        <Marquee />
        <Services />
        <Process />
        <Stats />
        <FAQ />
        <CTA />
        <Footer />
      </div>
    </>
  )
}

export default App
