import { supabase } from './supabase';

export interface PropertyData {
  title: string;
  description: string;
  price: number;
  location: string;
  bedrooms: number;
  bathrooms: number;
  status: 'available' | 'sold';
  viewing_fee?: number;
  landlord_id: string;
}

export interface PropertyFilter {
  location?: string;
  minPrice?: number;
  maxPrice?: number;
  status?: string;
  limit?: number;
  offset?: number;
}

export const propertyService = {
  // Create new property listing
  async createProperty(property: PropertyData) {
    try {
      const { data, error } = await supabase
        .from('properties')
        .insert([
          {
            ...property,
            created_at: new Date(),
            updated_at: new Date(),
          },
        ])
        .select();

      if (error) throw error;
      return { data: data?.[0], error: null };
    } catch (error) {
      return { data: null, error };
    }
  },

  // Get all available properties with optional filters
  async getProperties(filters?: PropertyFilter) {
    try {
      let query = supabase
        .from('properties')
        .select('*, users(full_name, phone)')
        .eq('status', 'available')
        .order('created_at', { ascending: false });

      if (filters?.location) {
        query = query.ilike('location', `%${filters.location}%`);
      }

      if (filters?.minPrice) {
        query = query.gte('price', filters.minPrice);
      }

      if (filters?.maxPrice) {
        query = query.lte('price', filters.maxPrice);
      }

      if (filters?.limit) {
        query = query.limit(filters.limit);
      }

      if (filters?.offset) {
        query = query.range(filters.offset, filters.offset + 9);
      }

      const { data, error } = await query;
      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      return { data: null, error };
    }
  },

  // Get single property by ID
  async getProperty(propertyId: string) {
    try {
      const { data, error } = await supabase
        .from('properties')
        .select('*, users(full_name, phone, id)')
        .eq('id', propertyId)
        .single();

      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      return { data: null, error };
    }
  },

  // Get landlord's properties
  async getLandlordProperties(landlordId: string) {
    try {
      const { data, error } = await supabase
        .from('properties')
        .select('*')
        .eq('landlord_id', landlordId)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      return { data: null, error };
    }
  },

  // Update property
  async updateProperty(propertyId: string, updates: Partial<PropertyData>) {
    try {
      const { data, error } = await supabase
        .from('properties')
        .update({
          ...updates,
          updated_at: new Date(),
        })
        .eq('id', propertyId)
        .select();

      if (error) throw error;
      return { data: data?.[0], error: null };
    } catch (error) {
      return { data: null, error };
    }
  },

  // Delete property
  async deleteProperty(propertyId: string) {
    try {
      const { error } = await supabase
        .from('properties')
        .delete()
        .eq('id', propertyId);

      if (error) throw error;
      return { error: null };
    } catch (error) {
      return { error };
    }
  },

  // Get locations for filtering
  async getLocations() {
    try {
      const { data, error } = await supabase
        .from('properties')
        .select('location')
        .eq('status', 'available');

      if (error) throw error;
      const locations = Array.from(new Set(data?.map(p => p.location) || []));
      return { data: locations, error: null };
    } catch (error) {
      return { data: null, error };
    }
  },
};
