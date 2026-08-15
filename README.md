# DokTek — Digital Solutions & Software Engineering

DokTek builds modern websites, mobile apps, e-commerce stores, custom software, and AI-powered platforms.

---

## 📂 Project Structure

```
DokTek_Repo/
├── doktek/           # Frontend (Next.js App Router + Glassmorphism UI)
└── doktek_backend/   # Backend (Node.js + Express + MongoDB Atlas + Nodemailer OTP)
```

---

## 🚀 Local Development Setup

### 1. Backend Setup
```bash
cd doktek_backend
npm install
npm run dev
```
Backend runs on `http://localhost:5000`

### 2. Frontend Setup
```bash
cd doktek
npm install
npm run dev
```
Frontend runs on `http://localhost:3000`

---

## 🔒 Security & Environment Variables
All secret keys and `.env` files are excluded from version control. Configure your `.env` in `doktek_backend` based on `.env.example`.
