import { NextRequest, NextResponse } from 'next/server'
import { appendToWaitlist } from '@/lib/google-sheets'
import nodemailer from 'nodemailer'

export async function POST(request: NextRequest) {
  try {
    const { email, city, useCase } = await request.json()

    if (!email || !city) {
      return NextResponse.json(
        { error: 'Email and city are required' },
        { status: 400 }
      )
    }

    // Save to Google Sheets (this must succeed)
    await appendToWaitlist({ email, city, useCase })

    // Try to send notification email (non-blocking)
    if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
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

        await transporter.sendMail({
          from: process.env.SMTP_FROM || process.env.SMTP_USER,
          to: process.env.NOTIFICATION_EMAIL || process.env.SMTP_USER,
          subject: `NasadClaw Waitlist: ${city}`,
          text: `Nový zájemce se přidal na waitlist!\n\nEmail: ${email}\nMěsto: ${city}\nUse case: ${useCase || 'neuvedeno'}`,
          html: `
            <h2>Nový zájemce na waitlistu</h2>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Město:</strong> ${city}</p>
            <p><strong>Use case:</strong> ${useCase || 'neuvedeno'}</p>
          `,
        })
      } catch (emailError) {
        // Log email error but don't fail the request - data is saved
        console.error('Email notification failed:', emailError)
      }
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Waitlist submission error:', error)
    return NextResponse.json(
      { error: 'Failed to submit to waitlist' },
      { status: 500 }
    )
  }
}
