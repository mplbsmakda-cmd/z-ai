import { NextRequest, NextResponse } from "next/server"

export async function GET() {
  return NextResponse.json({
    accessCode: process.env.ADMIN_ACCESS_CODE,
    nodeEnv: process.env.NODE_ENV,
    message: "Environment variables check"
  })
}
