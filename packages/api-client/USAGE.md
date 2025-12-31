# @gxs-capital/api-client Usage Guide

This package provides a shared API client for making HTTP requests to backend services in the GXS Capital platform admin applications.

## Installation

The package is already configured as a workspace dependency. In your app's `package.json`:

```json
{
  "dependencies": {
    "@gxs-capital/api-client": "*"
  }
}
```

## Setup

### 1. Environment Variables

Create a `.env.local` file in your app root (or configure via Kubernetes ConfigMap):

```env
API_BASE_URL=https://api.example.com
X_API_KEY=your-api-key-here
```

### 2. Runtime Environment Variables (Kubernetes)

The API client supports runtime environment variables injected by Kubernetes ConfigMap. These are automatically available via `window.__RUNTIME_ENV__`:

```typescript
// Runtime env vars are injected in your app's layout.tsx
window.__RUNTIME_ENV__ = {
  API_BASE_URL: "https://api.example.com",
  X_API_KEY: "your-api-key",
};
```

### 3. Build the Package

Before using in your app, build the API client package:

```bash
# From root directory
npm run build --filter=@gxs-capital/api-client

# Or build all packages
npm run build
```

## Using the API Client

### Basic Usage

```typescript
import { apiClient } from "@gxs-capital/api-client";

// GET request
const response = await apiClient.get("/api/endpoint");
const data = response.data;

// POST request
const response = await apiClient.post("/api/endpoint", {
  key: "value",
});
const data = response.data;

// PUT request
const response = await apiClient.put("/api/endpoint/123", {
  key: "updated-value",
});

// DELETE request
await apiClient.delete("/api/endpoint/123");
```

### With Error Handling

```typescript
import { apiClient } from "@gxs-capital/api-client";

try {
  const response = await apiClient.get("/api/endpoint");
  const data = response.data;
  // Handle success
} catch (error) {
  if (error.response) {
    // Server responded with error status
    console.error("Error status:", error.response.status);
    console.error("Error data:", error.response.data);
  } else if (error.request) {
    // Request made but no response received
    console.error("No response received");
  } else {
    // Error setting up request
    console.error("Error:", error.message);
  }
}
```

## Creating API Modules

### Module Structure

Create API modules in `packages/api-client/src/api/` following this structure:

```
packages/api-client/src/api/
├── admin/
│   ├── leads.ts
│   ├── documents.ts
│   └── index.ts
├── upload/
│   ├── sessions.ts
│   └── index.ts
└── shared/
    └── types.ts
```

### Example API Module

**`packages/api-client/src/api/admin/leads.ts`:**

```typescript
import apiClient from "../../client";

export interface Lead {
  id: string;
  companyName: string;
  customerName: string;
  status: "pending" | "completed" | "expired";
  createdAt: string;
}

export interface SearchLeadsParams {
  keyword?: string;
  status?: string;
  page?: number;
  limit?: number;
}

export interface SearchLeadsResponse {
  results: Lead[];
  total: number;
  page: number;
  limit: number;
}

export const getLeads = async (
  params?: SearchLeadsParams,
): Promise<SearchLeadsResponse> => {
  const queryParams = new URLSearchParams();

  if (params?.keyword) {
    queryParams.append("keyword", params.keyword);
  }
  if (params?.status) {
    queryParams.append("status", params.status);
  }
  if (params?.page) {
    queryParams.append("page", params.page.toString());
  }
  if (params?.limit) {
    queryParams.append("limit", params.limit.toString());
  }

  const response = await apiClient.get<SearchLeadsResponse>(
    `/admin/leads?${queryParams.toString()}`,
  );
  return response.data;
};

export const getLeadById = async (id: string): Promise<Lead> => {
  const response = await apiClient.get<Lead>(`/admin/leads/${id}`);
  return response.data;
};

export const createLead = async (
  leadData: Omit<Lead, "id" | "createdAt">,
): Promise<Lead> => {
  const response = await apiClient.post<Lead>("/admin/leads", leadData);
  return response.data;
};
```

**`packages/api-client/src/api/admin/index.ts`:**

```typescript
export * from "./leads";
export * from "./documents";
// ... other exports
```

**Update `packages/api-client/src/index.ts`:**

```typescript
export { default as apiClient } from "./client";
export * as AdminAPI from "./api/admin";
export * as UploadAPI from "./api/upload";
```

## Using API Modules in Your App

### Import and Use

```typescript
import { AdminAPI } from "@gxs-capital/api-client";

// In your component or API route
async function fetchLeads() {
  try {
    const response = await AdminAPI.getLeads({
      status: "pending",
      page: 1,
      limit: 10,
    });
    console.log("Leads:", response.results);
  } catch (error) {
    console.error("Failed to fetch leads:", error);
  }
}
```

### With React Hooks

```typescript
'use client';

import { useEffect, useState } from 'react';
import { AdminAPI, type Lead } from '@gxs-capital/api-client';

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeads = async () => {
      try {
        const response = await AdminAPI.getLeads();
        setLeads(response.results);
      } catch (error) {
        console.error('Failed to fetch leads:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchLeads();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      {leads.map(lead => (
        <div key={lead.id}>{lead.companyName}</div>
      ))}
    </div>
  );
}
```

## API Client Features

### Automatic Configuration

The API client automatically:

