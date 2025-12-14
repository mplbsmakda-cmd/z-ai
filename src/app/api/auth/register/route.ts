import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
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

    // Cek apakah NIS sudah terdaftar
    const existingNis = await db.user.findUnique({
      where: { nis: nis }
    })

    if (existingNis) {
      return NextResponse.json(
        { error: 'NIS sudah terdaftar' },
        { status: 400 }
      )
    }

    // Cek apakah email sudah terdaftar
    const existingEmail = await db.user.findUnique({
      where: { email: email }
    })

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

    // Buat user baru
    const newUser = await db.user.create({
      data: {
        name: fullname,
        nis: nis,
        email: email,
        username: username,
        password: hashedPassword,
        role: 'student'
      }
    })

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