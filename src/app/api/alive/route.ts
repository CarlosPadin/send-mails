import { NextResponse } from 'next/server'

export function GET() {
  return NextResponse.json({
    message: 'server is working',
    time: new Date().toISOString(),
  })
}