- Reads `API_BASE_URL` from environment variables
- Adds `X-API-Key` header if `X_API_KEY` is set
- Supports runtime environment variables from Kubernetes
- Handles request/response interceptors

### Request Interceptors

The client includes request interceptors that:

- Add base URL automatically
- Add authentication headers
- Log requests in development mode

### Response Interceptors

The client includes response interceptors that:

- Handle common error responses
- Log responses in development mode
- Transform response data if needed

## File Upload

### Uploading Files

```typescript
import { apiClient } from "@gxs-capital/api-client";

const uploadFile = async (file: File) => {
  const formData = new FormData();
  formData.append("file", file);

  const response = await apiClient.post("/api/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};
```

### Upload with Progress

```typescript
const uploadFileWithProgress = async (
  file: File,
  onProgress: (progress: number) => void,
) => {
  const formData = new FormData();
  formData.append("file", file);

  const response = await apiClient.post("/api/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
    onUploadProgress: (progressEvent) => {
      const percentCompleted = Math.round(
        (progressEvent.loaded * 100) / (progressEvent.total || 1),
      );
      onProgress(percentCompleted);
    },
  });

  return response.data;
};
```

## TypeScript Support

### Type Definitions

Always define TypeScript interfaces for your API requests and responses:

```typescript
// types.ts
export interface CreateUserRequest {
  name: string;
  email: string;
  role: "admin" | "user";
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "user";
  createdAt: string;
}

// api.ts
import apiClient from "../client";
import type { CreateUserRequest, User } from "./types";

export const createUser = async (data: CreateUserRequest): Promise<User> => {
  const response = await apiClient.post<User>("/users", data);
  return response.data;
};
```

## Error Handling

### Custom Error Types

```typescript
import { AxiosError } from "axios";

export class APIError extends Error {
  constructor(
    message: string,
    public statusCode?: number,
    public responseData?: unknown,
  ) {
    super(message);
    this.name = "APIError";
  }
}

export const handleAPIError = (error: unknown): never => {
  if (error instanceof AxiosError) {
    throw new APIError(
      error.message,
      error.response?.status,
      error.response?.data,
    );
  }
  throw error;
};
```

### Usage with Error Handling

```typescript
import { AdminAPI } from "@gxs-capital/api-client";
import { handleAPIError } from "./utils/errors";

try {
  const leads = await AdminAPI.getLeads();
} catch (error) {
  handleAPIError(error);
}
```

## Development Workflow

### 1. Create API Module

Create your API functions in `packages/api-client/src/api/your-module/`

### 2. Export from Module Index

Add exports to `packages/api-client/src/api/your-module/index.ts`

### 3. Export from Main Index

Add to `packages/api-client/src/index.ts`:

```typescript
export * as YourAPI from "./api/your-module";
```

### 4. Build Package

```bash
npm run build --filter=@gxs-capital/api-client
```

### 5. Use in App

```typescript
import { YourAPI } from "@gxs-capital/api-client";
```

### 6. Watch Mode (Development)

For active development, use watch mode:

```bash
npm run dev --filter=@gxs-capital/api-client
```

This will rebuild the package automatically when you make changes.

## Best Practices

1. **Type Safety**: Always define TypeScript interfaces for requests and responses
2. **Error Handling**: Implement proper error handling for all API calls
3. **Modular Organization**: Group related API calls into modules (admin, upload, etc.)
4. **Consistent Naming**: Use consistent naming conventions (get, create, update, delete)
5. **Documentation**: Add JSDoc comments for complex API functions
6. **Environment Variables**: Use environment variables for API endpoints
7. **Request Validation**: Validate request data before sending
8. **Response Transformation**: Transform API responses to match your app's data models

## Common API Patterns

### Pagination

```typescript
export interface PaginatedResponse<T> {
  results: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

export const getPaginatedData = async <T>(
  endpoint: string,
  page: number = 1,
  limit: number = 10,
): Promise<PaginatedResponse<T>> => {
  const response = await apiClient.get<PaginatedResponse<T>>(
    `${endpoint}?page=${page}&limit=${limit}`,
  );
  return response.data;
};
```

### Search/Filter

```typescript
export interface SearchParams {
  keyword?: string;
  status?: string;
  dateFrom?: string;
  dateTo?: string;
}

export const searchData = async <T>(
  endpoint: string,
  params: SearchParams,
): Promise<T[]> => {
  const queryParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      queryParams.append(key, value.toString());
    }
  });

  const response = await apiClient.get<T[]>(
    `${endpoint}?${queryParams.toString()}`,
  );
  return response.data;
};
```

## Troubleshooting

### API calls failing

- Check that `API_BASE_URL` is set correctly
- Verify the API endpoint URL is correct
- Check network tab in browser DevTools
- Ensure CORS is configured on the backend

### Type errors

- Make sure TypeScript types are properly exported
- Run `npm run type-check` to verify types
- Check that your app's TypeScript config includes the package

### Environment variables not working

- Ensure variables start with `` for client-side access
- Restart dev server after changing `.env.local`
- Check that Kubernetes ConfigMap is properly configured for runtime vars

## Contributing

When adding new API modules:

1. Follow the existing module structure
2. Define TypeScript types for all requests/responses
3. Export from module index and main index
4. Add error handling
5. Update this documentation
6. Test API calls in a consuming app before committing

---

**Last Updated:** $(date)
**Package Version:** 0.0.0
