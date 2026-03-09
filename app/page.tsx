import Hero from '@/components/Hero'
import WhatIsAgent from '@/components/WhatIsAgent'
import Testimonials from '@/components/Testimonials'
import WhyUs from '@/components/WhyUs'
import BuiltFor from '@/components/BuiltFor'
import AlwaysOn from '@/components/AlwaysOn'
import SecurityFirst from '@/components/SecurityFirst'
import Guarantee from '@/components/Guarantee'
import AfterPurchase from '@/components/AfterPurchase'
import Services from '@/components/Services'
import HowItWorks from '@/components/HowItWorks'
import FAQ from '@/components/FAQ'
import Footer from '@/components/Footer'
import { JsonLd } from '@/components/JsonLd'
import {
  generateOrganizationSchema,
  generateLocalBusinessSchema,
  generateFAQSchema,
  generateHowToSchema,
} from '@/lib/seo'

export default function Home() {
  return (
    <>
      <JsonLd data={generateOrganizationSchema()} />
      <JsonLd data={generateLocalBusinessSchema()} />
      <JsonLd data={generateFAQSchema()} />
      <JsonLd data={generateHowToSchema()} />
      <main>
        <Hero />
        <BuiltFor />
        <AlwaysOn />
        <WhatIsAgent />
        <HowItWorks />
        <Testimonials />
        <WhyUs />
        <SecurityFirst />
        <Services />
        <Guarantee />
        <AfterPurchase />
        <FAQ />
      </main>
      <Footer />
    </>
  )
}
