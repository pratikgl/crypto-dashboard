import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

export async function GET() {
  const token = (await cookies()).get('token')?.value
  if (!token) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })

  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000'
  const res = await fetch(`${baseUrl}/profile`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: 'no-store',
  })

  if (!res.ok) {
    const detail = await res.json().catch(() => ({}))
    return NextResponse.json({ message: detail?.detail || 'Unauthorized' }, { status: res.status })
  }

  const data = await res.json()
  return NextResponse.json(data)
}

