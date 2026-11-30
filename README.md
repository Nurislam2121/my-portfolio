# Nurislam Mivanchin — Portfolio

**Live demo:** [nurislam-portfolio.vercel.app](https://nurislam-portfolio.vercel.app/)

Personal portfolio website of a Junior+ Frontend developer from Almaty, Kazakhstan. It presents projects, skills, experience and services, and lets visitors get in touch through a contact form.

---

## ✨ Features

- **Projects showcase:** project cards with technology filter and a case-study modal (task, what was done, result, links to demo and code).
- **Bilingual:** switch between Russian and English.
- **Dark / light theme:** the choice is remembered between visits.
- **Contact form:** messages are delivered straight to Telegram via a bot, no separate backend needed.
- **Resume download** and direct links to Telegram, WhatsApp, email and GitHub.
- **Fully responsive** layout and accessible controls (keyboard navigation, focus states, reduced-motion support).

---

## 🛠️ Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) v4
- **Fonts:** Unbounded and Onest (`next/font`)
- **Contact form:** Next.js Route Handler + Telegram Bot API
- **Deployment:** [Vercel](https://vercel.com/)

---

## 📁 Project Structure

```text
portfolio/
├── public/
│   ├── photo.jpg            # Profile photo
│   ├── resume.pdf           # Downloadable resume
│   └── projects/            # Project screenshots (<project-id>.png)
├── src/
│   ├── app/
│   │   ├── api/contact/     # Contact form endpoint (Telegram)
│   │   ├── globals.css      # Theme variables and global styles
│   │   ├── layout.tsx       # Root layout, fonts, metadata
│   │   └── page.tsx         # Home page
│   ├── components/
│   │   └── Portfolio.tsx    # All page sections
│   └── data/
│       └── content.ts       # Projects, skills, services, timeline, contacts
└── package.json
```

---

## ⚙️ Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm / yarn / pnpm

### Installation

```bash
git clone https://github.com/Nurislam2121/my-portfolio.git
cd my-portfolio
npm install
```

### Environment variables

Copy `.env.example` to `.env.local` and fill in the values:

```text
TELEGRAM_BOT_TOKEN=   # token from @BotFather
TELEGRAM_CHAT_ID=     # your personal Telegram chat id
```

### Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production build

```bash
npm run build
npm run start
```

---

## 🚀 Deployment

1. Push the repository to GitHub.
2. Import it in [Vercel](https://vercel.com/new).
3. Add `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` in **Settings → Environment Variables**.
4. Redeploy.

---

## 🧩 Customization

All content lives in `src/data/content.ts`: add a project, change skills or update contact links there. Section texts and translations are in `src/components/Portfolio.tsx`.

---

## 📬 Contact

- **GitHub:** [github.com/Nurislam2121](https://github.com/Nurislam2121)
- **Telegram:** [@nurislam210306](https://t.me/nurislam210306)
- **Email:** nurislam210306@gmail.com
