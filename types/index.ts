export interface Listing {
  id: string;
  title: string;
  description: string | null;
  brand: string;
  price: number;
  condition: string;
  image_url: string | null;
  contact_info: string;
  created_at: string;
  updated_at: string;
}

export interface ListingFormData {
  title: string;
  description: string;
  brand: string;
  price: string;
  condition: string;
  image_url: string;
  contact_info: string;
}
