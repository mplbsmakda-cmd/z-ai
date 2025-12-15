import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import bcrypt from 'bcryptjs'

export async function POST(request: NextRequest) {
  try {
    const { currentPassword, newAccessCode } = await request.json()

    if (!currentPassword || !newAccessCode) {
      return NextResponse.json({
        error: 'Current password and new access code are required'
      }, { status: 400 })
    }

    // Get current admin from session/token
    const authHeader = request.headers.get('authorization')
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({
        error: 'Authorization required'
      }, { status: 401 })
    }

    // Extract user info from token (simplified)
    const token = authHeader.substring(7)
    let user
    try {
      user = JSON.parse(decodeURIComponent(token))
    } catch {
      return NextResponse.json({
        error: 'Invalid token'
      }, { status: 401 })
    }

    if (!user || user.role !== 'admin') {
      return NextResponse.json({
        error: 'Admin access required'
      }, { status: 403 })
    }

    // Verify current admin password
    const { data: adminUser, error } = await supabaseAdmin
      .from('users')
      .select('password')
      .eq('id', user.userId)
      .single()

    if (error || !adminUser) {
      return NextResponse.json({
        error: 'Admin user not found'
      }, { status: 404 })
    }

    const isValidPassword = await bcrypt.compare(currentPassword, adminUser.password)
    if (!isValidPassword) {
      return NextResponse.json({
        error: 'Invalid current password'
      }, { status: 401 })
    }

    // Update environment variable (dalam production, gunakan secret management service)
    process.env.ADMIN_ACCESS_CODE = newAccessCode

    return NextResponse.json({
      message: 'Access code updated successfully',
      newAccessCode: newAccessCode
    })

  } catch (error) {
    console.error('Update access code error:', error)
    return NextResponse.json({
      error: 'Internal server error'
    }, { status: 500 })
  }
}