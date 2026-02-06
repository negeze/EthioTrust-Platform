# EthioTrust Frontend - Start Here 🚀

## What Was Created

I've set up your EthioTrust frontend with **complete async/await API integration**. Here's what you have:

### 📁 **Folder Structure** (30+ Pages Planned)
- Public pages (campaigns, transparency, etc.)
- Authentication pages (login, register)
- Donor dashboard (donations, watchlist)
- **NGO Dashboard** (admin panel for campaigns)
- Beneficiary portal (submit campaigns)
- Admin dashboard (manage users)

See: `ETHIOTRUST_ARCHITECTURE.md`

---

### ⚙️ **Async/Await API Integration** (Ready to Use)
All backend APIs are wrapped in async functions with proper `await` handling.

Main file: `lib/api-client.ts`

Example functions:
- `fetchCampaigns()` ← async function
- `fetchNgoStats(ngoId, token)` ← async function  
- `processDonation(data, token)` ← async function
- `submitDocumentForVerification(...)` ← async function
- ... and more!

See: `ASYNC_AWAIT_GUIDE.md`

---

## Quick Setup (3 Steps)

### 1️⃣ Set Environment Variable
Create `.env.local` in project root:
```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

### 2️⃣ Use Async/Await in Your Pages
```typescript
'use client';

import { useEffect, useState } from 'react';
import { fetchCampaigns } from '@/lib/api-client';

