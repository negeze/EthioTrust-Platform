# EthioTrust Frontend Architecture & Page Structure

## Complete Frontend Folder Organization

```
app/
├── page.tsx                              # 1. Home/Landing
├── layout.tsx                            # Root layout
│
├── (public)/                             # Public routes - No auth required
│   ├── campaigns/
│   │   └── page.tsx                      # 2. Browse all campaigns
│   ├── campaign/[id]/
│   │   └── page.tsx                      # 3. Campaign detail page
│   └── transparency/
│       └── page.tsx                      # 4. Transparency logs
│
├── auth/                                 # Authentication
│   ├── login/
│   │   └── page.tsx                      # 5. Login page
│   ├── register/
│   │   └── page.tsx                      # 6. Register/Sign up
│   └── logout/
│       └── page.tsx                      # 7. Logout handler
│
├── donor-dashboard/ (Protected)          # Donor Portal
│   ├── page.tsx                          # 8. Donor dashboard home
│   ├── my-donations/
│   │   └── page.tsx                      # 9. Donation history
│   └── watchlist/
│       └── page.tsx                      # 10. Saved campaigns
│
├── ngo-dashboard/ (Protected)            # NGO Admin Portal ⭐ MAIN EXAMPLE
│   ├── page.tsx                          # 11. NGO dashboard (ASYNC EXAMPLE)
│   ├── campaigns/
│   │   ├── page.tsx                      # 12. NGO's campaigns
│   │   ├── create/
│   │   │   └── page.tsx                  # 13. Create campaign
│   │   └── [id]/
│   │       ├── page.tsx                  # 14. Edit campaign
│   │       └── verification/
│   │           └── page.tsx              # 15. Verification status
│   │
│   ├── verification/                     # Document review workflow
│   │   ├── page.tsx                      # 16. Pre-screened list
│   │   └── [id]/
│   │       └── page.tsx                  # 17. Review documents
│   │
│   ├── staff/
│   │   ├── page.tsx                      # 18. Manage staff
│   │   └── [id]/
│   │       └── page.tsx                  # 19. Edit staff
│   │
│   └── settings/
│       └── page.tsx                      # 20. NGO settings
│
├── beneficiary-portal/ (Protected)       # Beneficiary/Campaigner
│   ├── page.tsx                          # 21. Beneficiary dashboard
│   ├── campaigns/
│   │   ├── page.tsx                      # 22. My campaigns
│   │   ├── create/
│   │   │   └── page.tsx                  # 23. Create campaign
│   │   └── [id]/
│   │       ├── page.tsx                  # 24. Campaign details
│   │       └── proof-of-delivery/
│   │           └── page.tsx              # 25. Submit PoD
│   │
│   └── profile/
│       └── page.tsx                      # 26. Profile/settings
│
└── admin-dashboard/ (Protected)          # Super Admin
    ├── page.tsx                          # 27. Admin dashboard
    ├── users/
    │   └── page.tsx                      # 28. Manage users
    ├── campaigns/
    │   └── page.tsx                      # 29. All campaigns
    └── reports/
        └── page.tsx                      # 30. System reports

components/
├── ui/                                   # shadcn/ui pre-installed
│   ├── button.tsx
│   ├── card.tsx
│   ├── input.tsx
│   ├── skeleton.tsx
│   └── ... (40+ components available)
│
├── campaigns/
│   ├── campaign-card.tsx
│   ├── campaign-form.tsx
│   └── progress-bar.tsx
│
├── donations/
│   ├── donation-form.tsx
│   └── donation-history.tsx
│
├── ngo-dashboard/
│   ├── stats-card.tsx
│   ├── campaign-manager.tsx
│   └── verification-list.tsx
│
├── auth/
│   ├── login-form.tsx
│   ├── register-form.tsx
│   └── protected-route.tsx
│
└── layout/
    ├── navbar.tsx
    ├── sidebar.tsx
    └── footer.tsx

lib/
├── api-client.ts                         # ⭐ MAIN: All async API functions
├── utils.ts                              # Helper functions
├── auth.ts                               # Auth utilities
└── validators.ts                         # Form validation

hooks/
├── use-fetch-campaigns.ts                # Custom fetch hook
├── use-auth.ts                           # Auth state
├── use-pagination.ts                     # Pagination logic
└── use-mobile.tsx                        # Mobile detection (pre-installed)

types/
├── campaign.ts                           # Campaign interfaces
├── donation.ts                           # Donation interfaces
├── auth.ts                               # User/auth types
└── api.ts                                # API response types
```

---

## Async/Await API Integration

### All functions in `lib/api-client.ts` are ASYNC with AWAIT

