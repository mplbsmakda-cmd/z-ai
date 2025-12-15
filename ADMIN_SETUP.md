# SQL Script untuk Membuat Akun Admin
# SMK LPPMRI 2 Kedungreja

## 📋 Login Credentials:
- **Username:** admin
- **NIS:** 3114891191
- **Password:** admin123
- **Email:** admin@smklppmri2.sch.id
- **Role:** admin

## 🚀 Cara Menggunakan:

### Option 1: Via Halaman Admin Setup (Recommended)
1. Buka: http://localhost:3000/admin-setup
2. Klik "👑 Create Admin"
3. Selesai! Akun admin akan dibuat otomatis

### Option 2: Via SQL Script (Manual)
1. Buka Supabase Dashboard
2. Pilih project Anda
3. Buka SQL Editor
4. Copy dan paste SQL script di bawah
5. Klik "Run"

## 📝 SQL Script:

```sql
-- ================================
-- CREATE ADMIN ACCOUNT
-- SMK LPPMRI 2 Kedungreja
-- ================================

-- Login Credentials:
-- Username: admin
-- NIS: 3114891191  
-- Password: admin123
-- Role: admin

INSERT INTO users (
  email,
  name,
  username,
  nis,
  password,
  role,
  is_active,
  created_at,
  updated_at
) VALUES (
  'admin@smklppmri2.sch.id',
  'Administrator SMK LPPMRI 2',
  'admin',
  '3114891191',
  '$2b$12$kdNG8bucvTE2ZI1f/HLc9eOTsWoUjfwvRKQ.b67pWgorTJSPxK66u',
  'admin',
  true,
  NOW(),
  NOW()
);

-- Verify admin account created
SELECT * FROM users WHERE nis = '3114891191';
```

## 🔐 Security Notes:
- Password sudah di-hash menggunakan bcrypt (cost 12)
- Account memiliki role 'admin' dengan full privileges
- Account status 'active' (is_active = true)
- Email domain menggunakan domain sekolah resmi

## ⚠️ Important:
- Simpan kredensial admin dengan aman
- Ubah password default setelah login pertama
- Jangan bagikan kredensial admin ke sembarang orang
- Gunakan password yang kuat untuk production

## 🎯 Next Steps:
1. Login dengan kredensial admin
2. Ubah password default
3. Setup user management system
4. Buat user accounts untuk siswa/guru

## 📞 Support:
Jika mengalami masalah, hubungi:
- Halaman setup: http://localhost:3000/setup
- Halaman admin: http://localhost:3000/admin-setup
- Login page: http://localhost:3000