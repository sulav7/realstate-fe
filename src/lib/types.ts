export interface Agent {
  id: string;
  name: string;
  email: string;
  phone: string | null;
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
  internalNotes?: string;
  status: string;
  agentId: string;
  agent: Agent;
  createdAt: string;
  updatedAt: string;
}

export interface ListingsResponse {
  data: Property[];
  nextCursor: string | null;
}
