'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

export default function HomePage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    async function checkAuth() {
      try {
        const res = await fetch('/api/me')
        if (res.ok) {
          setIsAuthenticated(true)
          router.push('/dashboard')
        } else {
          setIsAuthenticated(false)
        }
      } catch (error) {
        console.error('Auth check failed:', error)
        setIsAuthenticated(false)
      } finally {
        setLoading(false)
      }
    }

    checkAuth()
  }, [router])

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center p-6">
        <div className="max-w-md w-full card p-6 text-center">
          <h1 className="text-xl font-semibold">Loading...</h1>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-md w-full card p-6 space-y-6">
        <div>
          <h1 className="text-2xl font-semibold">Welcome to Crypto Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-2">Next.js 14 + FastAPI + JWT</p>
        </div>
        <Link href="/login" className="btn w-full">Login</Link>
      </div>
    </main>
  )
}

