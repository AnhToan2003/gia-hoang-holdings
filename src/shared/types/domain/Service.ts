export type ServiceCategory = "cafe" | "restaurant" | "shop" | "sports";
export type ServiceStatus = "active" | "inactive" | "coming_soon";

export interface ServiceLocation {
  address: string;
  city: string;
  district: string;
  lat: number;
  lng: number;
  googleMapsUrl?: string;
}

export interface ServicePricing {
  startingFrom: number;
  currency: "VND" | "USD";
  unit: "month" | "year" | "project";
}

export interface Service {
  id: string;
  title: string;
  description: string;
  category: ServiceCategory;
  location: ServiceLocation;
  images: string[];
  pricing: ServicePricing;
  status: ServiceStatus;
  features: string[];
  createdAt: string;
  updatedAt?: string;
}
