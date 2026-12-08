import CtaBanner from '../components/home/CtaBanner.jsx'
import Hero from '../components/home/Hero.jsx'
import HowItWorks from '../components/home/HowItWorks.jsx'
import Marquee from '../components/home/Marquee.jsx'
import ServicesPreview from '../components/home/ServicesPreview.jsx'
import WhyUs from '../components/home/WhyUs.jsx'

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <ServicesPreview />
      <HowItWorks />
      <WhyUs />
      <CtaBanner />
    </>
  )
}
