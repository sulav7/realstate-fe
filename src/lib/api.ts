import { PaginatedResponse, Property, ListingFilters } from "@/types";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";

export async function fetchListings(
  filters: ListingFilters = {},
  cursor?: string
): Promise<PaginatedResponse> {
  const params = new URLSearchParams();

  Object.entries(filters).forEach(([key, value]) => {
    if (value) params.append(key, value);
  });

  if (cursor) params.append("cursor", cursor);
  params.append("limit", "12");

  const res = await fetch(`${API_BASE}/listings?${params.toString()}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch listings: ${res.statusText}`);
  }

  return res.json();
}

export async function fetchListing(id: string): Promise<Property> {
  const res = await fetch(`${API_BASE}/listings/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch listing: ${res.statusText}`);
  }

  return res.json();
}
