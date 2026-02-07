# CV Professional - Project Manual

## 🚀 How to Run the Project

This project is a modern, high-quality CV Builder. Since it is a static web application, it is very easy to run.

### Option 1: Development Mode (Recommended)
This project is now powered by **Next.js**. To run it locally:

1. Open a terminal in this folder.
2. Install dependencies (if not already done):
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open your browser and visit: `http://localhost:3000`

### Option 2: Deployment
The project is optimized for **Vercel**. Simply push your changes to GitHub or use `vercel deploy`.

## ☁️ Supabase Integration (ACTIVE)
This app now supports Google Login and Cloud Saving via Supabase.
- **Status:** Connected to project `vyhctjmnuvcfdzvtsiyt`.
- **Backend:** Google Auth enabled, `cvs` table ready with RLS policies.
- Ensure `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are correct in `.env.local`.

## 📦 Dependencies
This project uses **CDN (Content Delivery Network)** links for its libraries, so you do **not** need to install anything manually.

- **Icons**: Lucide Icons (via Unpkg)
- **PDF Generation**: html2pdf.js (via Cloudflare)
- **Fonts**: Google Fonts (Inter, Noto Sans Arabic, etc.)

Just ensure you have an active internet connection when running the app.

## 🛠 Troubleshooting
- **"Port already in use"**: If port 8000 is taken, the command might fail. Try closing other python servers or restarting your computer.
- **Node.js**: If you wish to use `npm` in the future, please install Node.js from [nodejs.org](https://nodejs.org), but it is **not required** for this version of the project.
 