**Example 1: Single async call**
```typescript
export async function fetchCampaigns(filters?: any) {
  try {
    const response = await fetch(`${API_BASE_URL}/campaigns`, {...});
    if (!response.ok) throw new Error(`Failed: ${response.status}`);
    return await response.json();  // ← AWAITED
  } catch (error) {
    console.error('[API] Error:', error);
    throw error;
  }
}
```

**Example 2: Page using async with useEffect**
```typescript
useEffect(() => {
  const loadData = async () => {
    try {
      // AWAIT the async API call
      const data = await fetchCampaigns({ status: 'active' });
      setCampaigns(data.campaigns);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  
  loadData();
}, []);
```

**Example 3: Multiple parallel async calls**
```typescript
// Both are AWAITED simultaneously
const [stats, campaigns] = await Promise.all([
  fetchNgoStats(ngoId, token),
  fetchNGOCampaigns(ngoId, token),
]);
```

---

## Page Number Summary

| # | Page | Route | Auth Required |
|---|------|-------|---------------|
| 1 | Home | `/` | ❌ |
| 2 | Browse Campaigns | `/campaigns` | ❌ |
| 3 | Campaign Detail | `/campaign/[id]` | ❌ |
| 4 | Transparency Logs | `/transparency` | ❌ |
| 5 | Login | `/auth/login` | ❌ |
| 6 | Register | `/auth/register` | ❌ |
| 7 | Logout | `/auth/logout` | ✅ |
| 8 | Donor Dashboard | `/donor-dashboard` | ✅ |
| 9 | My Donations | `/donor-dashboard/my-donations` | ✅ |
| 10 | Watchlist | `/donor-dashboard/watchlist` | ✅ |
| **11** | **NGO Dashboard** ⭐ | **/ngo-dashboard** | ✅ |
| 12 | NGO Campaigns | `/ngo-dashboard/campaigns` | ✅ |
| 13 | Create Campaign | `/ngo-dashboard/campaigns/create` | ✅ |
| 14 | Edit Campaign | `/ngo-dashboard/campaigns/[id]` | ✅ |
| 15 | Verification Status | `/ngo-dashboard/campaigns/[id]/verification` | ✅ |
| 16 | Pre-Screened | `/ngo-dashboard/verification` | ✅ |
| 17 | Review Documents | `/ngo-dashboard/verification/[id]` | ✅ |
| 18 | Staff Management | `/ngo-dashboard/staff` | ✅ |
| 19 | Edit Staff | `/ngo-dashboard/staff/[id]` | ✅ |
| 20 | NGO Settings | `/ngo-dashboard/settings` | ✅ |
| 21 | Beneficiary Dashboard | `/beneficiary-portal` | ✅ |
| 22 | My Campaigns | `/beneficiary-portal/campaigns` | ✅ |
| 23 | Create Campaign | `/beneficiary-portal/campaigns/create` | ✅ |
| 24 | Campaign Details | `/beneficiary-portal/campaigns/[id]` | ✅ |
| 25 | Proof of Delivery | `/beneficiary-portal/campaigns/[id]/proof-of-delivery` | ✅ |
| 26 | Beneficiary Profile | `/beneficiary-portal/profile` | ✅ |
| 27 | Admin Dashboard | `/admin-dashboard` | ✅ |
| 28 | Manage Users | `/admin-dashboard/users` | ✅ |
| 29 | All Campaigns | `/admin-dashboard/campaigns` | ✅ |
| 30 | System Reports | `/admin-dashboard/reports` | ✅ |

---

## Backend API Endpoints (for await calls)

```
BASE: http://localhost:3001/api (set in NEXT_PUBLIC_API_URL)

CAMPAIGNS
  GET    /campaigns
  GET    /campaigns/{id}
  POST   /campaigns
  PUT    /campaigns/{id}

DONATIONS
  POST   /donations
  GET    /campaigns/{id}/donations

AUTH
  POST   /auth/login
  POST   /auth/register

NGO DASHBOARD
  GET    /ngo/{ngoId}/stats          ← Awaited in page
  GET    /ngo/{ngoId}/campaigns      ← Awaited in page
  GET    /ngo/{ngoId}/prescreened    ← Awaited in page

VERIFICATION
  GET    /campaigns/{id}/verification-status
  POST   /campaigns/{id}/documents
  GET    /campaigns/{id}/audit-log
```

---

## Environment Setup

Create `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

---

## Summary

✅ **30 total pages** mapped to routes
✅ **Async/await pattern** throughout API layer
✅ **Promise.all** for parallel async operations
✅ **Error handling** in all async functions
✅ **TypeScript types** for safety
✅ **shadcn/ui components** pre-installed
✅ **Tailwind CSS** for styling
