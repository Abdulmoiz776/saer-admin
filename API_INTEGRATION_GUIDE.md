# API Integration Guide

## Overview
This project now connects to a local Django backend API at `http://127.0.0.1:8000/api/` for agency management.

## What Was Set Up

### 1. Environment Configuration
- **File**: `.env`
- **Purpose**: Points the frontend to your local API
- **Content**:
  ```
  VITE_API_BASE=http://127.0.0.1:8000/api
  ```
- **Note**: Restart the dev server after changing `.env` files.

### 2. Axios Instance with Auto-Auth
- **File**: `src/utils/Api.jsx`
- **Features**:
  - Reads `VITE_API_BASE` from environment (falls back to production URL)
  - Automatically attaches `Authorization: Bearer <token>` from `localStorage.accessToken` to every request
  - Handles 401 responses by clearing expired tokens (`accessToken` and `refreshToken`)
- **Usage**: Import and use the default export
  ```js
  import api from '../utils/Api';
  const data = await api.get('/agencies/');
  ```

### 3. Agency Service Layer
- **File**: `src/services/agencyService.js`
- **Functions**:
  - `getAgencies(params)` - Fetch list of agencies (basic info)
  - `getAgency(id)` - Fetch single agency detail
  - `getAgencyProfile(agencyId)` - **Fetch detailed agency profile** (relationship history, performance, communications)
  - `createAgency(data)` - Create new agency
  - `updateAgency(id, data)` - Full update (PUT)
  - `partialUpdateAgency(id, data)` - Partial update (PATCH)
  - `deleteAgency(id)` - Delete agency
- **Usage**:
  ```js
  import { getAgencies, getAgencyProfile } from '../../services/agencyService';
  
  // Get list of agencies
  const agencies = await getAgencies({ page: 1 });
  
  // Get detailed profile for one agency
  const profile = await getAgencyProfile(10);
  ```

### 4. AgencyProfile Page (Live Example - Uses 2 APIs)
- **File**: `src/pages/admin/AgencyProfile.jsx`
- **Two-API Approach**:
  1. **API 1** (`/api/agencies/`) - Loads list of all agencies on mount
  2. **API 2** (`/api/agency/profile?agency_id=X`) - Loads detailed profile when user clicks an agency
- **What It Does**:
  - **On mount**: Fetches agencies list (basic info: name, contact, phone, email, logo)
  - **On click**: Fetches detailed profile for selected agency
  - Merges both responses to show complete picture
  - Displays:
    - Basic info from list API
    - Relationship history (discussions, meetings, conflicts)
    - Working companies
    - Performance summary (bookings, payments, disputes)
    - Recent communications
    - Conflict records
  - Supports search/filter
  - Shows loading spinner while fetching
  - Handles errors gracefully
- **Routes**:
  - `/agency-profile` - Shows list of agencies
  - `/agency-profile/:id` - Auto-loads specific agency (optional)

## How to Use in Your Pages

### Basic Pattern: Fetch a List
```jsx
import React, { useEffect, useState } from 'react';
import { getAgencies } from '../../services/agencyService';

function MyPage() {
  const [agencies, setAgencies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const data = await getAgencies();
        if (!mounted) return;
        setAgencies(Array.isArray(data) ? data : data.results || []);
      } catch (err) {
        if (!mounted) return;
        setError(err.message);
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false };
  }, []);

  if (loading) return <Spinner />;
  if (error) return <Alert variant="danger">{error}</Alert>;

  return <div>{agencies.map(a => <div key={a.id}>{a.ageny_name}</div>)}</div>;
}
```

### Two-API Pattern (List + Detail)
```jsx
import { getAgencies, getAgencyProfile } from '../../services/agencyService';

function AgencyPage() {
  const [agencies, setAgencies] = useState([]);
  const [selectedAgency, setSelectedAgency] = useState(null);
  const [loading, setLoading] = useState(false);

  // Load list on mount
  useEffect(() => {
    (async () => {
      const data = await getAgencies();
      setAgencies(data);
    })();
  }, []);

  // Load detailed profile when user clicks
  const loadProfile = async (agencyId) => {
    setLoading(true);
    try {
      const basic = agencies.find(a => a.id === agencyId);
      const profile = await getAgencyProfile(agencyId);
      setSelectedAgency({ ...basic, ...profile }); // Merge both
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* List */}
      {agencies.map(a => (
        <div key={a.id} onClick={() => loadProfile(a.id)}>
          {a.ageny_name}
        </div>
      ))}
      
      {/* Detail */}
      {selectedAgency && (
        <div>
          <h3>{selectedAgency.ageny_name}</h3>
          <p>Total Bookings: {selectedAgency.performance_summary?.total_bookings}</p>
          {/* ... more detail fields */}
        </div>
      )}
    </div>
  );
}
```

