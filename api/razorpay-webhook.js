/* ============================================================
   Razorpay webhook → email the full-edition PDF to the buyer.

   Flow: buyer clicks the Razorpay link inside the free sample PDF → pays →
   Razorpay calls POST /api/razorpay-webhook with event "payment.captured" →
   this function checks Razorpay's signature, works out which eBook was bought
   from the amount, and emails the PDF (as an attachment) through Resend.

   Environment variables (Vercel → Project → Settings → Environment Variables):
     RAZORPAY_WEBHOOK_SECRET   the secret you typed when creating the webhook in Razorpay
     RESEND_API_KEY            from resend.com → API Keys
     MAIL_FROM                 e.g. "HireReady <books@yourdomain.com>" (domain verified in Resend)
     FAANG_DSA_FULL_PDF_URL    private URL of the full edition PDF (never put it in public/ or src/)
   ============================================================ */
import { createHmac, timingSafeEqual } from 'node:crypto'

/* One entry per eBook sold through Razorpay. amount is in paise (₹499 = 49900)
   and must equal the price on your Razorpay payment page. */
const PRODUCTS = [
  {
    id: 'faang-dsa',
    title: 'Cracking FAANG DSA — Full Edition',
    amount: 49900,
    filename: 'Cracking-FAANG-DSA-Full-Edition.pdf',
    pdfUrlEnv: 'FAANG_DSA_FULL_PDF_URL',
  },
]

const json = (status, body) => Response.json(body, { status })

function validSignature(rawBody, signature, secret) {
  if (!signature || !secret) return false
  const expected = createHmac('sha256', secret).update(rawBody).digest('hex')
  const a = Buffer.from(expected)
  const b = Buffer.from(signature)
  return a.length === b.length && timingSafeEqual(a, b)
}

const escapeHtml = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

function emailHtml({ name, title, paymentId, amount }) {
  return `<div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;color:#1a1a1a;line-height:1.6">
  <h2 style="margin-bottom:4px">Thank you for your purchase${name ? `, ${escapeHtml(name)}` : ''}!</h2>
  <p>Your payment was successful. Your copy of <strong>${escapeHtml(title)}</strong> is attached to this email as a PDF.</p>
  <table style="border-collapse:collapse;font-size:14px;margin:16px 0">
    <tr><td style="padding:4px 16px 4px 0;color:#666">Amount paid</td><td>₹${(amount / 100).toFixed(2)}</td></tr>
    <tr><td style="padding:4px 16px 4px 0;color:#666">Payment ID</td><td>${escapeHtml(paymentId)}</td></tr>
  </table>
  <p>Keep this email: you can download the PDF from it at any time. If the attachment is missing, just reply to this email with your Payment ID and we'll send it again.</p>
  <p>All the best for your interviews!<br>— Team HireReady</p>
</div>`
}

async function sendEmail({ to, name, product, payment }) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
      // Razorpay retries webhooks; the same payment never sends two emails.
      'Idempotency-Key': `rzp-${payment.id}`,
    },
    body: JSON.stringify({
      from: process.env.MAIL_FROM,
      to: [to],
      subject: `Your ${product.title} is here`,
      html: emailHtml({ name, title: product.title, paymentId: payment.id, amount: payment.amount }),
      attachments: [{ filename: product.filename, path: process.env[product.pdfUrlEnv] }],
    }),
  })
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`)
}

export async function POST(request) {
  const raw = await request.text()

  if (!validSignature(raw, request.headers.get('x-razorpay-signature'), process.env.RAZORPAY_WEBHOOK_SECRET)) {
    return json(400, { error: 'invalid signature' })
  }

  const event = JSON.parse(raw)
  // Acknowledge everything else so Razorpay doesn't keep retrying.
  if (event.event !== 'payment.captured') return json(200, { ignored: event.event })

  const payment = event.payload?.payment?.entity
  if (!payment?.email) {
    console.error('payment.captured without buyer email', payment?.id)
    return json(200, { skipped: 'no email' })
  }

  const product = PRODUCTS.find(p => p.amount === payment.amount)
  if (!product) {
    console.error(`No eBook priced at ${payment.amount} paise (payment ${payment.id}). Update PRODUCTS in api/razorpay-webhook.js.`)
    return json(200, { skipped: 'unknown product' })
  }
  if (!process.env[product.pdfUrlEnv]) {
    console.error(`${product.pdfUrlEnv} is not set; cannot deliver payment ${payment.id}`)
    return json(500, { error: 'delivery not configured' })
  }

  try {
    await sendEmail({ to: payment.email, name: payment.notes?.name, product, payment })
  } catch (err) {
    console.error('Email failed for payment', payment.id, err)
    return json(500, { error: 'email failed' }) // non-2xx → Razorpay retries later
  }

  console.log(`Delivered ${product.id} to buyer for payment ${payment.id}`)
  return json(200, { delivered: product.id })
}
