export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  graphql_public: {
    Tables: {
      [_ in never]: never
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      graphql: {
        Args: {
          extensions?: Json
          operationName?: string
          query?: string
          variables?: Json
        }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  public: {
    Tables: {
      addresses: {
        Row: {
          address_line1: string
          address_line2: string | null
          city: string
          country: string
          created_at: string
          customer_id: string | null
          id: string
          is_default: boolean
          label: string | null
          phone: string | null
          postal_code: string | null
          recipient_name: string | null
          recipient_phone: string | null
          recipient_rut: string | null
          shipping_district_code: number | null
          shipping_region_code: string | null
          state: string
          updated_at: string
        }
        Insert: {
          address_line1: string
          address_line2?: string | null
          city: string
          country?: string
          created_at?: string
          customer_id?: string | null
          id?: string
          is_default?: boolean
          label?: string | null
          phone?: string | null
          postal_code?: string | null
          recipient_name?: string | null
          recipient_phone?: string | null
          recipient_rut?: string | null
          shipping_district_code?: number | null
          shipping_region_code?: string | null
          state: string
          updated_at?: string
        }
        Update: {
          address_line1?: string
          address_line2?: string | null
          city?: string
          country?: string
          created_at?: string
          customer_id?: string | null
          id?: string
          is_default?: boolean
          label?: string | null
          phone?: string | null
          postal_code?: string | null
          recipient_name?: string | null
          recipient_phone?: string | null
          recipient_rut?: string | null
          shipping_district_code?: number | null
          shipping_region_code?: string | null
          state?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "addresses_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      card_images: {
        Row: {
          alt_text: string | null
          card_id: string
          id: string
          image_url: string
          sort_order: number
        }
        Insert: {
          alt_text?: string | null
          card_id: string
          id?: string
          image_url: string
          sort_order?: number
        }
        Update: {
          alt_text?: string | null
          card_id?: string
          id?: string
          image_url?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "card_images_card_id_fkey"
            columns: ["card_id"]
            isOneToOne: false
            referencedRelation: "cards"
            referencedColumns: ["id"]
          },
        ]
      }
      cards: {
        Row: {
          attributes: Json | null
          description: string | null
          id: string
          image_url: string | null
          name: string
          number: string | null
          rarity: string | null
          set_id: string
        }
        Insert: {
          attributes?: Json | null
          description?: string | null
          id?: string
          image_url?: string | null
          name: string
          number?: string | null
          rarity?: string | null
          set_id: string
        }
        Update: {
          attributes?: Json | null
          description?: string | null
          id?: string
          image_url?: string | null
          name?: string
          number?: string | null
          rarity?: string | null
          set_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "cards_set_id_fkey"
            columns: ["set_id"]
            isOneToOne: false
            referencedRelation: "sets"
            referencedColumns: ["id"]
          },
        ]
      }
      contact_messages: {
        Row: {
          created_at: string
          email: string
          id: string
          is_read: boolean
          message: string
          name: string
          subject: string
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          is_read?: boolean
          message: string
          name: string
          subject: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          is_read?: boolean
          message?: string
          name?: string
          subject?: string
        }
        Relationships: []
      }
      customers: {
        Row: {
          created_at: string
          email: string
          full_name: string
          id: string
          phone: string | null
          rut: string | null
          user_id: string
        }
        Insert: {
          created_at?: string
          email: string
          full_name: string
          id?: string
          phone?: string | null
          rut?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          phone?: string | null
          rut?: string | null
          user_id?: string
        }
        Relationships: []
      }
      favorites: {
        Row: {
          created_at: string
          customer_id: string
          id: string
          product_id: string
        }
        Insert: {
          created_at?: string
          customer_id: string
          id?: string
          product_id: string
        }
        Update: {
          created_at?: string
          customer_id?: string
          id?: string
          product_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "favorites_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "favorites_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      games: {
        Row: {
          id: string
          image_url: string | null
          name: string
          slug: string
        }
        Insert: {
          id?: string
          image_url?: string | null
          name: string
          slug: string
        }
        Update: {
          id?: string
          image_url?: string | null
          name?: string
          slug?: string
        }
        Relationships: []
      }
      inventory_movements: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          movement_type: string
          new_stock: number
          order_id: string | null
          previous_stock: number
          product_id: string
          quantity_delta: number
          reason: string | null
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          movement_type: string
          new_stock: number
          order_id?: string | null
          previous_stock: number
          product_id: string
          quantity_delta: number
          reason?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          movement_type?: string
          new_stock?: number
          order_id?: string | null
          previous_stock?: number
          product_id?: string
          quantity_delta?: number
          reason?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "inventory_movements_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_movements_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      newsletter_subscribers: {
        Row: {
          created_at: string
          email: string
          id: string
          unsubscribe_token: string
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          unsubscribe_token?: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          unsubscribe_token?: string
        }
        Relationships: []
      }
      order_items: {
        Row: {
          created_at: string
          id: string
          order_id: string
          price: number
          product_id: string
          quantity: number
        }
        Insert: {
          created_at?: string
          id?: string
          order_id: string
          price: number
          product_id: string
          quantity: number
        }
        Update: {
          created_at?: string
          id?: string
          order_id?: string
          price?: number
          product_id?: string
          quantity?: number
        }
        Relationships: [
          {
            foreignKeyName: "order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          address_id: string
          confirmation_email_sent_at: string | null
          created_at: string
          customer_id: string
          id: string
          paid_at: string | null
          payment_expires_at: string | null
          shipping_address_line1: string | null
          shipping_address_line2: string | null
          shipping_amount: number
          shipping_city: string | null
          shipping_country: string | null
          shipping_district_code: number | null
          shipping_estimated_days: number | null
          shipping_postal_code: string | null
          shipping_provider: string | null
          shipping_recipient_name: string | null
          shipping_recipient_phone: string | null
          shipping_recipient_rut: string | null
          shipping_region_code: string | null
          shipping_service: string | null
          shipping_state: string | null
          shipping_tracking_number: string | null
          status: string
          total_amount: number
        }
        Insert: {
          address_id: string
          confirmation_email_sent_at?: string | null
          created_at?: string
          customer_id: string
          id?: string
          paid_at?: string | null
          payment_expires_at?: string | null
          shipping_address_line1?: string | null
          shipping_address_line2?: string | null
          shipping_amount?: number
          shipping_city?: string | null
          shipping_country?: string | null
          shipping_district_code?: number | null
          shipping_estimated_days?: number | null
          shipping_postal_code?: string | null
          shipping_provider?: string | null
          shipping_recipient_name?: string | null
          shipping_recipient_phone?: string | null
          shipping_recipient_rut?: string | null
          shipping_region_code?: string | null
          shipping_service?: string | null
          shipping_state?: string | null
          shipping_tracking_number?: string | null
          status?: string
          total_amount: number
        }
        Update: {
          address_id?: string
          confirmation_email_sent_at?: string | null
          created_at?: string
          customer_id?: string
          id?: string
          paid_at?: string | null
          payment_expires_at?: string | null
          shipping_address_line1?: string | null
          shipping_address_line2?: string | null
          shipping_amount?: number
          shipping_city?: string | null
          shipping_country?: string | null
          shipping_district_code?: number | null
          shipping_estimated_days?: number | null
          shipping_postal_code?: string | null
          shipping_provider?: string | null
          shipping_recipient_name?: string | null
          shipping_recipient_phone?: string | null
          shipping_recipient_rut?: string | null
          shipping_region_code?: string | null
          shipping_service?: string | null
          shipping_state?: string | null
          shipping_tracking_number?: string | null
          status?: string
          total_amount?: number
        }
        Relationships: [
          {
            foreignKeyName: "orders_address_id_fkey"
            columns: ["address_id"]
            isOneToOne: false
            referencedRelation: "addresses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      payments: {
        Row: {
          amount: number
          authorization_code: string | null
          buy_order: string
          card_last4: string | null
          created_at: string
          id: string
          installments_number: number | null
          order_id: string
          payment_type_code: string | null
          provider: string
          response_code: number | null
          session_id: string
          status: string
          token: string | null
          transaction_date: string | null
          updated_at: string
        }
        Insert: {
          amount: number
          authorization_code?: string | null
          buy_order: string
          card_last4?: string | null
          created_at?: string
          id?: string
          installments_number?: number | null
          order_id: string
          payment_type_code?: string | null
          provider?: string
          response_code?: number | null
          session_id: string
          status?: string
          token?: string | null
          transaction_date?: string | null
          updated_at?: string
        }
        Update: {
          amount?: number
          authorization_code?: string | null
          buy_order?: string
          card_last4?: string | null
          created_at?: string
          id?: string
          installments_number?: number | null
          order_id?: string
          payment_type_code?: string | null
          provider?: string
          response_code?: number | null
          session_id?: string
          status?: string
          token?: string | null
          transaction_date?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "payments_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          active: boolean
          card_id: string | null
          condition: string | null
          created_at: string
          height_cm: number | null
          id: string
          language: string | null
          length_cm: number | null
          price: number
          sealed_product_id: string | null
          sku: string
          stock: number
          type: string
          weight_grams: number | null
          width_cm: number | null
        }
        Insert: {
          active?: boolean
          card_id?: string | null
          condition?: string | null
          created_at?: string
          height_cm?: number | null
          id?: string
          language?: string | null
          length_cm?: number | null
          price: number
          sealed_product_id?: string | null
          sku: string
          stock?: number
          type: string
          weight_grams?: number | null
          width_cm?: number | null
        }
        Update: {
          active?: boolean
          card_id?: string | null
          condition?: string | null
          created_at?: string
          height_cm?: number | null
          id?: string
          language?: string | null
          length_cm?: number | null
          price?: number
          sealed_product_id?: string | null
          sku?: string
          stock?: number
          type?: string
          weight_grams?: number | null
          width_cm?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "products_card_id_fkey"
            columns: ["card_id"]
            isOneToOne: false
            referencedRelation: "cards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "products_sealed_product_id_fkey"
            columns: ["sealed_product_id"]
            isOneToOne: false
            referencedRelation: "sealed_products"
            referencedColumns: ["id"]
          },
        ]
      }
      sealed_product_images: {
        Row: {
          alt_text: string | null
          id: string
          image_url: string
          sealed_product_id: string
          sort_order: number
        }
        Insert: {
          alt_text?: string | null
          id?: string
          image_url: string
          sealed_product_id: string
          sort_order?: number
        }
        Update: {
          alt_text?: string | null
          id?: string
          image_url?: string
          sealed_product_id?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "sealed_product_images_sealed_product_id_fkey"
            columns: ["sealed_product_id"]
            isOneToOne: false
            referencedRelation: "sealed_products"
            referencedColumns: ["id"]
          },
        ]
      }
      sealed_products: {
        Row: {
          description: string | null
          id: string
          image_url: string | null
          name: string
          set_id: string
          type: string
        }
        Insert: {
          description?: string | null
          id?: string
          image_url?: string | null
          name: string
          set_id: string
          type: string
        }
        Update: {
          description?: string | null
          id?: string
          image_url?: string | null
          name?: string
          set_id?: string
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "sealed_products_set_id_fkey"
            columns: ["set_id"]
            isOneToOne: false
            referencedRelation: "sets"
            referencedColumns: ["id"]
          },
        ]
      }
      sets: {
        Row: {
          code: string | null
          game_id: string
          id: string
          image_url: string | null
          name: string
          release_date: string | null
        }
        Insert: {
          code?: string | null
          game_id: string
          id?: string
          image_url?: string | null
          name: string
          release_date?: string | null
        }
        Update: {
          code?: string | null
          game_id?: string
          id?: string
          image_url?: string | null
          name?: string
          release_date?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sets_game_id_fkey"
            columns: ["game_id"]
            isOneToOne: false
            referencedRelation: "games"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: string
          user_id: string
        }
        Insert: {
          id?: string
          role: string
          user_id: string
        }
        Update: {
          id?: string
          role?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      admin_adjust_product_stock: {
        Args: {
          p_product_id: string
          p_quantity_delta: number
          p_reason: string
        }
        Returns: {
          movement_id: string
          new_stock: number
          previous_stock: number
        }[]
      }
      admin_create_single_product: {
        Args: {
          p_active?: boolean
          p_condition?: string
          p_description: string
          p_gallery_images: Json
          p_height_cm: number
          p_image_url: string
          p_language: string
          p_length_cm: number
          p_name: string
          p_number: string
          p_price: number
          p_rarity: string
          p_set_id: string
          p_sku: string
          p_weight_grams: number
          p_width_cm: number
        }
        Returns: {
          card_id: string
          product_id: string
        }[]
      }
      admin_update_order_fulfillment: {
        Args: {
          p_order_id: string
          p_status: string
          p_tracking_number?: string
        }
        Returns: undefined
      }
      cancel_order_and_restore_stock: {
        Args: { p_order_id: string }
        Returns: undefined
      }
      confirm_paid_order: { Args: { p_order_id: string }; Returns: undefined }
      create_order_from_cart: {
        Args: { p_address_id: string; p_items: Json }
        Returns: string
      }
      create_order_from_cart_server: {
        Args: {
          p_address_id: string
          p_customer_id: string
          p_items: Json
          p_shipping_amount: number
          p_shipping_estimated_days: number
          p_shipping_provider: string
          p_shipping_service: string
        }
        Returns: string
      }
      is_admin: { Args: never; Returns: boolean }
      set_default_address: {
        Args: { p_address_id: string }
        Returns: undefined
      }
      unsubscribe_newsletter: {
        Args: { p_email?: string; p_token?: string }
        Returns: undefined
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  graphql_public: {
    Enums: {},
  },
  public: {
    Enums: {},
  },
} as const