### Create/Update (Forms)
```jsx
import { createAgency, updateAgency } from '../../services/agencyService';

const handleSubmit = async (formData) => {
  try {
    setSubmitting(true);
    const newAgency = await createAgency(formData);
    // refresh list or navigate
  } catch (err) {
    setError(err.message);
  } finally {
    setSubmitting(false);
  }
};
```

### Pagination (if API supports it)
```jsx
const data = await getAgencies({ page: 2, search: 'query' });
// If API returns { count, next, previous, results }:
setAgencies(data.results);
setNextPage(data.next);
```

## API Response Formats

### API 1: Agencies List (`/api/agencies/`)
```json
[
  {
    "id": 10,
    "branch_name": "new",
    "files": [],
    "contacts": [],
    "assign_to": null,
    "commission_id": null,
    "logo": "http://127.0.0.1:8000/media/media/agency_logos/ali.png",
    "name": "Ahsan Raza",
    "ageny_name": "Saer.pk",
    "phone_number": "03000709017",
    "address": "Ali pur chatthas",
    "email": "ahsaan.raza.butt@gmail.com",
    "agreement_status": true,
    "credit_limit": null,
    "credit_limit_days": null,
    "agency_type": null,
    "agency_code": null,
    "branch": 19,
    "user": [20, 29, 30, 32]
  }
]
```

### API 2: Agency Profile (`/api/agency/profile?agency_id=10`)
```json
{
  "id": 1,
  "agency": 10,
  "relationship_status": "active",
  "relation_history": [
    {
      "date": "2025-10-15",
      "note": "Talked about new Umrah rates",
      "type": "discussion"
    }
  ],
  "working_with_companies": [
    {
      "work_type": ["Umrah Packages", "Tickets"],
      "organization_id": 1,
      "organization_name": "Saer.pk"
    }
  ],
  "performance_summary": {
    "remarks": "Overall good performance, some delay in payments.",
    "disputes": 1,
    "late_payments": 6,
    "total_bookings": 85,
    "on_time_payments": 79
  },
  "recent_communication": [
    {
      "by": "Admin",
      "date": "2025-10-10",
      "message": "Confirmed next Umrah batch."
    }
  ],
  "conflict_history": [
    {
      "date": "2025-08-25",
      "reason": "Misunderstanding over refund",
      "resolved": true
    }
  ]
}
```

## Running the Project

1. **Start Backend** (Django):
   ```bash
   python manage.py runserver
   ```
   Should be accessible at `http://127.0.0.1:8000`

2. **Start Frontend** (Vite):
   ```powershell
   npm run dev
   ```
   Should open at `http://localhost:5173` (or similar)

3. **Test the Agency Profile Page**:
   - Navigate to `/agency-profile` in the app
   - You should see agencies loaded from your local API
   - Click an agency to view details
   - Check browser console if you see errors

## Troubleshooting

### CORS Issues
If browser blocks requests:
1. **Backend**: Enable CORS in Django settings (install `django-cors-headers`)
2. **Or use Vite proxy** (add to `vite.config.js`):
   ```js
   export default defineConfig({
     server: {
       proxy: {
         '/api': {
           target: 'http://127.0.0.1:8000',
           changeOrigin: true,
         },
       },
     },
   });
   ```
   Then change `.env` to: `VITE_API_BASE=/api`

### No Data / 401 Errors
- Ensure you're logged in and have a valid token in `localStorage.accessToken`
- Check backend logs for authentication errors
- Verify API endpoints match (check Swagger UI)
- To manually set token for testing (in browser console):
  ```js
  localStorage.setItem("accessToken", "your-token-here");
  ```

### Wrong Endpoint Paths
- If your Swagger shows different paths (e.g., `/api_agencies_list` instead of `/agencies/`), update `src/services/agencyService.js`:
  ```js
  export const getAgencies = (params) => {
    return api.get("/api_agencies_list/", { params }).then((res) => res.data);
  };
  ```

## Next Steps

1. **Wire other pages** the same way (packages, tickets, hotels, etc.)
2. **Add more services** (e.g., `src/services/packageService.js`, `hotelService.js`)
3. **Consider React Query** for caching and easier mutations (optional but recommended)
4. **Handle pagination** if backend uses paginated responses
5. **Add form validation** for create/update operations
6. **Implement search/filter** API params

## File Structure
```
src/
├── utils/
│   └── Api.jsx               # Axios instance with auto-auth
├── services/
│   └── agencyService.js      # Agency API functions
├── pages/admin/
│   └── AgencyProfile.jsx     # Live example (connected to API)
└── components/
    └── Sidebar.jsx           # Links to /agency-profile
.env                          # VITE_API_BASE=http://127.0.0.1:8000/api
```

## Questions?
If you need to connect other endpoints or add features (pagination, advanced filtering, React Query, etc.), let me know!
