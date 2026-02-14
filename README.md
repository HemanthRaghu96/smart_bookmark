# 🚀 Smart Bookmark – Bookmark Manager

A modern full-stack bookmark management application built with **Next.js**, **Supabase**, and **Google OAuth** authentication.

Users can securely log in with Google, add bookmarks, delete them, and see real-time updates.

---

## 🌐 Live Demo

> Add your deployed link here  
https://smart-bookmark.vercel.app

---

## ✨ Features

- 🔐 Google Authentication (Supabase OAuth)
- 🗂 Add Bookmarks
- ❌ Delete Bookmarks
- 🔄 Real-time Updates
- 🛡 Row Level Security (RLS)
- 🚪 Secure Logout
- 📱 Responsive UI
- ⚡ Built with Next.js App Router

---

## 🛠 Tech Stack

| Technology | Purpose |
|------------|----------|
| Next.js 14 | Frontend Framework |
| TypeScript | Type Safety |
| Supabase | Backend & Auth |
| PostgreSQL | Database |
| Tailwind CSS | Styling |
| Supabase Realtime | Live Updates |

---

## 📂 Project Structure

```
smart-bookmark/
│
├── app/
│   ├── page.tsx            # Login Page
│   ├── dashboard/
│   │   └── page.tsx        # Dashboard Page
│
├── lib/
│   └── supabaseClient.ts   # Supabase Config
│
├── README.md
└── next.config.js
```

---

## 🔐 Authentication Flow

1. User clicks **Continue with Google**
2. Supabase handles OAuth
3. User redirected to `/dashboard`
4. Session stored securely
5. RLS ensures users only access their own bookmarks

---

## 🗄 Database Schema

### `bookmarks` Table

| Column | Type |
|--------|------|
| id | uuid (Primary Key) |
| title | text |
| url | text |
| user_id | uuid (Foreign Key → auth.users) |
| created_at | timestamp |

---

## 🔒 Row Level Security (RLS)

```sql
create policy "Full access for owner"
on bookmarks
for all
using (auth.uid() = user_id)
with check (auth.uid() = user_id);
```

---

## ⚙️ Environment Variables

Create a `.env.local` file:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

---

## 🚀 Getting Started

### 1️⃣ Clone the repository

```bash
git clone https://github.com/your-username/smart-bookmark.git
cd smart-bookmark
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Run development server

```bash
npm run dev
```

Open:

```
http://localhost:3000
```

---

## 🔄 Realtime Setup

Enable Realtime in Supabase:

- Go to Database → Replication
- Enable Realtime for `bookmarks` table

---

## 🏗 Deployment

Recommended: **Vercel**

```bash
vercel
```

Add environment variables in Vercel dashboard.

---

## 📄 License

MIT License

---

## 👨‍💻 Author

Hemanth  
GitHub: https://github.com/HemanthRaghu96
