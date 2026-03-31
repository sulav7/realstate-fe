export interface Agent {
  id: string;
  name: string;
  email: string;
  phone: string;
  photoUrl: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  beds: number;
  baths: number;
  propertyType: string;
  suburb: string;
  status: "Active" | "Pending";
  imageUrl: string | null;
  sqft: number | null;
  yearBuilt: number | null;
  address: string | null;
  agentId: string;
  agent: Agent;
  internalNotes?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface PaginatedResponse {
  data: Property[];
  nextCursor: string | null;
  hasMore: boolean;
  total: number;
}

export interface ListingFilters {
  price_min?: string;
  price_max?: string;
  beds?: string;
  baths?: string;
  propertyType?: string;
  keyword?: string;
  suburb?: string;
}
