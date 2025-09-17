// Load environment variables
require('dotenv').config();

const path = require('path');
const express = require('express');
const Stripe = require('stripe');

const app = express();
const port = process.env.PORT || 3000;

// Initialize Stripe with the secret key
const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
if (!stripeSecretKey) {
  console.warn('Warning: STRIPE_SECRET_KEY is not set. Set it in your .env file.');
}
const stripe = new Stripe(stripeSecretKey || '', { apiVersion: '2024-06-20' });

// Middleware
app.use(express.json());

// Serve static files from project root
app.use(express.static(path.join(__dirname)));

// Redirect root to payment page
app.get('/', (_req, res) => {
  res.redirect('/payment.html');
});

// Health check (optional nice-to-have)
app.get('/health', (_req, res) => {
  res.status(200).send('OK');
});

// Expose publishable key to the frontend
app.get('/config', (_req, res) => {
  const publishableKey = process.env.STRIPE_PUBLISHABLE_KEY || '';
  if (!publishableKey) {
    console.warn('Warning: STRIPE_PUBLISHABLE_KEY is not set. The frontend will fail to initialize Stripe.');
  }
  res.json({ publishableKey });
});

// Create Payment Intent endpoint
app.post('/create-payment-intent', async (req, res) => {
  try {
    const { amount, currency = 'usd', metadata } = req.body || {};

    if (!Number.isInteger(amount) || amount <= 0) {
      return res.status(400).json({ error: 'Invalid amount. Must be a positive integer (cents).' });
    }

    // Metadata additions and safety
    const safeMetadata = {
      tip_amount: metadata?.tip_amount || (amount / 100).toFixed(2),
      sitter_id: metadata?.sitter_id || '',
    };

    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency,
      metadata: safeMetadata,
      automatic_payment_methods: { enabled: true },
    });

    res.json({ client_secret: paymentIntent.client_secret });
  } catch (err) {
    console.error('Error creating PaymentIntent', err);
    const message = err && typeof err === 'object' && 'message' in err ? err.message : 'Internal server error';
    res.status(500).json({ error: message });
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});


