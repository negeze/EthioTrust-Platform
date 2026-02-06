'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'

export default function DonorCampaignsPage() {
  const [campaigns, setCampaigns] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    const fetchAllCampaigns = async () => {
      try {
        setLoading(true)
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api'

        // ASYNC/AWAIT: Fetching all live campaigns for donors
        const response = await fetch(`${apiUrl}/v1/campaigns?status=Live`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        })

        if (!response.ok) throw new Error('Failed to fetch campaigns')

        const data = await response.json()
        setCampaigns(data.campaigns || [])
      } catch (error) {
        console.error('[Donor Campaigns] Error:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchAllCampaigns()
  }, [])

  const filteredCampaigns = campaigns.filter((campaign: any) =>
    campaign.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    campaign.description.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white shadow-sm py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-slate-900">Browse Campaigns</h1>
            <Link href="/">
              <Button variant="outline">Back Home</Button>
            </Link>
          </div>
          <Input
            placeholder="Search campaigns..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="max-w-md"
          />
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {loading ? (
          <p className="text-slate-600">Loading campaigns...</p>
        ) : filteredCampaigns.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCampaigns.map((campaign: any) => (
              <Card key={campaign.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video bg-gradient-to-r from-blue-400 to-blue-600"></div>
                <div className="p-6">
                  <h3 className="font-bold text-lg text-slate-900 mb-2">{campaign.title}</h3>
                  <p className="text-sm text-slate-600 mb-4 line-clamp-3">{campaign.description}</p>
                  
                  <div className="bg-slate-100 rounded-lg p-3 mb-4">
                    <div className="flex justify-between mb-2">
                      <span className="text-xs text-slate-600">Goal Progress</span>
                      <span className="text-xs font-bold text-slate-900">
                        {campaign.goal_amount ? Math.round((campaign.amount_raised / campaign.goal_amount) * 100) : 0}%
                      </span>
                    </div>
                    <div className="w-full bg-slate-300 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full transition-all"
                        style={{
                          width: `${
                            campaign.goal_amount
                              ? Math.min((campaign.amount_raised / campaign.goal_amount) * 100, 100)
                              : 0
                          }%`,
                        }}
                      ></div>
                    </div>
                    <p className="text-xs text-slate-600 mt-2">
                      ETB {campaign.amount_raised?.toLocaleString()} / {campaign.goal_amount?.toLocaleString()}
                    </p>
                  </div>

                  <Link href={`/campaigns/${campaign.id}`}>
                    <Button className="w-full bg-blue-600 hover:bg-blue-700">
                      Donate Now
                    </Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-slate-600 mb-4">No campaigns found matching your search.</p>
            <Link href="/">
              <Button variant="outline">Back to Home</Button>
            </Link>
          </div>
        )}
      </main>
    </div>
  )
}
