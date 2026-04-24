import { getSupabaseClient } from './supabase';
import { Listing, ListingFormData } from '@/types';

const TABLE = 'listings';

function getClient() {
  const client = getSupabaseClient();
  if (!client) {
    throw new Error('Supabase is not configured. Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.');
  }
  return client;
}

export async function getListings(search?: string): Promise<Listing[]> {
  const supabase = getClient();

  let query = supabase
    .from(TABLE)
    .select('*')
    .order('created_at', { ascending: false });

  if (search && search.trim()) {
    const term = `%${search.trim()}%`;
    query = query.or(`title.ilike.${term},brand.ilike.${term},description.ilike.${term}`);
  }

  const { data, error } = await query;

  if (error) throw error;
  return (data as Listing[]) || [];
}

export async function getListing(id: string): Promise<Listing | null> {
  const supabase = getClient();

  const { data, error } = await supabase
    .from(TABLE)
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    if (error.code === 'PGRST116') return null;
    throw error;
  }

  return data as Listing;
}

export async function createListing(formData: ListingFormData): Promise<Listing> {
  const supabase = getClient();

  const payload = {
    title: formData.title.trim(),
    description: formData.description.trim() || null,
    brand: formData.brand.trim(),
    price: parseFloat(formData.price),
    condition: formData.condition,
    image_url: formData.image_url.trim() || null,
    contact_info: formData.contact_info.trim(),
  };

  const { data, error } = await supabase
    .from(TABLE)
    .insert([payload])
    .select()
    .single();

  if (error) throw error;
  return data as Listing;
}

export async function updateListing(id: string, formData: ListingFormData): Promise<Listing> {
  const supabase = getClient();

  const payload = {
    title: formData.title.trim(),
    description: formData.description.trim() || null,
    brand: formData.brand.trim(),
    price: parseFloat(formData.price),
    condition: formData.condition,
    image_url: formData.image_url.trim() || null,
    contact_info: formData.contact_info.trim(),
    updated_at: new Date().toISOString(),
  };

  const { data, error } = await supabase
    .from(TABLE)
    .update(payload)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data as Listing;
}

export async function deleteListing(id: string): Promise<void> {
  const supabase = getClient();

  const { error } = await supabase
    .from(TABLE)
    .delete()
    .eq('id', id);

  if (error) throw error;
}
