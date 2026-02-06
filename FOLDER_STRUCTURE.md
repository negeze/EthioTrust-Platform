# EthioTrust Frontend - Folder Structure & Pages

## Complete Directory Layout

```
/vercel/share/v0-project/
├── app/
│   ├── layout.tsx                          # Root layout
│   ├── page.tsx                            # LANDING PAGE (/): Hero, trending campaigns, stats
│   ├── globals.css                         # Global styles
│   ├── favicon.ico
│   │
│   ├── (auth)/                             # Authentication routes (grouped, no URL prefix)
│   │   ├── login/
│   │   │   └── page.tsx                    # LOGIN PAGE (/auth/login): Sign in form
│   │   ├── register/
│   │   │   └── page.tsx                    # REGISTER PAGE (/auth/register): Sign up form
│   │   └── verify-fayda/
│   │       └── page.tsx                    # FAYDA VERIFICATION (/auth/verify-fayda): Identity verification
│   │
│   ├── donor/                              # Donor Portal
│   │   ├── campaigns/
│   │   │   └── page.tsx                    # DONOR CAMPAIGNS (/donor/campaigns): Browse & search campaigns
│   │   ├── dashboard/
│   │   │   └── page.tsx                    # DONOR DASHBOARD (/donor/dashboard): My donations, followed campaigns
│   │   └── history/
│   │       └── page.tsx                    # DONATION HISTORY (/donor/history): Past donations & receipts
│   │
│   ├── beneficiary/                        # Beneficiary Portal
│   │   ├── initiate-campaign/
│   │   │   └── page.tsx                    # INITIATE CAMPAIGN (/beneficiary/initiate-campaign): Create campaign
│   │   ├── my-campaigns/
│   │   │   └── page.tsx                    # MY CAMPAIGNS (/beneficiary/my-campaigns): Beneficiary's campaigns
│   │   └── upload-evidence/
│   │       └── [campaign-id]/
│   │           └── page.tsx                # UPLOAD EVIDENCE (/beneficiary/upload-evidence/[id]): Submit docs for OCR
│   │
│   ├── ngo-admin/                          # NGO Admin Dashboard
│   │   ├── dashboard/
│   │   │   └── page.tsx                    # NGO DASHBOARD (/ngo-admin/dashboard): Overview, stats, campaigns
│   │   ├── vetting-queue/
│   │   │   └── page.tsx                    # VETTING QUEUE (/ngo-admin/vetting-queue): Review pre-screened apps
│   │   ├── staff-management/
│   │   │   └── page.tsx                    # STAFF MANAGEMENT (/ngo-admin/staff-management): Add/remove staff
│   │   ├── proof-of-delivery/
│   │   │   └── page.tsx                    # POD SUBMISSIONS (/ngo-admin/proof-of-delivery): Submit impact reports
│   │   └── settings/
│   │       └── page.tsx                    # NGO SETTINGS (/ngo-admin/settings): NGO config, bank details
│   │
│   ├── campaigns/                          # Campaign Detail Pages
│   │   ├── [id]/
│   │   │   └── page.tsx                    # CAMPAIGN DETAIL (/campaigns/[id]): Full campaign view + donate
│   │   └── transparency-log/
│   │       ├── [id]/
│   │       │   └── page.tsx                # TRANSPARENCY LOG (/campaigns/transparency-log/[id]): Timeline & donors
│   │       └── page.tsx                    # ALL LOGS (/campaigns/transparency-log): Browse all public logs
│   │
│   ├── admin/                              # Super Admin Portal
│   │   ├── dashboard/
│   │   │   └── page.tsx                    # ADMIN DASHBOARD (/admin/dashboard): Platform-wide overview
│   │   ├── audit-log/
│   │   │   └── page.tsx                    # AUDIT LOG (/admin/audit-log): All system actions
│   │   └── ngo-management/
│   │       └── page.tsx                    # NGO MANAGEMENT (/admin/ngo-management): Approve/disable NGOs
│   │
│   └── api/                                # Internal API Routes
│       └── (handled by backend, proxy only if needed)
│
├── components/
│   ├── ui/                                 # shadcn/ui components (auto-generated)
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── textarea.tsx
│   │   ├── select.tsx
│   │   ├── badge.tsx
│   │   └── ... (50+ more)
│   │
│   ├── shared/                             # Shared components
│   │   ├── navbar.tsx                      # Top navigation
│   │   ├── footer.tsx                      # Footer
│   │   ├── sidebar.tsx                     # Admin sidebars
│   │   └── loading-spinner.tsx             # Loading states
│   │
│   ├── campaign/                           # Campaign-related components
│   │   ├── campaign-card.tsx               # Campaign display card
│   │   ├── progress-bar.tsx                # Funding progress indicator
│   │   ├── donation-form.tsx               # Donation input form
│   │   └── timeline.tsx                    # Campaign timeline
│   │
│   ├── ngo/                                # NGO-related components
│   │   ├── campaign-queue.tsx              # Vetting queue list
│   │   ├── ocr-result-display.tsx          # OCR report viewer
│   │   ├── staff-table.tsx                 # Staff management table
│   │   └── pod-form.tsx                    # PoD submission form
│   │
│   └── donor/                              # Donor-related components
│       ├── donation-history-table.tsx      # Donation records
│       ├── campaign-search.tsx             # Search & filter
│       └── favorite-ngo-list.tsx           # Followed NGOs
│
├── lib/
│   ├── api-client.ts                       # CENTRAL API CLIENT: All async/await functions
│   ├── utils.ts                            # shadcn utility (cn function)
│   ├── auth.ts                             # Auth helpers (token management)
│   └── validators.ts                       # Form validation schemas
│
├── hooks/
│   ├── use-mobile.tsx                      # Responsive design hook
│   ├── use-toast.ts                        # Toast notifications
│   ├── use-auth.ts                         # Auth context hook
│   ├── use-fetch-campaigns.ts              # Custom campaigns fetching hook
│   ├── use-fetch-ngo-stats.ts              # Custom NGO stats hook
│   └── use-donation.ts                     # Donation flow hook
│
├── types/
│   ├── campaign.ts                         # Campaign interfaces
│   ├── ngo.ts                              # NGO interfaces
│   ├── donation.ts                         # Donation & payment types
│   ├── user.ts                             # User & auth types
│   └── api.ts                              # API response types
│
├── context/
│   ├── auth-context.tsx                    # Authentication state
│   ├── donation-context.tsx                # Donation flow state
│   └── ngo-context.tsx                     # NGO admin state
│
├── public/
│   ├── logo.png                            # EthioTrust logo
│   └── images/
│       ├── hero-bg.jpg
│       └── ...
│
├── .env.local                              # Environment variables (NEXT_PUBLIC_API_URL)
├── next.config.mjs                         # Next.js config
├── tailwind.config.ts                      # Tailwind configuration
├── tsconfig.json                           # TypeScript config
├── package.json                            # Dependencies
└── README.md                               # Project documentation
```

