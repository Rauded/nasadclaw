import { NextRequest, NextResponse } from 'next/server'
import { appendToEbookLeads } from '@/lib/google-sheets'
import nodemailer from 'nodemailer'

// Update this when the PDF filename changes
const EBOOK_URL = 'https://nasadclaw.cz/OpenClaw%2098%20UseCases%20%2B%20Intelligence%20report.pdf'

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json()

    if (!email || typeof email !== 'string') {
      return NextResponse.json(
        { error: 'Email je povinný' },
        { status: 400 }
      )
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Zadejte platnou e-mailovou adresu' },
        { status: 400 }
      )
    }

    // Save to Google Sheets (must succeed)
    await appendToEbookLeads(email)

    // Send emails if SMTP is configured (non-blocking)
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

        // Email TO THE CUSTOMER with download link
        await transporter.sendMail({
          from: process.env.SMTP_FROM || process.env.SMTP_USER,
          to: email,
          subject: 'Váš e-book: 98 způsobů využití OpenClaw + intelligence report',
          html: `
            <div style="font-family: sans-serif; max-width: 560px; margin: 0 auto; color: #111;">
              <h2 style="font-size: 20px; margin-bottom: 8px;">Děkujeme za zájem!</h2>
              <p style="color: #555; line-height: 1.6; margin-bottom: 24px;">
                Váš e-book je připraven ke stažení. Klikněte na tlačítko níže:
              </p>
              <p style="margin: 24px 0;">
                <a href="${EBOOK_URL}"
                   style="background: #111; color: #fff; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: 600; font-size: 15px;">
                  Stáhnout e-book (PDF)
                </a>
              </p>
              <p style="color: #888; font-size: 13px; line-height: 1.6;">
                Pokud tlačítko nefunguje, zkopírujte tento odkaz do prohlížeče:<br/>
                <a href="${EBOOK_URL}" style="color: #555;">${EBOOK_URL}</a>
              </p>
              <hr style="border: none; border-top: 1px solid #eee; margin: 32px 0;" />
              <p style="color: #aaa; font-size: 12px;">
                NasadClaw · nasadclaw.cz
              </p>
            </div>
          `,
        })

        // Admin notification
        await transporter.sendMail({
          from: process.env.SMTP_FROM || process.env.SMTP_USER,
          to: process.env.NOTIFICATION_EMAIL || process.env.SMTP_USER,
          subject: `NasadClaw Ebook Lead: ${email}`,
          text: `Nový zájemce si vyžádal e-book!\n\nEmail: ${email}`,
          html: `
            <h2>Nový ebook lead</h2>
            <p><strong>Email:</strong> ${email}</p>
          `,
        })
      } catch (emailError) {
        console.error('Ebook email send failed:', emailError)
      }
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Ebook submission error:', error)
    return NextResponse.json(
      { error: 'Nepodařilo se odeslat žádost. Zkuste to prosím znovu.' },
      { status: 500 }
    )
  }
}
