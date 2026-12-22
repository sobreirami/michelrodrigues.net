import { Resend } from 'resend'

const isFilled = value => typeof value === 'string' && value.trim() !== ''

export default async function sendEmail(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ message: 'Method not allowed' })
  }

  const { name, email, message } = req.body || {}

  if (![name, email, message].every(isFilled)) {
    return res.status(400).json({ message: 'Missing required fields' })
  }

  try {
    const resend = new Resend(process.env.RESEND_API_KEY)
    const { error } = await resend.emails.send({
      from: 'michelrodrigues.net <website@michelrodrigues.net>',
      to: 'sobreira.michel@gmail.com',
      replyTo: email,
      subject: `${name.replace(/\s+/g, ' ')} - via michelrodrigues.net`,
      text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`,
    })

    if (error) throw new Error(error.message)

    return res.status(200).json({ message: 'Email sent' })
  } catch (e) {
    console.error(e)
    return res.status(500).json({ message: 'Email could not be sent' })
  }
}
