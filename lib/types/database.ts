export interface Database {
  public: {
    Tables: {
      companies: {
        Row: {
          id: string
          name: string
          address: string | null
          phone: string | null
          email: string | null
          logo_url: string | null
          subscription_plan: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          address?: string | null
          phone?: string | null
          email?: string | null
          logo_url?: string | null
          subscription_plan?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          address?: string | null
          phone?: string | null
          email?: string | null
          logo_url?: string | null
          subscription_plan?: string
          created_at?: string
          updated_at?: string
        }
      }
      profiles: {
        Row: {
          id: string
          company_id: string | null
          first_name: string | null
          last_name: string | null
          email: string
          phone: string | null
          role: string
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          company_id?: string | null
          first_name?: string | null
          last_name?: string | null
          email: string
          phone?: string | null
          role?: string
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          company_id?: string | null
          first_name?: string | null
          last_name?: string | null
          email?: string
          phone?: string | null
          role?: string
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      projects: {
        Row: {
          id: string
          company_id: string
          name: string
          description: string | null
          location: string | null
          start_date: string | null
          end_date: string | null
          budget: number | null
          status: string
          project_manager_id: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          company_id: string
          name: string
          description?: string | null
          location?: string | null
          start_date?: string | null
          end_date?: string | null
          budget?: number | null
          status?: string
          project_manager_id?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          company_id?: string
          name?: string
          description?: string | null
          location?: string | null
          start_date?: string | null
          end_date?: string | null
          budget?: number | null
          status?: string
          project_manager_id?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      inventory_items: {
        Row: {
          id: string
          company_id: string
          name: string
          description: string | null
          category: string | null
          unit_of_measure: string | null
          current_stock: number
          min_stock_level: number
          max_stock_level: number | null
          current_unit_cost: number
          moving_avg_unit_cost: number
          total_cost: number
          location: string | null
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          company_id: string
          name: string
          description?: string | null
          category?: string | null
          unit_of_measure?: string | null
          current_stock?: number
          min_stock_level?: number
          max_stock_level?: number | null
          current_unit_cost?: number
          moving_avg_unit_cost?: number
          total_cost?: number
          location?: string | null
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          company_id?: string
          name?: string
          description?: string | null
          category?: string | null
          unit_of_measure?: string | null
          current_stock?: number
          min_stock_level?: number
          max_stock_level?: number | null
          current_unit_cost?: number
          moving_avg_unit_cost?: number
          total_cost?: number
          location?: string | null
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
      }
    }
  }
}
