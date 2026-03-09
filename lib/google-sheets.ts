import { google } from 'googleapis'

// Lazy initialization to avoid build-time errors
let sheetsInstance: ReturnType<typeof google.sheets> | null = null

function getSheets() {
  if (!sheetsInstance) {
    if (!process.env.GOOGLE_SHEETS_CLIENT_EMAIL || !process.env.GOOGLE_SHEETS_PRIVATE_KEY) {
      throw new Error('Google Sheets credentials not configured')
    }

    const auth = new google.auth.JWT({
      email: process.env.GOOGLE_SHEETS_CLIENT_EMAIL,
      key: process.env.GOOGLE_SHEETS_PRIVATE_KEY.replace(/\\n/g, '\n'),
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    })

    sheetsInstance = google.sheets({ version: 'v4', auth })
  }
  return sheetsInstance
}

export async function appendToEbookLeads(email: string) {
  const sheets = getSheets()
  const timestamp = new Date().toLocaleString('cs-CZ', { timeZone: 'Europe/Prague' })

  await sheets.spreadsheets.values.append({
    spreadsheetId: process.env.GOOGLE_SHEETS_SPREADSHEET_ID,
    range: 'Ebook Leads!A:B',
    valueInputOption: 'USER_ENTERED',
    requestBody: {
      values: [[timestamp, email]],
    },
  })
}

export async function appendToWaitlist(data: {
  email: string
  city: string
  useCase: string
}) {
  const sheets = getSheets()
  const timestamp = new Date().toLocaleString('cs-CZ', { timeZone: 'Europe/Prague' })

  await sheets.spreadsheets.values.append({
    spreadsheetId: process.env.GOOGLE_SHEETS_SPREADSHEET_ID,
    range: 'A:D',
    valueInputOption: 'USER_ENTERED',
    requestBody: {
      values: [[timestamp, data.email, data.city, data.useCase || '']],
    },
  })
}
