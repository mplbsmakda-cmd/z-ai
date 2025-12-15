import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import bcrypt from 'bcryptjs'

// Sandi rahasia untuk admin sign up - fallback untuk development
const ADMIN_ACCESS_CODE = process.env.ADMIN_ACCESS_CODE || 'SMKLPPMRI2@2024#ADMIN'

// Rate limiting sederhana (dalam production gunakan Redis atau database)
const rateLimitStore = new Map<string, { count: number; resetTime: number }>()

function checkRateLimit(ip: string): boolean {
  const now = Date.now()
  const record = rateLimitStore.get(ip)
  
  if (!record) {
    rateLimitStore.set(ip, { count: 1, resetTime: now + 15 * 60 * 1000 }) // 15 menit
    return true
  }
  
  if (now > record.resetTime) {
    rateLimitStore.set(ip, { count: 1, resetTime: now + 15 * 60 * 1000 })
    return true
  }
  
  if (record.count >= 3) { // Max 3 attempts per 15 menit
    return false
  }
  
  record.count++
  return true
}

function getClientIP(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for')
  const realIP = request.headers.get('x-real-ip')
  const ip = forwarded?.split(',')[0] || realIP || 'unknown'
  return ip.trim()
}

export async function POST(request: NextRequest) {
  try {
    const clientIP = getClientIP(request)
    
    // Rate limiting
    if (!checkRateLimit(clientIP)) {
      // Log attempt untuk security
      console.warn(`Rate limit exceeded for IP: ${clientIP}`)
      
      return NextResponse.json({
        error: 'Too many attempts. Please try again later.',
        retryAfter: 15 * 60 // 15 minutes in seconds
      }, { 
        status: 429,
        headers: {
          'Retry-After': '900'
        }
      })
    }

    const { accessCode, name, email, username, nis, password, confirmPassword } = await request.json()

    // Validasi access code
    console.log('Access code received:', accessCode)
    console.log('Expected access code:', ADMIN_ACCESS_CODE)
    console.log('Environment ADMIN_ACCESS_CODE:', process.env.ADMIN_ACCESS_CODE)
    
    if (accessCode !== ADMIN_ACCESS_CODE) {
      console.warn(`Invalid admin access attempt from IP: ${clientIP}, Code: ${accessCode}, Expected: ${ADMIN_ACCESS_CODE}`)
      
      return NextResponse.json({
        error: 'Invalid access code'
      }, { status: 403 })
    }

    // Validasi input
    if (!name || !email || !username || !nis || !password || !confirmPassword) {
      return NextResponse.json({
        error: 'All fields are required'
      }, { status: 400 })
    }

    if (password !== confirmPassword) {
      return NextResponse.json({
        error: 'Passwords do not match'
      }, { status: 400 })
    }

    if (password.length < 8) {
      return NextResponse.json({
        error: 'Password must be at least 8 characters long'
      }, { status: 400 })
    }

    // Validasi password strength
    const hasUpperCase = /[A-Z]/.test(password)
    const hasLowerCase = /[a-z]/.test(password)
    const hasNumbers = /\d/.test(password)
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password)

    if (!hasUpperCase || !hasLowerCase || !hasNumbers || !hasSpecialChar) {
      return NextResponse.json({
        error: 'Password must contain uppercase, lowercase, numbers, and special characters'
      }, { status: 400 })
    }

    // Validasi email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({
        error: 'Invalid email format'
      }, { status: 400 })
    }

    // Validasi NIS (hanya angka, minimal 10 digit)
    if (!/^\d{10,}$/.test(nis)) {
      return NextResponse.json({
        error: 'NIS must be at least 10 digits'
      }, { status: 400 })
    }

    // Cek apakah user sudah ada
    const { data: existingUser } = await supabaseAdmin
      .from('users')
      .select('id')
      .or(`username.eq.${username},nis.eq.${nis},email.eq.${email}`)
      .single()

    if (existingUser) {
      return NextResponse.json({
        error: 'Username, NIS, or email already exists'
      }, { status: 409 })
    }

    // Hash password dengan cost tinggi untuk admin
    const hashedPassword = await bcrypt.hash(password, 14)

    // Buat admin user
    const { data: newAdmin, error } = await supabaseAdmin
      .from('users')
      .insert({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        username: username.trim().toLowerCase(),
        nis: nis.trim(),
        password: hashedPassword,
        role: 'admin',
        is_active: true
      })
      .select()
      .single()

    if (error) {
      console.error('Admin creation error:', error)
      return NextResponse.json({
        error: 'Failed to create admin account'
      }, { status: 500 })
    }

    // Log successful admin creation (tanpa sensitive data)
    console.log(`New admin created: ${newAdmin.username} from IP: ${clientIP}`)

    // Return success response (tanpa password)
    const { password: _, ...adminData } = newAdmin

    return NextResponse.json({
      message: 'Admin account created successfully',
      admin: adminData,
      redirectTo: '/admin/dashboard'
    })

  } catch (error) {
    console.error('Admin signup error:', error)
    return NextResponse.json({
      error: 'Internal server error'
    }, { status: 500 })
  }
}

// GET endpoint untuk check apakah admin access code valid (untuk UI validation)
export async function GET() {
  return NextResponse.json({
    message: 'Admin signup endpoint is active',
    timestamp: new Date().toISOString(),
    // Tidak mengembalikan access code untuk security
  })
}