---

## Page Details & Async/Await Patterns

### Public Pages (No Authentication Required)

#### 1. Landing Page (`/`)
- **File**: `app/page.tsx`
- **Async/Await**: Fetches trending campaigns on page load
- **API Call**: `GET /api/v1/campaigns/trending`
- **Features**: Hero section, stats, trending campaigns grid, CTAs

#### 2. Campaign Detail (`/campaigns/[id]`)
- **File**: `app/campaigns/[id]/page.tsx`
- **Async/Await**: Fetches campaign details and timeline
- **API Calls**: `GET /api/v1/campaigns/{id}`, `GET /api/v1/campaigns/{id}/timeline`
- **Features**: Campaign info, progress bar, donation form, transparency timeline

#### 3. Transparency Log (`/campaigns/transparency-log/[id]`)
- **File**: `app/campaigns/transparency-log/[id]/page.tsx`
- **Async/Await**: Fetches all campaign donors and milestones
- **API Call**: `GET /api/v1/campaigns/{id}/donations`
- **Features**: Public donor list, milestone timeline, impact reports

---

### Authentication Pages

#### 4. Login (`/auth/login`)
- **File**: `app/(auth)/login/page.tsx`
- **Async/Await**: Sends credentials to backend
- **API Call**: `POST /api/v1/auth/login`

#### 5. Register (`/auth/register`)
- **File**: `app/(auth)/register/page.tsx`
- **Async/Await**: Creates new user account
- **API Call**: `POST /api/v1/auth/register`

