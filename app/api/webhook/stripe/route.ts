import { NextRequest, NextResponse } from 'next/server'
import { getStripe } from '@/lib/stripe'
import nodemailer from 'nodemailer'
import Stripe from 'stripe'

const stripe = getStripe()

export async function POST(request: NextRequest) {
  const body = await request.text()
  const signature = request.headers.get('stripe-signature')

  if (!signature) {
    return NextResponse.json({ error: 'Missing signature' }, { status: 400 })
  }

  let event: Stripe.Event

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    )
  } catch (err) {
    console.error('Webhook signature verification failed:', err)
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session

    // Send email notification
    await sendPaymentNotification(session)
  }

  return NextResponse.json({ received: true })
}

async function sendPaymentNotification(session: Stripe.Checkout.Session) {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.log('SMTP not configured, skipping email notification')
    return
  }

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 465,
      secure: true,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })

    const amount = session.amount_total ? (session.amount_total / 100).toLocaleString('cs-CZ') : 'N/A'
    const currency = session.currency?.toUpperCase() || 'CZK'
    const customerEmail = session.customer_details?.email || 'neuvedeno'
    const customerName = session.customer_details?.name || 'neuvedeno'
    const mode = session.mode === 'subscription' ? 'Předplatné' : 'Jednorázová platba'

    await transporter.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: process.env.NOTIFICATION_EMAIL || process.env.SMTP_USER,
      subject: `💰 NasadClaw: Nová platba ${amount} ${currency}`,
      text: `Nová platba!\n\nČástka: ${amount} ${currency}\nTyp: ${mode}\nZákazník: ${customerName}\nEmail: ${customerEmail}\n\nStripe Session ID: ${session.id}`,
      html: `
        <h2>💰 Nová platba na NasadClaw!</h2>
        <table style="border-collapse: collapse; margin: 20px 0;">
          <tr>
            <td style="padding: 8px; border: 1px solid #ddd;"><strong>Částka:</strong></td>
            <td style="padding: 8px; border: 1px solid #ddd;">${amount} ${currency}</td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #ddd;"><strong>Typ:</strong></td>
            <td style="padding: 8px; border: 1px solid #ddd;">${mode}</td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #ddd;"><strong>Zákazník:</strong></td>
            <td style="padding: 8px; border: 1px solid #ddd;">${customerName}</td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #ddd;"><strong>Email:</strong></td>
            <td style="padding: 8px; border: 1px solid #ddd;">${customerEmail}</td>
          </tr>
        </table>
        <p style="color: #666; font-size: 12px;">Session ID: ${session.id}</p>
      `,
    })

    console.log('Payment notification email sent')
  } catch (error) {
    console.error('Failed to send payment notification:', error)
  }
}
