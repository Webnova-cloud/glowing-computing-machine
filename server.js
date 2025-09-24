const express = require('express')
const app = express()
const cors = require('cors')
require('dotenv').config()

const PORT = process.env.SERVER_PORT || 4242
app.use(cors())
app.use(express.json())

// Simple contact endpoint - in production, replace with nodemailer config
app.post('/api/contact', (req,res) => {
  const { firstName, lastName, email, message } = req.body
  console.log('Contact received:', firstName, lastName, email, message)
  // Here you would send mail via Nodemailer or external service
  res.json({ ok: true, message: 'Message received (demo server)' })
})

// Simulated Stripe checkout (demo)
app.post('/api/create-checkout-session', (req,res) => {
  // This demo returns a fake URL. Replace with Stripe Checkout server code.
  res.json({ url: 'https://example.com/fake-checkout' })
})

app.listen(PORT, ()=> console.log('Server running on', PORT))
