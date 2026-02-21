# Security Policy

## Reporting Security Vulnerabilities

If you discover a security vulnerability, please send an email to the maintainer. All security vulnerabilities will be promptly addressed.

## Environment Variables

This project requires several environment variables. **Never commit your actual API keys or secrets to version control.**

### Required Variables

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous key (public) |

### Optional AI Providers

| Variable | Provider | Notes |
|----------|----------|-------|
| `GEMINI_API_KEY` | Google Gemini | Recommended |
| `GROQ_API_KEY` | Groq | Fast inference |
| `OPENROUTER_API_KEY` | OpenRouter | Multiple models |

### Security Best Practices

1. **Never commit secrets** - All sensitive values are in `.env.local` which is gitignored
2. **Use environment-specific keys** - Use separate API keys for development and production
3. **Restrict API keys** - Set referrer restrictions on your API keys where possible
4. **Supabase RLS** - Enable Row Level Security policies for your database tables
5. **CORS** - API routes only allow requests from allowed origins (localhost + your domain)

## Client-Side vs Server-Side

- **Public variables** (prefixed with `NEXT_PUBLIC_`) are exposed to the browser
- **Private variables** (without prefix) only exist on the server
- AI API keys are kept server-side in API routes only

## Third-Party Services

This project uses the following third-party services:
- **Supabase** - Database and authentication
- **Google Gemini / Groq / OpenRouter** - AI content generation
- **Vercel** - Hosting and serverless functions
