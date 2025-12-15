import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import bcrypt from 'bcryptjs'

export async function POST(request: NextRequest) {
  try {
    // Cek apakah admin sudah ada
    const { data: existingAdmin } = await supabaseAdmin
      .from('users')
      .select('id')
      .eq('nis', '3114891191')
      .single()

    if (existingAdmin) {
      return NextResponse.json({
        message: 'Admin account already exists',
        admin: {
          nis: '3114891191',
          username: 'admin',
          password: 'admin123'
        }
      })
    }

    // Hash password admin
    const hashedPassword = await bcrypt.hash('admin123', 12)

    // Buat admin account
    const { data: admin, error } = await supabaseAdmin
      .from('users')
      .insert({
        email: 'admin@smklppmri2.sch.id',
        name: 'Administrator SMK LPPMRI 2',
        username: 'admin',
        nis: '3114891191',
        password: hashedPassword,
        role: 'admin',
        is_active: true
      })
      .select()
      .single()

    if (error) {
      console.error('Admin creation error:', error)
      return NextResponse.json(
        { error: 'Failed to create admin account', details: error.message },
        { status: 500 }
      )
    }

    // Return login credentials
    return NextResponse.json({
      message: 'Admin account created successfully!',
      admin: {
        id: admin.id,
        email: admin.email,
        name: admin.name,
        username: admin.username,
        nis: admin.nis,
        role: admin.role,
        is_active: admin.is_active,
        created_at: admin.created_at
      },
      login_credentials: {
        username: 'admin',
        nis: '3114891191',
        password: 'admin123'
      }
    })

  } catch (error) {
    console.error('Admin API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function GET() {
  try {
    // Cek apakah admin sudah ada
    const { data: admin, error } = await supabaseAdmin
      .from('users')
      .select('id, email, name, username, nis, role, is_active, created_at')
      .eq('nis', '3114891191')
      .single()

    if (error || !admin) {
      return NextResponse.json({
        exists: false,
        message: 'Admin account not found'
      })
    }

    return NextResponse.json({
      exists: true,
      message: 'Admin account exists',
      admin: admin
    })

  } catch (error) {
    console.error('Admin check error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}