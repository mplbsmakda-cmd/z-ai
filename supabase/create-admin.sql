-- SQL Script untuk Membuat Akun Admin
-- NIS: 3114891191
-- Password: admin123 (hashed dengan bcrypt)

-- Insert admin user ke tabel users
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
  '$2b$12$kdNG8bucvTE2ZI1f/HLc9eOTsWoUjfwvRKQ.b67pWgorTJSPxK66u', -- admin123 (hashed)
  'admin',
  true,
  NOW(),
  NOW()
);

-- Verifikasi admin user telah dibuat
SELECT 
  id,
  email,
  name,
  username,
  nis,
  role,
  is_active,
  created_at
FROM users 
WHERE nis = '3114891191' AND role = 'admin';

-- Catatan Login:
-- Email: admin@smklppmri2.sch.id
-- Username: admin
-- NIS: 3114891191
-- Password: admin123
-- Role: admin
-- Status: Active