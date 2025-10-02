import { NextResponse } from 'next/server'

export async function POST() {
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000'
  // Just ping the backend; client will refetch on navigation/refresh
  const res = await fetch(`${baseUrl}/prices/`)
  const data = await res.json().catch(() => ({ coins: [] }))
  return NextResponse.json({ coins: data.coins })
}

