export const SITE_CONFIG = {
  name: 'NasadClaw',
  url: 'https://nasadclaw.cz',
  locale: 'cs_CZ',
  language: 'cs',
  email: 'info@nasadclaw.cz',
  description: 'Nasazujeme a udržujeme AI asistenty pro váš tým – na vašem hardwaru, zabezpečené od prvního dne.',
  shortDescription: 'Profesionální nasazení AI asistenta OpenClaw',
}

export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    logo: `${SITE_CONFIG.url}/icon.png`,
    email: SITE_CONFIG.email,
    description: 'Profesionální nasazení a správa AI asistentů OpenClaw pro firmy v České republice a na Slovensku.',
    areaServed: ['CZ', 'SK'],
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'CZ',
      addressRegion: 'Praha'
    }
  }
}

export function generateLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE_CONFIG.url}/#business`,
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    email: SITE_CONFIG.email,
    description: 'Osobní instalace a správa AI asistentů OpenClaw. Praha, Brno, Bratislava.',
    priceRange: '4900-9990 CZK',
    areaServed: [
      { '@type': 'City', name: 'Praha' },
      { '@type': 'City', name: 'Brno' },
      { '@type': 'City', name: 'Bratislava' }
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Služby NasadClaw',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Vzdálené nasazení AI agenta',
            description: 'Vzdálené nasazení, zabezpečení + 14-dní intenzivní podpory'
          },
          price: '4900',
          priceCurrency: 'CZK'
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Osobní nastavení',
            description: 'Praha, Brno, Bratislava. Zabezpečení + 14-dní intenzivní podpory'
          },
          price: '7490',
          priceCurrency: 'CZK'
        }
      ]
    }
  }
}

export function generateFAQSchema() {
  const faqs = [
    {
      question: "Co je OpenClaw?",
      answer: "Open-source AI asistent, který dokáže třídit e-maily, plánovat schůzky, navrhovat odpovědi a automatizovat pracovní postupy napříč vašimi nástroji – běžící na vašem vlastním hardwaru."
    },
    {
      question: "Co je zahrnuto v implementaci?",
      answer: "Instalace a zabezpečení, integrace e-mailu a kalendáře, až 3 kritické pracovní postupy, dokumentace a 14 dní intenzivní podpory. Pro osobní nastavení (Praha/Brno/Bratislava) přijedeme k vám."
    },
    {
      question: "Jak dlouho trvá nastavení?",
      answer: "Očekávejte 5–8 hodin celkem pro většinu týmů, zejména při nasazení více agentů. Spuštění proběhne tentýž den, obvykle během jedné nebo dvou relací."
    },
    {
      question: "Nabízíte podporu po nastavení?",
      answer: "Každý zákazník získá vyhrazený kanál Slack pro přímou podporu. Implementace zahrnuje 14 dní intenzivní podpory. Pro průběžné monitorování, aktualizace a podporu budete potřebovat plán řízené péče."
    },
    {
      question: "Je OpenClaw bezpečný?",
      answer: "Nikdy to není 100% bezpečné, je to AI s přístupem k vašemu e-mailu a kalendáři. Konfigurujeme ho tak, aby prošel bezpečnostní kontrolou: auditní záznamy, řízení přístupu, zabezpečení podle oficiálního průvodce."
    },
    {
      question: "Jaký přístup potřebujete během nastavení?",
      answer: "Dočasný přístup k zařízení/síti a účtům, které připojujete (e-mail, kalendář, zprávy). Používáme princip nejmenších oprávnění a doporučujeme rotaci pověření po spuštění."
    },
    {
      question: "Provádíte nasazení více agentů?",
      answer: "Ano – to je běžný případ pro týmy s 4–50 zaměstnanci. Pomůžeme rozhodnout, které role potřebují vlastního agenta oproti sdíleným pracovním postupům."
    }
  ]

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  }
}

export function generateHowToSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'Jak nasadit AI asistenta s NasadClaw',
    description: 'Proces nasazení AI asistenta OpenClaw ve třech krocích.',
    step: [
      {
        '@type': 'HowToStep',
        position: 1,
        name: 'Úvodní konzultace',
        text: 'Seznámíme se s vašimi potřebami a navrhneme optimální řešení pro váš tým.'
      },
      {
        '@type': 'HowToStep',
        position: 2,
        name: 'Nasazení',
        text: 'Instalace, konfigurace a spuštění AI asistenta na vašem hardwaru.'
      },
      {
        '@type': 'HowToStep',
        position: 3,
        name: 'Stabilní provoz',
        text: '14 dní intenzivní podpory a ladění pro optimální výkon.'
      }
    ]
  }
}

export function generateArticleSchema(article: {
  title: string
  description: string
  slug: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    url: `${SITE_CONFIG.url}/clanky/${article.slug}`,
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url
    },
    inLanguage: SITE_CONFIG.language
  }
}
