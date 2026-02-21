# CV Professional (CV Pro Builder)

A modern CV/Resume builder web application built with Next.js. Create, edit, and export professional CVs to PDF with cloud saving via Supabase.

## Features

- Multi-step CV builder with 5 templates (Modern, Minimalist, Creative, Executive, Technical)
- Live PDF preview and download
- AI-powered content suggestions (Gemini, Groq, OpenRouter)
- Bilingual support (Arabic/English) with RTL
- Google authentication via Supabase
- Cloud CV storage with Row Level Security
- Multiple color themes and dark mode

## Getting Started

### Prerequisites
- Node.js >= 18
- npm

### Installation

```bash
npm install
```

### Environment Setup

Copy `.env.example` to `.env.local` and fill in your credentials:

```bash
cp .env.example .env.local
```

Required variables:
- `NEXT_PUBLIC_SUPABASE_URL` - Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Your Supabase anonymous key
- `GEMINI_API_KEY` (optional) - Google Gemini API key for AI suggestions
- `GROQ_API_KEY` (optional) - Groq API key (fallback)
- `OPENROUTER_API_KEY` (optional) - OpenRouter API key (fallback)

### Development

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### Testing

```bash
npm test
npm run test:watch
```

### Linting

```bash
npm run lint
```

### Build & Deploy

```bash
npm run build
npm start
```

The project is optimized for **Vercel** deployment.

## Tech Stack

- **Framework:** Next.js + React
- **Database/Auth:** Supabase (Google Auth)
- **PDF:** html2pdf.js
- **Icons:** Lucide
- **Styling:** CSS with theming support
