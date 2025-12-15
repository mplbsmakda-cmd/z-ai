import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import bcrypt from 'bcryptjs'

export async function POST(request: NextRequest) {
  try {
    // Sample users untuk testing
    const sampleUsers = [
      {
        email: 'guru1@smklppmri2.sch.id',
        name: 'Ahmad Wijaya, S.Pd',
        username: 'ahmad.wijaya',
        nis: '1987654321',
        password: 'guru123',
        role: 'teacher'
      },
      {
        email: 'guru2@smklppmri2.sch.id',
        name: 'Siti Nurhaliza, S.Pd',
        username: 'siti.nurhaliza',
        nis: '1987654322',
        password: 'guru123',
        role: 'teacher'
      },
      {
        email: 'siswa1@smklppmri2.sch.id',
        name: 'Budi Santoso',
        username: 'budi.santoso',
        nis: '2024000001',
        password: 'siswa123',
        role: 'student'
      },
      {
        email: 'siswa2@smklppmri2.sch.id',
        name: 'Siti Aminah',
        username: 'siti.aminah',
        nis: '2024000002',
        password: 'siswa123',
        role: 'student'
      }
    ]

    const results = []

    for (const user of sampleUsers) {
      // Hash password
      const hashedPassword = await bcrypt.hash(user.password, 12)

      // Insert user ke Supabase
      const { data: newUser, error } = await supabaseAdmin
        .from('users')
        .insert({
          email: user.email,
          name: user.name,
          username: user.username,
          nis: user.nis,
          password: hashedPassword,
          role: user.role,
          is_active: true
        })
        .select()
        .single()

      if (error) {
        console.error(`Error creating user ${user.username}:`, error)
        results.push({
          username: user.username,
          success: false,
          error: error.message
        })
      } else {
        results.push({
          username: user.username,
          success: true,
          user: {
            id: newUser.id,
            email: newUser.email,
            name: newUser.name,
            username: newUser.username,
            nis: newUser.nis,
            role: newUser.role
          },
          credentials: {
            username: user.username,
            nis: user.nis,
            password: user.password
          }
        })
      }
    }

    return NextResponse.json({
      message: 'Sample users created successfully!',
      results: results
    })

  } catch (error) {
    console.error('Create sample users error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}