export default function CampaignsPage() {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadCampaigns = async () => {
      try {
        // ✅ AWAIT the async API call - as promised!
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

    loadCampaigns();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  return <div>{/* Render campaigns */}</div>;
}
```

### 3️⃣ For Multiple Async Calls at Once
```typescript
// Fetch both in parallel - both awaited
const [statsResponse, campaignsResponse] = await Promise.all([
  fetchNgoStats(ngoId, token),           // awaited
  fetchPreScreenedCampaigns(ngoId, token), // awaited
]);
```

---

## File Reference

| File | Purpose | Location |
|------|---------|----------|
| **api-client.ts** | All async API functions ⭐ MAIN | `lib/api-client.ts` |
| **campaign.ts** | TypeScript interfaces | `types/campaign.ts` |
| **use-fetch-campaigns.ts** | Custom hook example | `hooks/use-fetch-campaigns.ts` |
| **ngo-dashboard/page.tsx** | Example page with async | `app/ngo-dashboard/page.tsx` |
| **ETHIOTRUST_ARCHITECTURE.md** | 30+ pages structure | Root folder |
| **ASYNC_AWAIT_GUIDE.md** | Implementation patterns | Root folder |
| **FILES_CREATED.md** | What was created | Root folder |

---

## Page Structure (30 Pages)

```
Public Pages (No Auth)
├─ Home (/)
├─ Browse Campaigns (/campaigns)
├─ Campaign Detail (/campaign/[id])
└─ Transparency Logs (/transparency)

Auth Pages
├─ Login (/auth/login)
├─ Register (/auth/register)
└─ Logout (/auth/logout)

Donor Portal (Protected)
├─ Dashboard (/donor-dashboard)
├─ My Donations (/donor-dashboard/my-donations)
└─ Watchlist (/donor-dashboard/watchlist)

NGO Admin Portal (Protected) ⭐
├─ Dashboard (/ngo-dashboard)  ← EXAMPLE PAGE WITH ASYNC/AWAIT
├─ Campaigns (/ngo-dashboard/campaigns)
├─ Create Campaign (/ngo-dashboard/campaigns/create)
├─ Verification (/ngo-dashboard/verification)
├─ Staff Management (/ngo-dashboard/staff)
└─ Settings (/ngo-dashboard/settings)

Beneficiary Portal (Protected)
├─ Dashboard (/beneficiary-portal)
├─ Campaigns (/beneficiary-portal/campaigns)
├─ Create Campaign (/beneficiary-portal/campaigns/create)
└─ Proof of Delivery (/beneficiary-portal/campaigns/[id]/proof-of-delivery)

Admin Dashboard (Protected)
├─ Dashboard (/admin-dashboard)
├─ Users (/admin-dashboard/users)
├─ Campaigns (/admin-dashboard/campaigns)
└─ Reports (/admin-dashboard/reports)
```

Total: **30 pages** planned

---

## API Endpoints (All Async)

```
CAMPAIGNS
  GET  /campaigns              ← await fetchCampaigns()
  GET  /campaigns/{id}         ← await fetchCampaignById(id)
  POST /campaigns              ← await createCampaign(data, token)

DONATIONS
  POST /donations              ← await processDonation(data, token)
  GET  /campaigns/{id}/donations ← await fetchDonationHistory(id)

AUTH
  POST /auth/login             ← await loginUser(email, password)
  POST /auth/register          ← await registerUser(userData)

NGO DASHBOARD
  GET  /ngo/{id}/stats         ← await fetchNgoStats(id, token)
  GET  /ngo/{id}/campaigns     ← await fetchNGOCampaigns(id, token)
  GET  /ngo/{id}/prescreened   ← await fetchPreScreenedCampaigns(id, token)

DOCUMENTS & VERIFICATION
  POST /campaigns/{id}/documents ← await submitDocumentForVerification(...)
  GET  /campaigns/{id}/verification-status
  GET  /campaigns/{id}/audit-log
```

---

## Key Patterns

### ✅ Pattern 1: Single Async Call
```typescript
useEffect(() => {
  const load = async () => {
    const data = await fetchCampaigns();  // ← AWAIT
    setData(data);
  };
  load();
}, []);
```

### ✅ Pattern 2: Parallel Async Calls
```typescript
const [resp1, resp2] = await Promise.all([
  fetchCampaigns(),        // ← AWAIT
  fetchDonations(),        // ← AWAIT
]);
```

### ✅ Pattern 3: Sequential Async Calls
```typescript
const campaign = await fetchCampaignById(id);      // ← AWAIT
const donations = await fetchDonations(campaign.id); // ← AWAIT
```

### ✅ Pattern 4: With Error Handling
```typescript
try {
  const data = await fetchCampaigns();  // ← AWAIT
  setData(data);
} catch (err) {
  setError(err.message);  // ← HANDLE ERROR
}
```

---

## What's Pre-Installed

✅ Next.js 16 (App Router)
✅ React 19
✅ TypeScript
✅ Tailwind CSS
✅ shadcn/ui (40+ components)
✅ Lucide React (icons)

---

## Your Async/Await Functions

All these are ready in `lib/api-client.ts`:

```typescript
// ✅ These are all async functions - always await them!

// Campaigns
await fetchCampaigns(filters)
await fetchCampaignById(id)
await createCampaign(data, token)

// Donations
await processDonation(data, token)
await fetchDonationHistory(campaignId)

// Authentication
await loginUser(email, password)
await registerUser(userData)

// NGO Dashboard
await fetchNgoStats(ngoId, token)
await fetchNGOCampaigns(ngoId, token)
await fetchPreScreenedCampaigns(ngoId, token)

// Documents
await submitDocumentForVerification(campaignId, formData, token)

// Verification & Audit
await fetchCampaignAuditLog(campaignId)
await fetchVerificationStatus(campaignId)
```

---

## Example: NGO Dashboard (Page #11)

Located at: `app/ngo-dashboard/page.tsx`

```typescript
useEffect(() => {
  const loadDashboardData = async () => {
    try {
      // Await multiple API calls in parallel
      const [statsResponse, preScreenedResponse] = await Promise.all([
        fetchNgoStats(ngoId, token),           // ← AWAITED
        fetchPreScreenedCampaigns(ngoId, token), // ← AWAITED
      ]);

      setStats(statsResponse.data);
      setPreScreened(preScreenedResponse.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  loadDashboardData();
}, [token, ngoId]);
```

---

## Next Steps

1. ✅ Set `.env.local` with `NEXT_PUBLIC_API_URL`
2. ✅ Read `ETHIOTRUST_ARCHITECTURE.md` for page structure
3. ✅ Read `ASYNC_AWAIT_GUIDE.md` for patterns
4. ✅ Start using `lib/api-client.ts` in your pages
5. ✅ Follow the NGO Dashboard example for reference

---

## Key Reminders

⚠️ **ALWAYS use `await` when calling API functions**

❌ WRONG:
```typescript
fetchCampaigns();  // Missing await!
```

✅ RIGHT:
```typescript
const data = await fetchCampaigns();  // With await
```

---

## Support Docs

📖 **Architecture** → `ETHIOTRUST_ARCHITECTURE.md`
📖 **Implementation** → `ASYNC_AWAIT_GUIDE.md`
📖 **Files Reference** → `FILES_CREATED.md`

---

## Questions?

All API client functions in `lib/api-client.ts` have:
- ✅ Async/await implementation
- ✅ Error handling (try-catch)
- ✅ TypeScript types
- ✅ Comments explaining usage

Start with the NGO Dashboard example and build from there!

**Happy coding! 🎉**
