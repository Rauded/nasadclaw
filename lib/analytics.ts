import posthog from 'posthog-js'

// Track events in PostHog
export const analytics = {
  // Track when user clicks on a pricing plan
  trackPricingClick: (priceId: string, planName: string) => {
    posthog.capture('pricing_click', {
      price_id: priceId,
      plan_name: planName,
    })
  },

  // Track when user starts checkout
  trackCheckoutStart: (priceId: string, mode: 'payment' | 'subscription') => {
    posthog.capture('checkout_start', {
      price_id: priceId,
      checkout_mode: mode,
    })
  },

  // Track when user books a call
  trackBookCall: () => {
    posthog.capture('book_call_click')
  },

  // Track waitlist signup
  trackWaitlistSignup: (city: string) => {
    posthog.capture('waitlist_signup', {
      city,
    })
  },

  // Track article view
  trackArticleView: (slug: string, title: string) => {
    posthog.capture('article_view', {
      slug,
      title,
    })
  },

  // Track external link click
  trackExternalLinkClick: (url: string, source: string) => {
    posthog.capture('external_link_click', {
      url,
      source,
    })
  },

  // Track ebook lead magnet download request
  trackEbookDownload: () => {
    posthog.capture('ebook_download')
  },

  // Track consultation booking completion (for Google Ads conversion)
  trackConsultationBooked: () => {
    posthog.capture('consultation_booked')
  },
}
