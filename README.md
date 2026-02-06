# CV Professional - Project Manual

## 🚀 How to Run the Project

This project is a modern, high-quality CV Builder. Since it is a static web application, it is very easy to run.

### Option 1: The Easy Way (Recommended)
We have detected that you have **Python** installed. We created a simple script for you:

1. Double-click the file named **`run.bat`** in this folder.
2. A command window will open, and your browser should automatically launch **http://localhost:8000**.
3. You can now use the app!

### Option 2: Manual Start
If you prefer using the terminal:

1. Open a terminal in this folder.
2. Run the command:
   ```bash
   python -m http.server 8000
   ```
3. Open your browser and visit: `http://localhost:8000`

## 📦 Dependencies
This project uses **CDN (Content Delivery Network)** links for its libraries, so you do **not** need to install anything manually.

- **Icons**: Lucide Icons (via Unpkg)
- **PDF Generation**: html2pdf.js (via Cloudflare)
- **Fonts**: Google Fonts (Inter, Noto Sans Arabic, etc.)

Just ensure you have an active internet connection when running the app.

## 🛠 Troubleshooting
- **"Port already in use"**: If port 8000 is taken, the command might fail. Try closing other python servers or restarting your computer.
- **Node.js**: If you wish to use `npm` in the future, please install Node.js from [nodejs.org](https://nodejs.org), but it is **not required** for this version of the project.
