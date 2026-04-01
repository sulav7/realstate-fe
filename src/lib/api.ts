import { ListingsResponse, Property } from './types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

export async function fetchListings(searchParams: Record<string, string | undefined>, isAdmin: boolean = false): Promise<ListingsResponse> {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(searchParams)) {
    if (value) query.append(key, value);
  }
  
  const headers: HeadersInit = {};
  if (isAdmin) headers['x-is-admin'] = 'true';

  const res = await fetch(`${API_BASE_URL}/listings?${query.toString()}`, {
    headers,
    cache: 'no-store'
  });

  if (!res.ok) throw new Error('Failed to fetch listings');
  return res.json();
}

export async function fetchListingById(id: string, isAdmin: boolean = false): Promise<Property | null> {
  const headers: HeadersInit = {};
  if (isAdmin) headers['x-is-admin'] = 'true';

  const res = await fetch(`${API_BASE_URL}/listings/${id}`, {
    headers,
    cache: 'no-store'
  });

  if (res.status === 404) return null;
  if (!res.ok) throw new Error('Failed to fetch listing');
  return res.json();
}
