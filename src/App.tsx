import Navbar from './components/Navbar'
import HeroContent from './components/HeroContent'
import ImageMarquee from './components/ImageMarquee'
import BottomSection from './components/BottomSection'

export default function App() {
  return (
    <div className="min-h-screen bg-white overflow-hidden">
      <Navbar />
      <HeroContent />
      <ImageMarquee />
      <BottomSection />
    </div>
  )
}
