'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

interface DashboardStats {
  total_campaigns: number
  live_campaigns: number
  pending_campaigns: number
  total_funds_raised: number
  ngo_balance: number
}

interface Campaign {
  id: number
  title: string
  status: string
  amount_raised: number
  goal_amount: number
  created_at: string
}

export default function NGOAdminDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [campaigns, setCampaigns] = useState<Campaign[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const ngoId = 1 // This should come from auth context

  useEffect(() => {
    const fetchDashboardData = async () => {
      const token = localStorage.getItem('auth_token')
      if (!token) {
        setError('Please log in to access this dashboard')
        setLoading(false)
        return
      }

      try {
        setLoading(true)
        setError(null)
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api'

        // ASYNC/AWAIT PATTERN: Using Promise.all to fetch multiple data sources in parallel
        // This demonstrates proper async/await with parallel API calls awaited together
        const [statsResponse, campaignsResponse] = await Promise.all([
          fetch(`${apiUrl}/v1/admin/ngo/${ngoId}/stats`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
          fetch(`${apiUrl}/v1/admin/ngo/${ngoId}/campaigns`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ])

        if (!statsResponse.ok || !campaignsResponse.ok) {
          throw new Error('Failed to fetch dashboard data')
        }

        // ASYNC/AWAIT: Awaiting JSON parsing for both responses
        const statsData = await statsResponse.json()
        const campaignsData = await campaignsResponse.json()

        setStats(statsData)
        setCampaigns(campaignsData.campaigns || [])
      } catch (err) {
        console.error('[NGO Dashboard] Error:', err)
        setError('Failed to load dashboard data. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchDashboardData()
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Live':
        return 'bg-green-100 text-green-800'
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'Rejected':
        return 'bg-red-100 text-red-800'
      case 'Completed':
        return 'bg-blue-100 text-blue-800'
      default:
        return 'bg-slate-100 text-slate-800'
    }
  }

  if (loading) {
    return <div className="p-8 text-slate-600">Loading dashboard...</div>
  }

  if (error) {
    return (
      <div className="p-8">
        <div className="bg-red-50 text-red-800 p-4 rounded-lg">{error}</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white shadow py-6 px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-slate-900">NGO Admin Dashboard</h1>
        <p className="text-slate-600 mt-1">Manage your campaigns and track fundraising progress</p>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Stats Grid */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            <Card className="p-6">
              <p className="text-slate-600 text-sm mb-2">Total Campaigns</p>
              <p className="text-3xl font-bold text-slate-900">{stats.total_campaigns}</p>
            </Card>
            <Card className="p-6">
              <p className="text-slate-600 text-sm mb-2">Live Campaigns</p>
              <p className="text-3xl font-bold text-green-600">{stats.live_campaigns}</p>
            </Card>
            <Card className="p-6">
              <p className="text-slate-600 text-sm mb-2">Pending Review</p>
              <p className="text-3xl font-bold text-yellow-600">{stats.pending_campaigns}</p>
            </Card>
            <Card className="p-6">
              <p className="text-slate-600 text-sm mb-2">NGO Balance (ETB)</p>
              <p className="text-3xl font-bold text-blue-600">
                {stats.ngo_balance.toLocaleString()}
              </p>
            </Card>
          </div>
        )}

        {/* Campaigns List */}
        <Card className="overflow-hidden">
          <div className="px-6 py-4 bg-slate-50 border-b">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold text-slate-900">Your Campaigns</h2>
              <Button className="bg-blue-600 hover:bg-blue-700">Create Campaign</Button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-900">
                    Campaign
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-900">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-900">
                    Progress
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-900">
                    Funds Raised
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-900">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {campaigns.length > 0 ? (
                  campaigns.map((campaign) => (
                    <tr key={campaign.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4">
                        <p className="font-medium text-slate-900">{campaign.title}</p>
                        <p className="text-xs text-slate-600">
                          {new Date(campaign.created_at).toLocaleDateString()}
                        </p>
                      </td>
                      <td className="px-6 py-4">
                        <Badge className={getStatusColor(campaign.status)}>
                          {campaign.status}
                        </Badge>
                      </td>
                      <td className="px-6 py-4">
                        <div className="w-full bg-slate-200 rounded-full h-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full"
                            style={{
                              width: `${Math.min(
                                (campaign.amount_raised / campaign.goal_amount) * 100,
                                100
                              )}%`,
                            }}
                          ></div>
                        </div>
                        <p className="text-xs text-slate-600 mt-1">
                          {Math.round((campaign.amount_raised / campaign.goal_amount) * 100)}%
                        </p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="font-medium text-slate-900">
                          ETB {campaign.amount_raised.toLocaleString()}
                        </p>
                        <p className="text-xs text-slate-600">
                          of {campaign.goal_amount.toLocaleString()}
                        </p>
                      </td>
                      <td className="px-6 py-4">
                        <Button variant="outline" size="sm">
                          View
                        </Button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-slate-600">
                      No campaigns yet. Create your first campaign to get started!
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>

        {/* PoD Status Card */}
        <Card className="mt-8 p-6 bg-amber-50 border-amber-200">
          <h3 className="font-bold text-amber-900 mb-3">Proof of Delivery Status</h3>
          <p className="text-sm text-amber-800 mb-4">
            Campaigns completed over 30 days ago require Proof of Delivery submission to maintain campaign approval privileges.
          </p>
          <Button variant="outline" className="border-amber-300 text-amber-900 hover:bg-amber-100 bg-transparent">
            View PoD Submissions
          </Button>
        </Card>
      </main>
    </div>
  )
}
