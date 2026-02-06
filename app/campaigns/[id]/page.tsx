'use client'

import React from "react"

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

interface TimelineEvent {
  status: string
  timestamp: string
  description: string
}

interface Campaign {
  id: number
  title: string
  description: string
  status: string
  goal_amount: number
  amount_raised: number
  ngo_name: string
  created_at: string
  timeline: TimelineEvent[]
}

export default function CampaignDetailPage() {
  const params = useParams()
  const campaignId = params.id as string

  const [campaign, setCampaign] = useState<Campaign | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [donationAmount, setDonationAmount] = useState('')
  const [donating, setDonating] = useState(false)

  useEffect(() => {
    const fetchCampaignDetail = async () => {
      try {
        setLoading(true)
        setError(null)
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api'

        // ASYNC/AWAIT: Fetching campaign details from backend
        const response = await fetch(`${apiUrl}/v1/campaigns/${campaignId}`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        })

        if (!response.ok) throw new Error('Failed to fetch campaign')

        const data = await response.json()
        setCampaign(data.campaign)
      } catch (err) {
        console.error('[Campaign Detail] Error:', err)
        setError('Failed to load campaign details. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    if (campaignId) {
      fetchCampaignDetail()
    }
  }, [campaignId])

  const handleDonate = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      setDonating(true)
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api'

      // ASYNC/AWAIT: Initiating donation process
      const response = await fetch(`${apiUrl}/v1/donate/initialize`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          campaign_id: campaignId,
          amount: parseFloat(donationAmount),
          currency: 'ETB',
          email: 'donor@example.com',
          first_name: 'Anonymous',
          last_name: 'Donor',
        }),
      })

      if (!response.ok) throw new Error('Failed to initiate donation')

      const data = await response.json()
      // Redirect to Chapa payment gateway
      if (data.checkout_url) {
        window.location.href = data.checkout_url
      }
    } catch (error) {
      console.error('[Campaign Detail] Donation error:', error)
      alert('Failed to process donation. Please try again.')
    } finally {
      setDonating(false)
    }
  }

  if (loading) {
    return <div className="p-8 text-slate-600">Loading campaign...</div>
  }

  if (error || !campaign) {
    return (
      <div className="p-8">
        <div className="bg-red-50 text-red-800 p-4 rounded-lg mb-4">{error || 'Campaign not found'}</div>
        <Link href="/donor/campaigns">
          <Button variant="outline">Back to Campaigns</Button>
        </Link>
      </div>
    )
  }

  const progressPercent = Math.min((campaign.amount_raised / campaign.goal_amount) * 100, 100)

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white shadow py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <Link href="/donor/campaigns">
            <Button variant="outline" size="sm">
              ← Back to Campaigns
            </Button>
          </Link>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Campaign Details */}
          <div className="lg:col-span-2">
            <Card className="overflow-hidden mb-8">
              <div className="aspect-video bg-gradient-to-r from-blue-400 to-blue-600"></div>
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h1 className="text-4xl font-bold text-slate-900 mb-2">{campaign.title}</h1>
                    <p className="text-slate-600">Sponsored by {campaign.ngo_name}</p>
                  </div>
                  <Badge className="bg-green-100 text-green-800">{campaign.status}</Badge>
                </div>

                <p className="text-slate-700 mb-8 text-balance">{campaign.description}</p>

                {/* Progress Bar */}
                <div className="bg-slate-100 p-6 rounded-lg mb-8">
                  <div className="flex justify-between mb-3">
                    <span className="font-semibold text-slate-900">Funding Goal</span>
                    <span className="font-bold text-slate-900">{Math.round(progressPercent)}%</span>
                  </div>
                  <div className="w-full bg-slate-300 rounded-full h-3 mb-3">
                    <div
                      className="bg-green-600 h-3 rounded-full transition-all"
                      style={{ width: `${progressPercent}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600">
                      ETB {campaign.amount_raised.toLocaleString()}
                    </span>
                    <span className="text-slate-600">
                      of ETB {campaign.goal_amount.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            </Card>

            {/* Timeline */}
            {campaign.timeline && campaign.timeline.length > 0 && (
              <Card className="p-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Campaign Timeline</h2>
                <div className="space-y-4">
                  {campaign.timeline.map((event, idx) => (
                    <div key={idx} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-3 h-3 bg-blue-600 rounded-full mt-1.5"></div>
                        {idx < campaign.timeline.length - 1 && (
                          <div className="w-0.5 h-12 bg-slate-200 my-2"></div>
                        )}
                      </div>
                      <div className="pb-4">
                        <p className="font-bold text-slate-900">{event.status}</p>
                        <p className="text-sm text-slate-600">{event.description}</p>
                        <p className="text-xs text-slate-500 mt-1">
                          {new Date(event.timestamp).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            )}
          </div>

          {/* Donation Card */}
          <div className="lg:col-span-1">
            <Card className="p-8 sticky top-8">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Make a Donation</h3>

              <form onSubmit={handleDonate} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-900 mb-2">
                    Amount (ETB)
                  </label>
                  <input
                    type="number"
                    placeholder="Enter amount"
                    value={donationAmount}
                    onChange={(e) => setDonationAmount(e.target.value)}
                    required
                    min="100"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                  />
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Your Donation (95%):</span>
                    <span className="font-semibold text-slate-900">
                      ETB {(parseFloat(donationAmount || 0) * 0.95).toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Platform Fee (5%):</span>
                    <span className="font-semibold text-slate-900">
                      ETB {(parseFloat(donationAmount || 0) * 0.05).toFixed(2)}
                    </span>
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={donating || !donationAmount}
                  className="w-full bg-green-600 hover:bg-green-700 text-white py-3"
                >
                  {donating ? 'Processing...' : 'Donate Now'}
                </Button>
              </form>

              <p className="text-xs text-slate-600 text-center mt-6">
                95% of your donation goes directly to the NGO. 5% is a platform service fee.
              </p>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
