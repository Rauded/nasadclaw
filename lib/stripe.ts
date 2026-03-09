import Stripe from 'stripe'

// Lazy initialization to avoid build-time errors
let stripeInstance: Stripe | null = null

export function getStripe(): Stripe {
  if (!stripeInstance) {
    if (!process.env.STRIPE_SECRET_KEY) {
      throw new Error('STRIPE_SECRET_KEY is not set')
    }
    stripeInstance = new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: '2026-01-28.clover',
      typescript: true,
    })
  }
  return stripeInstance
}

// Product IDs mapped to environment variables
export const STRIPE_PRICES = {
  // Get Started
  'remote-deploy': process.env.STRIPE_PRICE_REMOTE_DEPLOY,
  'in-person': process.env.STRIPE_PRICE_IN_PERSON,
  'additional-agent': process.env.STRIPE_PRICE_ADDITIONAL_AGENT,
  // Managed Care (subscriptions)
  'care-standard': process.env.STRIPE_PRICE_CARE_STANDARD,
  'care-plus': process.env.STRIPE_PRICE_CARE_PLUS,
  'care-enterprise': process.env.STRIPE_PRICE_CARE_ENTERPRISE,
} as const

export type StripePriceId = keyof typeof STRIPE_PRICES