#### 6. Fayda Verification (`/auth/verify-fayda`)
- **File**: `app/(auth)/verify-fayda/page.tsx`
- **Async/Await**: Verifies user identity via Fayda ID
- **API Call**: `POST /api/v1/auth/fayda-verify`

---

### Donor Pages (Requires Authentication)

#### 7. Browse Campaigns (`/donor/campaigns`)
- **File**: `app/donor/campaigns/page.tsx`
- **Async/Await**: Fetches all live campaigns with search/filter
- **API Call**: `GET /api/v1/campaigns?status=Live`
- **Features**: Campaign grid, search, filter by category, sorting

#### 8. Donor Dashboard (`/donor/dashboard`)
- **File**: `app/donor/dashboard/page.tsx`
- **Async/Await**: Parallel fetching of user's donations and followed NGOs
- **API Calls**: `GET /api/v1/donor/my-donations`, `GET /api/v1/donor/followed-ngos`
- **Features**: Donation history, followed campaigns, favorites

#### 9. Donation History (`/donor/history`)
- **File**: `app/donor/history/page.tsx`
- **Async/Await**: Fetches all donations with pagination
- **API Call**: `GET /api/v1/donor/history?page=1`
- **Features**: Detailed donation records, receipts, impact reports

---

### Beneficiary Pages (Requires Fayda Verification - Level 3)

#### 10. Initiate Campaign (`/beneficiary/initiate-campaign`)
- **File**: `app/beneficiary/initiate-campaign/page.tsx`
- **Async/Await**: Fetches verified NGOs, submits campaign draft
- **API Calls**: `GET /api/v1/ngos/verified`, `POST /api/v1/campaigns/initiate`
- **Features**: Campaign form, NGO selection, goal setting

#### 11. My Campaigns (`/beneficiary/my-campaigns`)
- **File**: `app/beneficiary/my-campaigns/page.tsx`
- **Async/Await**: Fetches beneficiary's campaigns
- **API Call**: `GET /api/v1/beneficiary/my-campaigns`
- **Features**: Campaign list, status tracking, donation updates

#### 12. Upload Evidence (`/beneficiary/upload-evidence/[campaign-id]`)
- **File**: `app/beneficiary/upload-evidence/[campaign-id]/page.tsx`
- **Async/Await**: Uploads documents, triggers OCR
- **API Call**: `POST /api/v1/campaigns/{id}/evidence`
- **Features**: File upload, OCR status polling, OCR report viewer

---

### NGO Admin Pages (Requires NGO Staff Role)

#### 13. NGO Dashboard (`/ngo-admin/dashboard`)
- **File**: `app/ngo-admin/dashboard/page.tsx`
- **Async/Await**: Parallel fetching of stats and campaigns (Promise.all example)
- **API Calls**: `GET /api/v1/admin/ngo/{id}/stats`, `GET /api/v1/admin/ngo/{id}/campaigns`
- **Features**: Stats cards, campaign overview, PoD status alerts

#### 14. Vetting Queue (`/ngo-admin/vetting-queue`)
- **File**: `app/ngo-admin/vetting-queue/page.tsx`
- **Async/Await**: Fetches pre-screened campaigns awaiting review
- **API Call**: `GET /api/v1/admin/vetting-queue`
- **Features**: Campaign list with OCR results, approval/rejection buttons

#### 15. Staff Management (`/ngo-admin/staff-management`)
- **File**: `app/ngo-admin/staff-management/page.tsx`
- **Async/Await**: Fetches and manages NGO staff
- **API Calls**: `GET /api/v1/admin/staff`, `POST /api/v1/admin/staff`, `DELETE /api/v1/admin/staff/{id}`
- **Features**: Staff table, add/remove staff, role management

#### 16. Proof of Delivery (`/ngo-admin/proof-of-delivery`)
- **File**: `app/ngo-admin/proof-of-delivery/page.tsx`
- **Async/Await**: Fetches completed campaigns awaiting PoD
- **API Calls**: `GET /api/v1/admin/ngo/{id}/pending-pod`, `POST /api/v1/campaigns/{id}/pod-submit`
- **Features**: PoD form, file upload, receipt verification

#### 17. NGO Settings (`/ngo-admin/settings`)
- **File**: `app/ngo-admin/settings/page.tsx`
- **Async/Await**: Updates NGO bank details and configuration
- **API Call**: `PATCH /api/v1/admin/ngo/{id}/settings`
- **Features**: Bank account setup, NGO profile, webhook configuration

