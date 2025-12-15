import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import bcrypt from 'bcryptjs'

export async function POST(request: NextRequest) {
  try {
    const { fullname, nis, email, password } = await request.json()

    if (!fullname || !nis || !email || !password) {
      return NextResponse.json(
        { error: 'Semua field harus diisi' },
        { status: 400 }
      )
    }

    // Validasi format email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Format email tidak valid' },
        { status: 400 }
      )
    }

    // Cek apakah NIS sudah terdaftar di Supabase
    const { data: existingNis } = await supabaseAdmin
      .from('users')
      .select('nis')
      .eq('nis', nis)
      .single()

    if (existingNis) {
      return NextResponse.json(
        { error: 'NIS sudah terdaftar' },
        { status: 400 }
      )
    }

    // Cek apakah email sudah terdaftar di Supabase
    const { data: existingEmail } = await supabaseAdmin
      .from('users')
      .select('email')
      .eq('email', email)
      .single()

    if (existingEmail) {
      return NextResponse.json(
        { error: 'Email sudah terdaftar' },
        { status: 400 }
      )
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12)

    // Generate username dari email
    const username = email.split('@')[0]

    // Buat user baru di Supabase
    const { data: newUser, error } = await supabaseAdmin
      .from('users')
      .insert({
        name: fullname,
        nis: nis,
        email: email,
        username: username,
        password: hashedPassword,
        role: 'student'
      })
      .select()
      .single()

    if (error) {
      console.error('Supabase error:', error)
      return NextResponse.json(
        { error: 'Gagal membuat akun' },
        { status: 500 }
      )
    }

    // Return user data tanpa password
    const { password: _, ...userWithoutPassword } = newUser

    return NextResponse.json({
      message: 'Registrasi berhasil',
      user: userWithoutPassword
    })

  } catch (error) {
    console.error('Registration error:', error)
    return NextResponse.json(
      { error: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}