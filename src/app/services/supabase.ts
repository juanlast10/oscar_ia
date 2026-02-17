import { Injectable } from '@angular/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

@Injectable({
  providedIn: 'root',
})
export class SupabaseService {
  private supabase: SupabaseClient;

  constructor() {
    this.supabase = createClient('TU_URL_DE_SUPABASE', 'TU_ANON_KEY');
  }

  async getFormatos() {
    const { data, error } = await this.supabase
      .from('formatos')
      .select('*, categorias(nombre, icono)');
    if (error) throw error;
    return data;
  }
}
