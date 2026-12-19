import { MotionConfig } from 'framer-motion'
import { useState } from 'react'
import { AboutSection } from './components/AboutSection'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'
import { GallerySection } from './components/GallerySection'
import { HeroSection } from './components/HeroSection'
import { Navbar } from './components/Navbar'
import { ProductsSection } from './components/ProductsSection'
import { ReviewsSection } from './components/ReviewsSection'
import { ServicesSection } from './components/ServicesSection'
import { ShowcaseSection } from './components/ShowcaseSection'
import type { WoodFinishId } from './data/showroomData'

export function App() {
  const [showcaseFinish, setShowcaseFinish] = useState<WoodFinishId>('teak')

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-[#101010] text-[#F7F3EC]">
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <ProductsSection onSelectShowcaseFinish={setShowcaseFinish} />
          <ShowcaseSection
            woodFinish={showcaseFinish}
            onChangeWoodFinish={setShowcaseFinish}
          />
          <ServicesSection />
          <GallerySection />
          <ReviewsSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}

export default App
