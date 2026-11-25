# 🐋 WhalePulse

> **Real-time cryptocurrency whale transaction tracker** — a high-frequency, dark-themed dashboard tracking high-net-worth wallet transfers and exchange flows as they happen.

---

## ✨ Features

- **🔴 Live Whale Feed:** Real-time incoming transactions showing asset, value, sender/receiver, and movement classification (Exchange Inflow/Outflow, Wallet Transfer).
- **🫧 Bubble Visualization:** Interactive, animated SVG canvas where bubble scale represents transaction size.
- **📊 24h Volume & Flow Chart:** Multi-metric area chart powered by Recharts detailing whale volume, inflows, and outflows.
- **📈 Live Market Metrics:** Total tracked volume, biggest single movement, whale counts, and Net Exchange Flow (bullish/bearish indicator).
- **🚨 Mega Whale Alert:** Pop-up alert system triggered whenever large transactions ($50M+) are detected.
- **💰 Asset Price Ticker:** Header ticker tracking current prices for BTC, ETH, SOL, XRP, and USDT.

---

## 🛠️ Tech Stack

- **Framework:** [Next.js 14](https://nextjs.org/) (App Router)
- **Language:** TypeScript
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Charts:** [Recharts](https://recharts.org/)
- **Animations:** Custom CSS keyframes & SVG filters
- **Data Engine:** Simulated realistic power-law crypto transactions with easy plug-in support for live APIs (e.g., Whale Alert, Etherscan).

---

## 🚀 Getting Started

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed (v18+ recommended).

### 2. Run Locally

Navigate to the project directory:
```bash
cd whalepulse_app
```

Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Production Build

To build and run in production mode:
```bash
npm run build
npm run start
```

---

## 🌐 Deploy to Vercel (1-Click)

1. Push this folder to a GitHub repository.
2. Go to [Vercel](https://vercel.com/) and click **"Add New Project"**.
3. Import your GitHub repository.
4. Leave build settings as default (`next build`).
5. Click **Deploy**!
