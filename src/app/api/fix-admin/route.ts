import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import bcrypt from 'bcryptjs'

export async function POST(request: NextRequest) {
  try {
    // Update existing user to admin with correct password
    const hashedPassword = await bcrypt.hash('admin123', 12)
    
    const { data: updatedUser, error } = await supabaseAdmin
      .from('users')
      .update({
        email: 'admin@smklppmri2.sch.id',
        name: 'Administrator SMK LPPMRI 2',
        username: 'admin',
        password: hashedPassword,
        role: 'admin',
        is_active: true,
        updated_at: new Date().toISOString()
      })
      .eq('nis', '3114891191')
      .select()
      .single()

    if (error) {
      console.error('Update error:', error)
      return NextResponse.json(
        { error: 'Failed to update admin account', details: error.message },
        { status: 500 }
      )
    }

    return NextResponse.json({
      message: 'Admin account updated successfully!',
      admin: {
        id: updatedUser.id,
        email: updatedUser.email,
        name: updatedUser.name,
        username: updatedUser.username,
        nis: updatedUser.nis,
        role: updatedUser.role,
        is_active: updatedUser.is_active,
        updated_at: updatedUser.updated_at
      },
      login_credentials: {
        username: 'admin',
        nis: '3114891191',
        password: 'admin123'
      }
    })

  } catch (error) {
    console.error('Admin update error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}