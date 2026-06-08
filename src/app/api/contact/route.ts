import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import { z } from 'zod'

export const runtime = 'nodejs'

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(20),
})

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

export async function POST(req: NextRequest) {
  try {
    const body: unknown = await req.json()
    const { name, email, message } = schema.parse(body)
    const apiKey = process.env.RESEND_API_KEY
    const contactEmail = process.env.CONTACT_EMAIL
    const fromEmail = process.env.CONTACT_FROM_EMAIL ?? 'onboarding@resend.dev'

    if (!apiKey || !contactEmail) {
      return NextResponse.json({ error: 'Contact email is not configured' }, { status: 503 })
    }

    const resend = new Resend(apiKey)
    const safeName = escapeHtml(name)
    const safeEmail = escapeHtml(email)
    const safeMessage = escapeHtml(message).replace(/\n/g, '<br>')

    await resend.emails.send({
      from: `AXIOM Portfolio <${fromEmail}>`,
      to: [contactEmail],
      subject: `New message from ${name}`,
      html: `
        <div style="font-family:monospace;background:#0A0A10;color:#F2F2FA;padding:32px;border:1px solid #252535">
          <h2 style="color:#00E5A0;margin:0 0 24px">New Portfolio Message</h2>
          <p><strong>From:</strong> ${safeName} &lt;${safeEmail}&gt;</p>
          <p style="margin-top:16px;line-height:1.8">${safeMessage}</p>
        </div>
      `,
      reply_to: email,
    })

    return NextResponse.json({ success: true })
  } catch (error: unknown) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Invalid data' }, { status: 400 })
    }

    return NextResponse.json({ error: 'Failed to send' }, { status: 500 })
  }
}