---

### Super Admin Pages (Requires Super Admin Role)

#### 18. Admin Dashboard (`/admin/dashboard`)
- **File**: `app/admin/dashboard/page.tsx`
- **Async/Await**: Platform-wide overview (multiple parallel API calls)
- **API Calls**: Multiple platform stats endpoints
- **Features**: Platform stats, recent activity, system health

#### 19. Audit Log (`/admin/audit-log`)
- **File**: `app/admin/audit-log/page.tsx`
- **Async/Await**: Fetches all system actions with filtering
- **API Call**: `GET /api/v1/admin/audit-log?filter=...`
- **Features**: Searchable audit log, action details, user tracking

#### 20. NGO Management (`/admin/ngo-management`)
- **File**: `app/admin/ngo-management/page.tsx`
- **Async/Await**: Fetches all NGOs, manages approvals
- **API Calls**: `GET /api/v1/admin/ngos`, `PATCH /api/v1/admin/ngos/{id}/status`
- **Features**: NGO list, approval workflow, suspension/re-enabling

---

## API Client (`lib/api-client.ts`)

All async/await functions organized by module:

### Authentication Module
```typescript
await registerUser(userData)          // POST /auth/register
await loginUser(credentials)          // POST /auth/login
await verifyFaydaID(idNumber, token) // POST /auth/fayda-verify
```

### Campaign Module
```typescript
await fetchTrendingCampaigns()        // GET /campaigns/trending
await fetchAllCampaigns(status)       // GET /campaigns?status=...
await fetchCampaignDetail(id)         // GET /campaigns/{id}
await initiateCampaign(data, token)   // POST /campaigns/initiate
await uploadCampaignEvidence(...)     // POST /campaigns/{id}/evidence
await getOCRReport(id, token)         // GET /campaigns/{id}/ocr-report
await updateCampaignStatus(...)       // PATCH /campaigns/{id}/status
```

### NGO Admin Module
```typescript
await fetchVerifiedNGOs()             // GET /ngos/verified
await fetchNGOVettingQueue(...)       // GET /admin/vetting-queue
await fetchNGOStats(id, token)        // GET /admin/ngo/{id}/stats
await fetchNGOCampaigns(id, token)    // GET /admin/ngo/{id}/campaigns
```

### Donation Module
```typescript
await initiateDonation(data)          // POST /donate/initialize
await verifyDonationCallback(data)    // POST /donate/verify
```

### Proof of Delivery Module
```typescript
await submitProofOfDelivery(...)      // POST /campaigns/{id}/pod-submit
await getPendingPODSubmissions(...)   // GET /admin/ngo/{id}/pending-pod
```

---

## Environment Variables

Create `.env.local` in the project root:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

---

## Usage Example: Async/Await in Components

```typescript
// app/donor/campaigns/page.tsx
'use client'

import { useState, useEffect } from 'react'
import { fetchAllCampaigns } from '@/lib/api-client'

export default function DonorCampaigns() {
  const [campaigns, setCampaigns] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadCampaigns = async () => {
      try {
        setLoading(true)
        // ASYNC/AWAIT: Awaiting the API call
        const data = await fetchAllCampaigns('Live')
        setCampaigns(data.campaigns)
      } catch (error) {
        console.error('Error:', error)
      } finally {
        setLoading(false)
      }
    }

    loadCampaigns()
  }, [])

  return (
    // Component JSX
  )
}
```

---

## Running the Project

1. **Set environment variable**:
   ```bash
   echo "NEXT_PUBLIC_API_URL=http://localhost:3001/api" > .env.local
   ```

2. **Install and run**:
   ```bash
   npm install
   npm run dev
   ```

3. **Access pages**:
   - Landing: http://localhost:3000
   - Browse Campaigns: http://localhost:3000/donor/campaigns
   - Create Campaign: http://localhost:3000/beneficiary/initiate-campaign
   - NGO Dashboard: http://localhost:3000/ngo-admin/dashboard

---

## Summary

- **20 Total Pages** organized by user role and functionality
- **Feature-Based Folder Structure** for easy scaling
- **Async/Await API Client** with 15+ functions for all operations
- **Proper Type Safety** with TypeScript interfaces
- **Error Handling** in all components with user feedback
