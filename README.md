## Snout Tipping System

A simple tipping page built with Node.js, Express, and Stripe.

### Features
- Clean UI (Inter font, colors: pink `#fce1ef`, brown `#442f21`, light pink `#fdecf5`)
- Tip options: 10%, 15%, 20%, 25% + custom
- Live total update
- Stripe Elements + Apple/Google Pay (when supported)
- Reads `service` and `sitter_id` from URL
- Redirects to `success.html` with `payment_intent_id` and `sitter_id`

### Prerequisites
- Node.js v18 or newer
- Stripe account (test keys)

### 1) Install dependencies (Windows PowerShell)
```powershell
npm install
```

### 2) Add your keys
Create a `.env` file (copy from `.env.example`) and set:
```
STRIPE_SECRET_KEY=sk_test_your_value
STRIPE_PUBLISHABLE_KEY=pk_test_your_value
```

### 3) Start the server
```powershell
node server.js
```

Expected output:
```
Server running on port 3000
```

### 4) Open the payment page
Open in your browser:
```
http://localhost:3000/payment.html?service=75.00&sitter_id=acct_sitter1
```

### 5) Test a payment (Stripe test card)
```
4242 4242 4242 4242
Any future date, any CVC, any ZIP
```

### 6) Stop the server
```powershell
Ctrl + C
```

> Do not paste HTML into PowerShell. Use Notepad or VS Code to edit files.

### Notes
- Health check: `GET /health` → `OK`
- No secrets are committed. Use `.env`. See `.env.example` for placeholders.



