import { NextRequest, NextResponse } from 'next/server'
import { getStripe, STRIPE_PRICES, StripePriceId } from '@/lib/stripe'

export async function POST(request: NextRequest) {
  try {
    const { priceId, mode } = await request.json() as {
      priceId: StripePriceId
      mode: 'payment' | 'subscription'
    }

    const stripePriceId = STRIPE_PRICES[priceId]

    if (!stripePriceId) {
      return NextResponse.json(
        { error: 'Invalid price ID' },
        { status: 400 }
      )
    }

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'
    const stripe = getStripe()

    const session = await stripe.checkout.sessions.create({
      mode,
      payment_method_types: ['card'],
      line_items: [
        {
          price: stripePriceId,
          quantity: 1,
        },
      ],
      success_url: `${baseUrl}/dekujeme?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}/#sluzby`,
      locale: 'cs',
      allow_promotion_codes: true,
    })

    return NextResponse.json({ url: session.url })
  } catch (error) {
    console.error('Stripe checkout error:', error)
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    )
  }
}
