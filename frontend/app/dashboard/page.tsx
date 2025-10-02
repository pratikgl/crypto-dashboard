'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

interface Profile {
  id: string
  email: string
  full_name: string
}

interface Coin {
  id: string
  symbol: string
  name: string
  image: string
  current_price: number
  price_change_percentage_24h: number | null
}

export default function DashboardPage() {
  const router = useRouter()
  const [profile, setProfile] = useState<Profile | null>(null)
  const [prices, setPrices] = useState<{ coins: Coin[] }>({ coins: [] })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [refreshing, setRefreshing] = useState(false)
  const [isMockData, setIsMockData] = useState(false)

  useEffect(() => {
    async function fetchData() {
      try {
        setError(null)
        // Fetch profile via Next.js API route
        const profileRes = await fetch('/api/me')
        if (profileRes.ok) {
          const profileData = await profileRes.json()
          setProfile(profileData)
        } else {
          router.push('/login')
          return
        }

        // Fetch prices directly from FastAPI
        const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000'
        const pricesRes = await fetch(`${baseUrl}/prices/`)
        if (pricesRes.ok) {
          const pricesData = await pricesRes.json()
          setPrices(pricesData)
          // Check if we got mock data (3 coins = likely mock data)
          setIsMockData(pricesData.coins.length === 3)
        } else {
          const errorData = await pricesRes.json().catch(() => ({}))
          setError(`Failed to fetch prices: ${errorData.detail || 'Network error'}`)
        }
      } catch (error) {
        console.error('Error fetching data:', error)
        setError('Failed to load data. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [router])

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center p-6">
        <div className="card p-6 max-w-md w-full text-center">
          <h1 className="text-xl font-semibold">Loading...</h1>
        </div>
      </main>
    )
  }

  if (!profile) {
    return (
      <main className="min-h-screen flex items-center justify-center p-6">
        <div className="card p-6 max-w-md w-full text-center space-y-4">
          <h1 className="text-xl font-semibold">Please login</h1>
          <a className="btn" href="/login">Go to Login</a>
        </div>
      </main>
    )
  }

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push('/login')
  }

  const handleRefreshPrices = async () => {
    try {
      setRefreshing(true)
      setError(null)
      const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000'
      const res = await fetch(`${baseUrl}/prices/`)
      if (res.ok) {
        const data = await res.json()
        setPrices(data)
        // Check if we got mock data (3 coins = likely mock data)
        setIsMockData(data.coins.length === 3)
      } else {
        const errorData = await res.json().catch(() => ({}))
        setError(`Failed to refresh prices: ${errorData.detail || 'Network error'}`)
      }
    } catch (error) {
      console.error('Error refreshing prices:', error)
      setError('Failed to refresh prices. Please try again.')
    } finally {
      setRefreshing(false)
    }
  }

  return (
    <main className="min-h-screen p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Dashboard</h1>
          <p className="text-sm text-muted-foreground">Welcome, {profile.full_name || profile.email}</p>
        </div>
        <button className="btn" onClick={handleLogout}>Logout</button>
      </div>

      {error && (
        <div className="card p-4 bg-red-900/20 border-red-500/50">
          <p className="text-red-400 text-sm">{error}</p>
        </div>
      )}

      {isMockData && (
        <div className="card p-4 bg-yellow-900/20 border-yellow-500/50">
          <p className="text-yellow-400 text-sm">
            📊 Showing sample data (API rate limited). Real-time data will resume shortly.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {prices.coins.length > 0 ? (
          prices.coins.map((coin) => (
            <div key={coin.id} className="card p-4 flex items-center gap-4">
              <Image src={coin.image} alt={coin.name} width={36} height={36} className="rounded-full" />
              <div className="flex-1">
                <div className="font-medium">{coin.name} <span className="text-muted-foreground">({coin.symbol})</span></div>
                <div className="text-sm text-muted-foreground">${coin.current_price.toLocaleString()}</div>
              </div>
              {coin.price_change_percentage_24h != null && (
                <div className={coin.price_change_percentage_24h >= 0 ? 'text-green-400' : 'text-red-400'}>
                  {coin.price_change_percentage_24h.toFixed(2)}%
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="col-span-full card p-8 text-center">
            <p className="text-muted-foreground">No crypto data available</p>
          </div>
        )}
      </div>

      <div className="flex gap-4">
        <button 
          className="btn" 
          onClick={handleRefreshPrices}
          disabled={refreshing}
        >
          {refreshing ? 'Refreshing...' : 'Refresh Prices'}
        </button>
        {prices.coins.length > 0 && (
          <div className="text-sm text-muted-foreground flex items-center">
            Showing {prices.coins.length} cryptocurrencies
          </div>
        )}
      </div>
    </main>
  )
}

