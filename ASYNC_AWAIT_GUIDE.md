# EthioTrust: Async/Await Implementation Guide

## Quick Start

All API functions in the backend are integrated with **async/await promises**. Here's how to use them:

---

## 1. API Client Layer (`lib/api-client.ts`)

Every function is `async` and returns a `Promise`:

```typescript
// ✅ CORRECT - Function is async
export async function fetchCampaigns(filters?: any) {
  try {
    const response = await fetch(`${API_BASE_URL}/campaigns`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });
    
    if (!response.ok) throw new Error(`Failed: ${response.status}`);
    
    // ✅ Response is awaited
    return await response.json();
  } catch (error) {
    console.error('[API] Error fetching campaigns:', error);
    throw error;  // Pass error to caller
  }
}

// ✅ CORRECT - Function is async with auth token
export async function fetchNgoStats(ngoId: string, token: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/ngo/${ngoId}/stats`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });
    
    if (!response.ok) throw new Error(`Failed: ${response.status}`);
    return await response.json();  // ← AWAITED
  } catch (error) {
    console.error('[API] Error fetching NGO stats:', error);
    throw error;
  }
}
```

Available functions:
- `fetchCampaigns(filters?)` → awaited
- `fetchCampaignById(id)` → awaited
- `createCampaign(data, token)` → awaited
- `processDonation(data, token?)` → awaited
- `fetchDonationHistory(campaignId)` → awaited
- `loginUser(email, password)` → awaited
- `registerUser(userData)` → awaited
- `fetchNgoStats(ngoId, token)` → awaited
- `fetchPreScreenedCampaigns(ngoId, token)` → awaited
- `submitDocumentForVerification(campaignId, formData, token)` → awaited
- `fetchCampaignAuditLog(campaignId)` → awaited

---

## 2. Using in Components (Most Common Pattern)

### Pattern A: Single async call in useEffect

```typescript
'use client';

import { useEffect, useState } from 'react';
import { fetchCampaigns } from '@/lib/api-client';

export default function CampaignsPage() {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Create async function inside useEffect
    const loadCampaigns = async () => {
      try {
        setLoading(true);
        
        // ✅ AWAIT the async API function
        const response = await fetchCampaigns({ status: 'active' });
        
        if (response.success) {
          setCampaigns(response.data.campaigns || []);
        } else {
          setError(response.error);
        }
      } catch (err) {
        setError(err.message);
        console.error('[v0] Error:', err);
      } finally {
        setLoading(false);
      }
    };
    
    // Call the async function
    loadCampaigns();
  }, []);

  // Render based on states...
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  return <div>{/* Render campaigns */}</div>;
}
```

### Pattern B: Multiple parallel async calls

```typescript
useEffect(() => {
  const loadData = async () => {
    try {
      setLoading(true);
      
      // ✅ Use Promise.all to await multiple calls simultaneously
      const [statsResponse, campaignsResponse] = await Promise.all([
        fetchNgoStats(ngoId, token),           // awaited
        fetchPreScreenedCampaigns(ngoId, token),  // awaited
      ]);
      
      if (statsResponse.success) setStats(statsResponse.data);
      if (campaignsResponse.success) setCampaigns(campaignsResponse.data);
      
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  
  loadData();
}, [token, ngoId]);
```

### Pattern C: Sequential async calls

```typescript
useEffect(() => {
  const loadData = async () => {
    try {
      // First await
      const campaign = await fetchCampaignById(campaignId);
      
      // Then use result in next await
      const donations = await fetchDonationHistory(campaign.id);
      
      setData({ campaign, donations });
    } catch (err) {
      setError(err.message);
    }
  };
  
  loadData();
}, [campaignId]);
```

---

## 3. Error Handling

Always use try-catch:

```typescript
const loadData = async () => {
  try {
    // ✅ Await the async call
    const response = await fetchCampaigns();
    // Use response...
  } catch (error) {
    // ✅ Handle error from API
    if (error instanceof TypeError) {
      console.error('Network error:', error);
    } else {
      console.error('API error:', error.message);
    }
  }
};
```

---

## 4. Real Example: NGO Dashboard (Page 11)

Located at: `/app/ngo-dashboard/page.tsx`

```typescript
'use client';

import { useEffect, useState } from 'react';
import { fetchNgoStats, fetchPreScreenedCampaigns } from '@/lib/api-client';

interface NgoStats {
  totalCampaigns: number;
  activeCampaigns: number;
  totalFundsRaised: number;
}

export default function NgoDashboardPage() {
  const [stats, setStats] = useState<NgoStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Get auth token from storage/context
  const token = localStorage.getItem('auth_token') || '';
  const ngoId = localStorage.getItem('ngo_id') || '';

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        setLoading(true);
        setError(null);

        // ✅ AWAIT both async calls in parallel
        const [statsResponse, campaignsResponse] = await Promise.all([
          fetchNgoStats(ngoId, token),           // awaited API call
          fetchPreScreenedCampaigns(ngoId, token), // awaited API call
        ]);

        if (statsResponse.success && statsResponse.data) {
          setStats(statsResponse.data);  // Update state with awaited data
        }

        if (!statsResponse.success) {
          setError(statsResponse.error || 'Failed to load statistics');
        }
      } catch (err) {
        console.error('[NgoDashboard] Error:', err);
        setError('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();
  }, [token, ngoId]);

  if (loading) return <div>Loading dashboard...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h1>NGO Dashboard</h1>
      {stats && (
        <div>
          <p>Total Campaigns: {stats.totalCampaigns}</p>
          <p>Active: {stats.activeCampaigns}</p>
          <p>Funds Raised: ${stats.totalFundsRaised}</p>
        </div>
      )}
    </div>
  );
}
```

---

## 5. Custom Hook Pattern

Create `hooks/use-fetch-campaigns.ts`:

```typescript
import { useEffect, useState } from 'react';
import { fetchCampaigns } from '@/lib/api-client';

export function useFetchCampaigns(filters?: any) {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        // ✅ AWAIT inside custom hook
        const response = await fetchCampaigns(filters);
        
        if (response.success) {
          setCampaigns(response.data.campaigns || []);
        } else {
          setError(response.error);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [filters?.status, filters?.category]);

  return { campaigns, loading, error };
}
```

Usage in component:

```typescript
export default function CampaignsPage() {
  const { campaigns, loading, error } = useFetchCampaigns({ status: 'active' });
  
  // Use the awaited data...
}
```

---

## 6. Checklist for Implementation

- [ ] Use `async` function inside `useEffect`
- [ ] Always `await` API calls from `lib/api-client.ts`
- [ ] Wrap in try-catch block
- [ ] Handle loading state
- [ ] Handle error state
- [ ] Use `Promise.all` for parallel async calls
- [ ] Set environment variable: `NEXT_PUBLIC_API_URL`
- [ ] Never use `localStorage` directly for API tokens (use auth context)
- [ ] Always pass token to protected endpoints

---

## 7. Backend API Base URL

Set in `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

All API calls will use this automatically.

---

## Summary

**Key Points:**
✅ All API functions are `async` functions  
✅ Always `await` when calling them  
✅ Use `useEffect` for side effects  
✅ Handle loading/error states  
✅ Use `Promise.all` for parallel operations  
✅ Use `try-catch` for error handling  
✅ Never forget the `await` keyword!
