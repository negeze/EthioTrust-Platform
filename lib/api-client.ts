/**
 * EthioTrust API Client
 * 
 * Central hub for all async/await backend API calls.
 * Every function is async and uses await for proper promise handling.
 * 
 * Environment Variable:
 * NEXT_PUBLIC_API_URL - Backend API base URL (default: http://localhost:3001/api)
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api'

// ============================================================================
// AUTHENTICATION MODULE
// ============================================================================

export async function registerUser(userData: {
  email: string
  password: string
  first_name: string
  last_name: string
}) {
  try {
    const response = await fetch(`${API_BASE_URL}/v1/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData),
    })

    if (!response.ok) throw new Error('Registration failed')
    return await response.json()
  } catch (error) {
    console.error('[API] Registration error:', error)
    throw error
  }
}

export async function loginUser(credentials: { email: string; password: string }) {
  try {
    const response = await fetch(`${API_BASE_URL}/v1/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    })

    if (!response.ok) throw new Error('Login failed')
    return await response.json()
  } catch (error) {
    console.error('[API] Login error:', error)
    throw error
  }
}

export async function verifyFaydaID(idNumber: string, token: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/v1/auth/fayda-verify`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ id_number: idNumber }),
    })

    if (!response.ok) throw new Error('Fayda verification failed')
    return await response.json()
  } catch (error) {
    console.error('[API] Fayda verification error:', error)
    throw error
  }
}

// ============================================================================
// CAMPAIGN MODULE
// ============================================================================

export async function fetchTrendingCampaigns(limit: number = 10) {
  try {
    const response = await fetch(
      `${API_BASE_URL}/v1/campaigns/trending?limit=${limit}`,
      { method: 'GET' }
    )

    if (!response.ok) throw new Error('Failed to fetch trending campaigns')
    return await response.json()
  } catch (error) {
    console.error('[API] Trending campaigns error:', error)
    throw error
  }
}

export async function fetchAllCampaigns(status?: string) {
  try {
    const url = status
      ? `${API_BASE_URL}/v1/campaigns?status=${status}`
      : `${API_BASE_URL}/v1/campaigns`

    const response = await fetch(url, { method: 'GET' })

    if (!response.ok) throw new Error('Failed to fetch campaigns')
    return await response.json()
  } catch (error) {
    console.error('[API] All campaigns error:', error)
    throw error
  }
}

export async function fetchCampaignDetail(campaignId: string | number) {
  try {
    const response = await fetch(`${API_BASE_URL}/v1/campaigns/${campaignId}`, {
      method: 'GET',
    })

    if (!response.ok) throw new Error('Failed to fetch campaign')
    return await response.json()
  } catch (error) {
    console.error('[API] Campaign detail error:', error)
    throw error
  }
}

export async function initiateCampaign(
  campaignData: {
    title: string
    description: string
    goal_amount: number
    category_id: string
    ngo_id: string
  },
  token: string
) {
  try {
    const response = await fetch(`${API_BASE_URL}/v1/campaigns/initiate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(campaignData),
    })

    if (!response.ok) throw new Error('Failed to initiate campaign')
    return await response.json()
  } catch (error) {
    console.error('[API] Initiate campaign error:', error)
    throw error
  }
}

export async function uploadCampaignEvidence(
  campaignId: number,
  documentData: { document_type: string; file_url: string },
  token: string
) {
  try {
    const response = await fetch(
      `${API_BASE_URL}/v1/campaigns/${campaignId}/evidence`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(documentData),
      }
    )

    if (!response.ok) throw new Error('Failed to upload evidence')
    return await response.json()
  } catch (error) {
    console.error('[API] Upload evidence error:', error)
    throw error
  }
}

export async function getOCRReport(campaignId: number, token: string) {
  try {
    const response = await fetch(
      `${API_BASE_URL}/v1/campaigns/${campaignId}/ocr-report`,
      {
        method: 'GET',
        headers: { Authorization: `Bearer ${token}` },
      }
    )

    if (!response.ok) throw new Error('Failed to fetch OCR report')
    return await response.json()
  } catch (error) {
    console.error('[API] OCR report error:', error)
    throw error
  }
}

export async function updateCampaignStatus(
  campaignId: number,
  statusData: { new_status: string; remarks: string },
  token: string
) {
  try {
    const response = await fetch(`${API_BASE_URL}/v1/campaigns/${campaignId}/status`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(statusData),
    })

    if (!response.ok) throw new Error('Failed to update campaign status')
    return await response.json()
  } catch (error) {
    console.error('[API] Update status error:', error)
    throw error
  }
}

// ============================================================================
// NGO ADMIN MODULE
// ============================================================================

export async function fetchVerifiedNGOs() {
  try {
    const response = await fetch(`${API_BASE_URL}/v1/ngos/verified`, {
      method: 'GET',
    })

    if (!response.ok) throw new Error('Failed to fetch NGOs')
    return await response.json()
  } catch (error) {
    console.error('[API] Fetch NGOs error:', error)
    throw error
  }
}

export async function fetchNGOVettingQueue(ngoId: number, token: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/v1/admin/vetting-queue`, {
      method: 'GET',
      headers: { Authorization: `Bearer ${token}` },
    })

    if (!response.ok) throw new Error('Failed to fetch vetting queue')
    return await response.json()
  } catch (error) {
    console.error('[API] Vetting queue error:', error)
    throw error
  }
}

export async function fetchNGOStats(ngoId: number, token: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/v1/admin/ngo/${ngoId}/stats`, {
      method: 'GET',
      headers: { Authorization: `Bearer ${token}` },
    })

    if (!response.ok) throw new Error('Failed to fetch NGO stats')
    return await response.json()
  } catch (error) {
    console.error('[API] NGO stats error:', error)
    throw error
  }
}

export async function fetchNGOCampaigns(ngoId: number, token: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/v1/admin/ngo/${ngoId}/campaigns`, {
      method: 'GET',
      headers: { Authorization: `Bearer ${token}` },
    })

    if (!response.ok) throw new Error('Failed to fetch NGO campaigns')
    return await response.json()
  } catch (error) {
    console.error('[API] NGO campaigns error:', error)
    throw error
  }
}

// ============================================================================
// DONATION & PAYMENT MODULE
// ============================================================================

export async function initiateDonation(donationData: {
  campaign_id: string | number
  amount: number
  currency: string
  email: string
  first_name: string
  last_name: string
}) {
  try {
    const response = await fetch(`${API_BASE_URL}/v1/donate/initialize`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(donationData),
    })

    if (!response.ok) throw new Error('Failed to initiate donation')
    return await response.json()
  } catch (error) {
    console.error('[API] Initiate donation error:', error)
    throw error
  }
}

export async function verifyDonationCallback(
  callbackData: {
    tx_ref: string
    status: string
  },
  token?: string
) {
  try {
    const response = await fetch(`${API_BASE_URL}/v1/donate/verify`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: JSON.stringify(callbackData),
    })

    if (!response.ok) throw new Error('Failed to verify donation')
    return await response.json()
  } catch (error) {
    console.error('[API] Verify donation error:', error)
    throw error
  }
}

// ============================================================================
// PROOF OF DELIVERY (PoD) MODULE
// ============================================================================

export async function submitProofOfDelivery(
  campaignId: number,
  podData: {
    settlement_receipt_url: string
    impact_photo_urls: string[]
    remarks: string
  },
  token: string
) {
  try {
    const response = await fetch(
      `${API_BASE_URL}/v1/campaigns/${campaignId}/pod-submit`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(podData),
      }
    )

    if (!response.ok) throw new Error('Failed to submit PoD')
    return await response.json()
  } catch (error) {
    console.error('[API] Submit PoD error:', error)
    throw error
  }
}

export async function getPendingPODSubmissions(ngoId: number, token: string) {
  try {
    const response = await fetch(
      `${API_BASE_URL}/v1/admin/ngo/${ngoId}/pending-pod`,
      {
        method: 'GET',
        headers: { Authorization: `Bearer ${token}` },
      }
    )

    if (!response.ok) throw new Error('Failed to fetch pending PoD')
    return await response.json()
  } catch (error) {
    console.error('[API] Pending PoD error:', error)
    throw error
  }
}

// ============================================================================
// TRANSPARENCY & REPORTING MODULE
// ============================================================================

export async function fetchCampaignTimeline(campaignId: number) {
  try {
    const response = await fetch(
      `${API_BASE_URL}/v1/campaigns/${campaignId}/timeline`,
      { method: 'GET' }
    )

    if (!response.ok) throw new Error('Failed to fetch timeline')
    return await response.json()
  } catch (error) {
    console.error('[API] Fetch timeline error:', error)
    throw error
  }
}

export async function fetchDonationHistory(campaignId: number) {
  try {
    const response = await fetch(
      `${API_BASE_URL}/v1/campaigns/${campaignId}/donations`,
      { method: 'GET' }
    )

    if (!response.ok) throw new Error('Failed to fetch donations')
    return await response.json()
  } catch (error) {
    console.error('[API] Fetch donations error:', error)
    throw error
  }
}
