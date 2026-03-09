'use client'

import { useState } from 'react'
import { ArrowRight, Loader2 } from 'lucide-react'
import { analytics } from '@/lib/analytics'

type ServiceItem = {
  title: string
  subtitle: string
  price: string
  priceId: string
  mode: 'payment' | 'subscription'
  badge?: string
  priceSuffix?: string
}

const getStartedServices: ServiceItem[] = [
  {
    title: "Nasaďte svého prvního agenta",
    subtitle: "Vzdálené nasazení, zabezpečení + 14-dní intenzivní podpory",
    price: "4 900 CZK",
    priceId: "remote-deploy",
    mode: "payment"
  },
  {
    title: "Osobní nastavení",
    subtitle: "Praha · Brno · Bratislava, zabezpečení + 14-dní intenzivní podpory",
    price: "7 490 CZK",
    priceId: "in-person",
    mode: "payment"
  },
  {
    title: "Přidat dalšího agenta",
    subtitle: "CEO, EA, Prodej, Finance",
    price: "+4 900 CZK",
    priceId: "additional-agent",
    mode: "payment"
  }
]

const managedCareServices: ServiceItem[] = [
  {
    title: "Care Standard",
    badge: "NEJOBLÍBENĚJŠÍ",
    subtitle: "Až 2 agenti, monitoring, podpora, 2 hod/měs",
    price: "2490 CZK",
    priceSuffix: "/měs",
    priceId: "care-standard",
    mode: "subscription"
  },
  {
    title: "Care Plus",
    subtitle: "Až 5 agentů, prioritní podpora, měsíční revize, 6 hod/měs",
    price: "4990 CZK",
    priceSuffix: "/měs",
    priceId: "care-plus",
    mode: "subscription"
  },
  {
    title: "Care Enterprise",
    subtitle: "SLA, firemní standardy, audit logy, bezpečnostní revize",
    price: "9990 CZK",
    priceSuffix: "/měs",
    priceId: "care-enterprise",
    mode: "subscription"
  }
]

export default function Services() {
  const [activeTab, setActiveTab] = useState<'start' | 'care'>('start')
  const [loadingPriceId, setLoadingPriceId] = useState<string | null>(null)

  const services = activeTab === 'start' ? getStartedServices : managedCareServices

  const handleCheckout = async (service: ServiceItem) => {
    setLoadingPriceId(service.priceId)
    analytics.trackCheckoutStart(service.priceId, service.mode)

    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ priceId: service.priceId, mode: service.mode }),
      })

      const data = await response.json()

      if (data.url) {
        window.location.href = data.url
      } else {
        console.error('Failed to create checkout session')
        setLoadingPriceId(null)
      }
    } catch (error) {
      console.error('Checkout error:', error)
      setLoadingPriceId(null)
    }
  }

  const handleBookCall = () => {
    analytics.trackBookCall()
  }

  const handleTabChange = (tab: 'start' | 'care') => {
    setActiveTab(tab)
  }

  return (
    <section id="sluzby" className="py-12 px-6">
      <div className="max-w-xl mx-auto">

        {/* Not sure which plan card */}
        <a
          href="https://cal.eu/eduardhv/nasadclaw"
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleBookCall}
          className="block border border-border rounded-xl p-5 mb-5 hover:bg-white/5 transition-colors"
        >
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-base font-medium text-foreground mb-1">Nevíte, který plán zvolit?</h3>
              <p className="text-sm text-muted-foreground">
                Krátký 15 minutový úvodní hovor, během kterého to společne vyřešíme
              </p>
            </div>
            <span className="flex items-center gap-1 text-foreground text-sm whitespace-nowrap">
              Rezervovat hovor <ArrowRight size={14} />
            </span>
          </div>
        </a>

        {/* Tab buttons */}
        <div className="flex gap-0 mb-6 border border-border rounded-full p-1">
          <button
            type="button"
            onClick={() => handleTabChange('start')}
            className={`flex-1 py-2 rounded-full text-base font-medium text-center transition-all ${activeTab === 'start'
              ? 'bg-foreground text-background'
              : 'text-foreground hover:bg-white/5'
              }`}
          >
            Začít
          </button>
          <button
            type="button"
            onClick={() => handleTabChange('care')}
            className={`flex-1 py-2 rounded-full text-base font-medium text-center transition-all ${activeTab === 'care'
              ? 'bg-foreground text-background'
              : 'text-foreground hover:bg-white/5'
              }`}
          >
            Řízená péče
          </button>
        </div>

        {/* Pricing cards */}
        <div key={activeTab} className="space-y-2 mb-5">
          {services.map((service) => (
            <button
              type="button"
              key={service.priceId}
              onClick={() => handleCheckout(service)}
              disabled={loadingPriceId !== null}
              className="w-full flex items-center justify-between p-4 border border-border rounded-xl hover:bg-white/5 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed text-left"
            >
              <div>
                <div className="flex items-center gap-2 mb-0.5">
                  <h3 className="text-base font-medium text-foreground tracking-tight">{service.title}</h3>
                  {service.badge && (
                    <span className="text-xs px-1.5 py-0.5 rounded-full border border-green-500 text-green-500">
                      {service.badge}
                    </span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">{service.subtitle}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-base text-foreground font-medium">
                  {service.price}
                  {service.priceSuffix && (
                    <span className="text-muted-foreground font-normal">{service.priceSuffix}</span>
                  )}
                </span>
                {loadingPriceId === service.priceId ? (
                  <Loader2 size={16} className="text-muted-foreground animate-spin" />
                ) : (
                  <ArrowRight size={16} className="text-muted-foreground" />
                )}
              </div>
            </button>
          ))}
        </div>

        {/* Book a free call button */}
        <div className="mb-6">
          <a
            href="https://cal.eu/eduardhv/nasadclaw"
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleBookCall}
            className="block w-full bg-foreground text-background p-4 rounded-xl text-base font-medium text-center hover:opacity-80 transition-opacity"
          >
            Rezervovat bezplatný hovor
          </a>
        </div>

        <div className="text-center text-sm text-muted-foreground space-y-1">
          <p>
            Hardware není zahrnut v ceně. Doporučujeme například Mac mini (~16 000 CZK), případně můžete využít vlastní zařízení.
          </p>
          <p>
            Implementace zahrnuje 14 denní intenzivní podpory. Průběžná podpora vyžaduje Plán řízené péče.
          </p>
        </div>
      </div>
    </section>
  )
}
