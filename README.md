# SMK LPPMRI 2 - E-Learning Portal

Aplikasi E-Learning untuk SMK LPPMRI 2 Kedungreja dengan authentication system menggunakan Supabase.

## 🚀 Quick Start

### 1. Setup Database Supabase

1. Buka halaman setup: http://localhost:3000/setup
2. Klik "🔗 Test Koneksi Supabase"
3. Copy SQL script yang muncul
4. Buka [Supabase Dashboard](https://supabase.com/dashboard)
5. Pilih project Anda
6. Buka SQL Editor
7. Paste SQL script dan klik "Run"
8. Kembali ke halaman setup dan test koneksi lagi

### 2. Manual Setup (Alternative)

Jika ingin setup manual, jalankan SQL berikut di Supabase SQL Editor:

```sql
-- Create users table for SMK LPPMRI 2 authentication
CREATE TABLE IF NOT EXISTS users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255),
  username VARCHAR(100) UNIQUE,
  nis VARCHAR(50) UNIQUE,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'student' CHECK (role IN ('student', 'teacher', 'admin')),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for better performance
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_username ON users(username);
CREATE INDEX IF NOT EXISTS idx_users_nis ON users(nis);
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);

-- Enable Row Level Security (RLS)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Create policy for users to read their own data
CREATE POLICY "Users can read own data" ON users
  FOR SELECT USING (auth.uid()::text = id::text);

-- Create policy for users to update their own data
CREATE POLICY "Users can update own data" ON users
  FOR UPDATE USING (auth.uid()::text = id::text);

-- Create policy for anonymous users to insert (for registration)
CREATE POLICY "Allow anonymous registration" ON users
  FOR INSERT WITH CHECK (true);

-- Create function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger to automatically update updated_at
CREATE TRIGGER update_users_updated_at 
  BEFORE UPDATE ON users 
  FOR EACH ROW 
  EXECUTE FUNCTION update_updated_at_column();
```

### 3. Akses Aplikasi

Setelah database setup selesai:

- **Login Page**: http://localhost:3000
- **Setup Page**: http://localhost:3000/setup

## 📋 Fitur

### Authentication
- ✅ Login dengan Username/NIS
- ✅ Registrasi akun siswa
- ✅ Password hashing dengan bcryptjs
- ✅ Validasi form
- ✅ Error handling

### UI/UX
- ✅ Responsive design (mobile & desktop)
- ✅ Dark mode support
- ✅ Tab navigation (Login/Register)
- ✅ Loading states
- ✅ Success/error messages
- ✅ Custom SVG icons

### Database
- ✅ Supabase integration
- ✅ Row Level Security (RLS)
- ✅ Auto timestamp updates
- ✅ Unique constraints
- ✅ Data validation

## 🛠 Tech Stack

- **Frontend**: Next.js 15, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Supabase
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Custom auth dengan bcryptjs
- **UI**: Custom components dengan Tailwind CSS

## 📁 Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── login/route.ts
│   │   │   └── register/route.ts
│   │   └── setup/route.ts
│   ├── setup/
│   │   └── page.tsx
│   └── page.tsx
├── lib/
│   ├── supabase.ts
│   └── utils.ts
└── components/ui/
```

## 🔧 Environment Variables

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

## 📝 API Endpoints

### Authentication
- `POST /api/auth/login` - Login user
- `POST /api/auth/register` - Register new user

### Setup
- `POST /api/setup` - Test database connection and get SQL script

## 🎨 Database Schema

### Users Table
- `id` (UUID, Primary Key)
- `email` (VARCHAR, Unique, Required)
- `name` (VARCHAR, Optional)
- `username` (VARCHAR, Unique, Optional)
- `nis` (VARCHAR, Unique, Optional)
- `password` (VARCHAR, Required, Hashed)
- `role` (VARCHAR, Default: 'student')
- `is_active` (BOOLEAN, Default: true)
- `created_at` (TIMESTAMP, Auto)
- `updated_at` (TIMESTAMP, Auto)

## 🔒 Security Features

- Password hashing dengan bcryptjs
- Row Level Security (RLS) di Supabase
- Input validation dan sanitization
- SQL injection prevention
- XSS protection

## 🚀 Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Run linting
npm run lint

# Build for production
npm run build
```

## 📱 Usage

### Registration
1. Klik tab "Daftar"
2. Isi form: Nama Lengkap, NIS, Email, Password
3. Centang "Syarat & Ketentuan"
4. Klik "Buat Akun Siswa"

### Login
1. Gunakan Username atau NIS
2. Masukkan password
3. Opsional: centang "Ingat saya"
4. Klik "Masuk ke Akun"

## 🎯 Next Steps

- [ ] Dashboard untuk siswa
- [ ] Profile management
- [ ] Password reset functionality
- [ ] Email verification
- [ ] Admin panel
- [ ] Course management
- [ ] Assignment system