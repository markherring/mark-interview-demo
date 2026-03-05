import { NextResponse } from 'next/server'

// Password mapping per company
// In production, this should be in environment variables or a secure database
const COMPANY_PASSWORDS: { [key: string]: string } = {
  'Acme Analytics': process.env.PASSWORD_ACME || 'test',
  'Nova Labs': process.env.PASSWORD_NOVALABS || 'test',
  // Add more companies as needed
}

export async function POST(request: Request) {
  try {
    const { password, company } = await request.json()

    const expectedPassword = COMPANY_PASSWORDS[company]

    if (!expectedPassword) {
      return NextResponse.json(
        { error: 'Company not found' },
        { status: 404 }
      )
    }

    if (password === expectedPassword) {
      return NextResponse.json({ success: true })
    } else {
      return NextResponse.json(
        { error: 'Invalid password' },
        { status: 401 }
      )
    }
  } catch (error) {
    console.error('Error in auth API:', error)
    return NextResponse.json(
      { error: 'Failed to process request' },
      { status: 500 }
    )
  }
}
