# Spashta Nepal (स्पष्ट नेपाल)

**"हर पैसा देखिन्छ, हर पैसा पुग्छ"**

Spashta Nepal is an ultra-premium, transparent donation platform built to connect the global Nepali diaspora with verified causes in Nepal. It features a unique **88/12 split** (88% to cause, 12% to operations) and a "Punya Kosh" for spiritual contributions.

## 🚀 Tech Stack (Zero External React Dependencies)

- **Framework**: React 18 (Client-Side) + Vite / Next.js Patterns
- **Styling**: Tailwind CSS + Framer Motion
- **Icons**: Lucide React
- **Charts**: Recharts
- **Database**: Supabase (PostgreSQL + Realtime)
- **Audio**: Web Audio API (No external assets)
- **PWA**: Fully offline-capable Service Worker

## 🌟 Key Features

1.  **Transparency Engine**: Real-time tracking of funds from donor wallet to beneficiary.
2.  **Punya Kosh**: Spiritual donation section with interactive "Diya" lighting animations.
3.  **The 88/12 Promise**: Hard-coded logic ensuring operational caps.
4.  **Guthi System**: Digital recurring donations with stone-inscription style leaderboards.
5.  **Sacred UI**: Designed with Nepalese aesthetics (Colors: Simrik Red, Temple Gold).

## 🛠️ Setup & Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/your-username/spashta-nepal.git
    cd spashta-nepal
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Environment Setup**
    Copy `.env.example` to `.env` and add your Supabase credentials.
    ```bash
    cp .env.example .env
    ```

4.  **Run Development Server**
    ```bash
    npm run dev
    ```

5.  **Build for Production**
    ```bash
    npm run build
    ```

## 🗄️ Database Setup (Supabase)

Copy the contents of `supabase_schema.sql` and run it in your Supabase SQL Editor to create:
- Tables: `causes`, `donations`, `profiles`, `salaries`, `guthi_members`
- Row Level Security (RLS) policies
- Realtime triggers

## 📱 PWA Features

The app is installable on iOS and Android.
- **Manifest**: `manifest.json` included.
- **Service Worker**: `sw.js` caches core assets for offline usage.

## 🤝 License

© 2082 Spashta Nepal. All Rights Reserved.
Made with ❤️ in Kathmandu.
