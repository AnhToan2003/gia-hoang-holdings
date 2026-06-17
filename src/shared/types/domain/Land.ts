export type LandStatus = "available" | "leased" | "reserved";
export type LandPurpose = "restaurant" | "cafe" | "shop" | "sports" | "office" | "other";

export interface LandLocation {
  address: string;
  city: string;
  district: string;
  lat: number;
  lng: number;
  googleMapsUrl?: string;
}

export interface LandPricing {
  monthlyRent: number;
  currency: "VND" | "USD";
  negotiable: boolean;
  depositMonths?: number;
}

export interface Land {
  id: string;
  title: string;
  description: string;
  location: LandLocation;
  images: string[];
  pricing: LandPricing;
  status: LandStatus;
  purpose: LandPurpose[];
  area: number;
  createdAt: string;
  updatedAt?: string;
}
