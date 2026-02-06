'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

export default function LandingPage() {
  const [campaigns, setCampaigns] = useState([])
  const [loading, setLoading] = useState(true)
  const [totalFundsRaised, setTotalFundsRaised] = useState(0)

  useEffect(() => {
    const fetchTrendingCampaigns = async () => {
      try {
        setLoading(true)
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api'

        // ASYNC/AWAIT: Fetching trending campaigns from backend
        const response = await fetch(`${apiUrl}/v1/campaigns/trending`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        })

        if (!response.ok) throw new Error('Failed to fetch campaigns')

        const data = await response.json()
        setCampaigns(data.campaigns || [])
        setTotalFundsRaised(data.total_raised || 0)
      } catch (error) {
        console.error('[Landing Page] Error fetching campaigns:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchTrendingCampaigns()
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header Navigation */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-blue-600">EthioTrust</div>
          <div className="flex gap-4">
            <Link href="/auth/login">
              <Button variant="outline">Sign In</Button>
            </Link>
            <Link href="/auth/register">
              <Button className="bg-blue-600 hover:bg-blue-700">Register</Button>
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 text-balance">
          Secure Crowdfunding with Trust & Transparency
        </h1>
        <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto text-balance">
          EthioTrust bridges the gap between donors, NGOs, and beneficiaries through verified,
          transparent, and secure fundraising campaigns.
        </p>
        <div className="flex gap-4 justify-center mb-12">
          <Link href="/donor/campaigns">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
              Browse Campaigns
            </Button>
          </Link>
          <Link href="/beneficiary/initiate-campaign">
            <Button size="lg" variant="outline">
              Start a Campaign
            </Button>
          </Link>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <Card className="p-6">
              <div className="text-4xl font-bold text-blue-600 mb-2">{campaigns.length}</div>
              <p className="text-slate-600">Active Campaigns</p>
            </Card>
            <Card className="p-6">
              <div className="text-4xl font-bold text-green-600 mb-2">
                {(totalFundsRaised / 1000000).toFixed(1)}M
              </div>
              <p className="text-slate-600">Total Funds Raised (ETB)</p>
            </Card>
            <Card className="p-6">
              <div className="text-4xl font-bold text-purple-600 mb-2">100%</div>
              <p className="text-slate-600">Verified & Secured</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Trending Campaigns */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-slate-900 mb-8">Trending Campaigns</h2>
        {loading ? (
          <p className="text-slate-600">Loading campaigns...</p>
        ) : campaigns.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {campaigns.map((campaign: any) => (
              <Card key={campaign.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video bg-slate-200"></div>
                <div className="p-4">
                  <h3 className="font-bold text-lg text-slate-900 mb-2">{campaign.title}</h3>
                  <p className="text-sm text-slate-600 mb-4 line-clamp-2">{campaign.description}</p>
                  <Link href={`/campaigns/${campaign.id}`}>
                    <Button className="w-full">View Campaign</Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <p className="text-slate-600">No campaigns available yet.</p>
        )}
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white mt-16 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; 2024 EthioTrust. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
