export type ConstructionType = "new_build" | "renovation" | "fit_out" | "interior";
export type ConstructionStatus = "planning" | "in_progress" | "completed" | "on_hold";

export interface ConstructionLocation {
  address: string;
  city: string;
  district: string;
  lat: number;
  lng: number;
  googleMapsUrl?: string;
}

export interface ConstructionPricing {
  estimatedCost?: number;
  currency: "VND" | "USD";
  pricePerSqm?: number;
  negotiable: boolean;
}

export interface Construction {
  id: string;
  title: string;
  description: string;
  type: ConstructionType;
  location: ConstructionLocation;
  images: string[];
  pricing: ConstructionPricing;
  status: ConstructionStatus;
  area?: number;
  duration?: string;
  createdAt: string;
  updatedAt?: string;
}
