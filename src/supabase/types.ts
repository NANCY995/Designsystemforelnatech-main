// ============================================
// ELNA TECH - SUPABASE TYPE DEFINITIONS
// Generated from schema.sql
// ============================================

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          user_type: 'buyer' | 'seller' | 'both'
          business_name: string
          phone: string
          zone: string
          sector: string | null
          verified: boolean
          kyc_status: 'pending' | 'verified' | 'rejected'
          kyc_document_url: string | null
          avatar_url: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          user_type: 'buyer' | 'seller' | 'both'
          business_name: string
          phone: string
          zone: string
          sector?: string | null
          verified?: boolean
          kyc_status?: 'pending' | 'verified' | 'rejected'
          kyc_document_url?: string | null
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_type?: 'buyer' | 'seller' | 'both'
          business_name?: string
          phone?: string
          zone?: string
          sector?: string | null
          verified?: boolean
          kyc_status?: 'pending' | 'verified' | 'rejected'
          kyc_document_url?: string | null
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      user_settings: {
        Row: {
          user_id: string
          notifications_enabled: boolean
          price_alerts_enabled: boolean
          language: string
          currency: string
          created_at: string
        }
        Insert: {
          user_id: string
          notifications_enabled?: boolean
          price_alerts_enabled?: boolean
          language?: string
          currency?: string
          created_at?: string
        }
        Update: {
          user_id?: string
          notifications_enabled?: boolean
          price_alerts_enabled?: boolean
          language?: string
          currency?: string
          created_at?: string
        }
      }
      credit_scores: {
        Row: {
          id: string
          user_id: string
          score: number
          grade: 'A+' | 'A' | 'B+' | 'B' | 'C' | 'D'
          credit_limit: number
          available_credit: number
          payment_factor: number
          volume_factor: number
          tenure_factor: number
          dispute_factor: number
          diversity_factor: number
          calculated_at: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          score: number
          grade: 'A+' | 'A' | 'B+' | 'B' | 'C' | 'D'
          credit_limit?: number
          available_credit?: number
          payment_factor?: number
          volume_factor?: number
          tenure_factor?: number
          dispute_factor?: number
          diversity_factor?: number
          calculated_at?: string
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          score?: number
          grade?: 'A+' | 'A' | 'B+' | 'B' | 'C' | 'D'
          credit_limit?: number
          available_credit?: number
          payment_factor?: number
          volume_factor?: number
          tenure_factor?: number
          dispute_factor?: number
          diversity_factor?: number
          calculated_at?: string
          created_at?: string
        }
      }
      credit_history: {
        Row: {
          id: string
          user_id: string
          previous_score: number | null
          new_score: number
          change_amount: number
          reason: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          previous_score?: number | null
          new_score: number
          change_amount: number
          reason: string
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          previous_score?: number | null
          new_score?: number
          change_amount?: number
          reason?: string
          created_at?: string
        }
      }
      cash_advances: {
        Row: {
          id: string
          user_id: string
          amount: number
          fee_percentage: number
          fee_amount: number
          total_repayment: number
          repayment_days: number
          due_date: string
          status: 'active' | 'paid' | 'overdue' | 'defaulted'
          paid_at: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          amount: number
          fee_percentage: number
          fee_amount: number
          total_repayment: number
          repayment_days: number
          due_date: string
          status?: 'active' | 'paid' | 'overdue' | 'defaulted'
          paid_at?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          amount?: number
          fee_percentage?: number
          fee_amount?: number
          total_repayment?: number
          repayment_days?: number
          due_date?: string
          status?: 'active' | 'paid' | 'overdue' | 'defaulted'
          paid_at?: string | null
          created_at?: string
        }
      }
      products: {
        Row: {
          id: string
          seller_id: string
          name: string
          category: string
          description: string | null
          features: string[] | null
          price: number
          old_price: number | null
          stock: number
          min_order: number
          max_order: number | null
          unit: string
          delivery_time: string
          delivery_fee: number
          free_delivery_from: number | null
          status: 'active' | 'inactive' | 'out_of_stock'
          views: number
          favorites: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          seller_id: string
          name: string
          category: string
          description?: string | null
          features?: string[] | null
          price: number
          old_price?: number | null
          stock?: number
          min_order?: number
          max_order?: number | null
          unit?: string
          delivery_time?: string
          delivery_fee?: number
          free_delivery_from?: number | null
          status?: 'active' | 'inactive' | 'out_of_stock'
          views?: number
          favorites?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          seller_id?: string
          name?: string
          category?: string
          description?: string | null
          features?: string[] | null
          price?: number
          old_price?: number | null
          stock?: number
          min_order?: number
          max_order?: number | null
          unit?: string
          delivery_time?: string
          delivery_fee?: number
          free_delivery_from?: number | null
          status?: 'active' | 'inactive' | 'out_of_stock'
          views?: number
          favorites?: number
          created_at?: string
          updated_at?: string
        }
      }
      orders: {
        Row: {
          id: string
          order_number: string
          buyer_id: string
          seller_id: string
          status: 'pending' | 'paid' | 'preparing' | 'in_delivery' | 'delivered' | 'cancelled' | 'disputed'
          subtotal: number
          delivery_fee: number
          escrow_fee: number
          total: number
          delivery_address: string
          delivery_zone: string
          delivery_code: string
          delivery_validated_at: string | null
          escrow_status: 'held' | 'released' | 'refunded'
          escrow_released_at: string | null
          payment_method: 'flooz' | 'tmoney' | 'wallet'
          notes: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          order_number: string
          buyer_id: string
          seller_id: string
          status?: 'pending' | 'paid' | 'preparing' | 'in_delivery' | 'delivered' | 'cancelled' | 'disputed'
          subtotal: number
          delivery_fee?: number
          escrow_fee: number
          total: number
          delivery_address: string
          delivery_zone: string
          delivery_code: string
          delivery_validated_at?: string | null
          escrow_status?: 'held' | 'released' | 'refunded'
          escrow_released_at?: string | null
          payment_method: 'flooz' | 'tmoney' | 'wallet'
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          order_number?: string
          buyer_id?: string
          seller_id?: string
          status?: 'pending' | 'paid' | 'preparing' | 'in_delivery' | 'delivered' | 'cancelled' | 'disputed'
          subtotal?: number
          delivery_fee?: number
          escrow_fee?: number
          total?: number
          delivery_address?: string
          delivery_zone?: string
          delivery_code?: string
          delivery_validated_at?: string | null
          escrow_status?: 'held' | 'released' | 'refunded'
          escrow_released_at?: string | null
          payment_method?: 'flooz' | 'tmoney' | 'wallet'
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      wallets: {
        Row: {
          id: string
          user_id: string
          balance: number
          pending_in: number
          pending_out: number
          total_in: number
          total_out: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          balance?: number
          pending_in?: number
          pending_out?: number
          total_in?: number
          total_out?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          balance?: number
          pending_in?: number
          pending_out?: number
          total_in?: number
          total_out?: number
          created_at?: string
          updated_at?: string
        }
      }
      wallet_transactions: {
        Row: {
          id: string
          wallet_id: string
          type: 'in' | 'out'
          category: 'recharge' | 'withdrawal' | 'payment' | 'refund' | 'escrow_release' | 'cash_advance' | 'fee' | 'transfer'
          amount: number
          balance_after: number
          reference_type: string | null
          reference_id: string | null
          description: string
          status: 'pending' | 'completed' | 'failed'
          metadata: Json | null
          created_at: string
        }
        Insert: {
          id?: string
          wallet_id: string
          type: 'in' | 'out'
          category: 'recharge' | 'withdrawal' | 'payment' | 'refund' | 'escrow_release' | 'cash_advance' | 'fee' | 'transfer'
          amount: number
          balance_after: number
          reference_type?: string | null
          reference_id?: string | null
          description: string
          status?: 'pending' | 'completed' | 'failed'
          metadata?: Json | null
          created_at?: string
        }
        Update: {
          id?: string
          wallet_id?: string
          type?: 'in' | 'out'
          category?: 'recharge' | 'withdrawal' | 'payment' | 'refund' | 'escrow_release' | 'cash_advance' | 'fee' | 'transfer'
          amount?: number
          balance_after?: number
          reference_type?: string | null
          reference_id?: string | null
          description?: string
          status?: 'pending' | 'completed' | 'failed'
          metadata?: Json | null
          created_at?: string
        }
      }
      disputes: {
        Row: {
          id: string
          dispute_number: string
          order_id: string
          raised_by: string
          reason: string
          description: string
          status: 'open' | 'investigating' | 'resolved' | 'closed'
          resolution: string | null
          resolved_at: string | null
          created_at: string
        }
        Insert: {
          id?: string
          dispute_number: string
          order_id: string
          raised_by: string
          reason: string
          description: string
          status?: 'open' | 'investigating' | 'resolved' | 'closed'
          resolution?: string | null
          resolved_at?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          dispute_number?: string
          order_id?: string
          raised_by?: string
          reason?: string
          description?: string
          status?: 'open' | 'investigating' | 'resolved' | 'closed'
          resolution?: string | null
          resolved_at?: string | null
          created_at?: string
        }
      }
      notifications: {
        Row: {
          id: string
          user_id: string
          type: 'price_alert' | 'order' | 'credit' | 'payment' | 'review' | 'dispute' | 'system'
          title: string
          message: string
          action_url: string | null
          action_label: string | null
          read: boolean
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          type: 'price_alert' | 'order' | 'credit' | 'payment' | 'review' | 'dispute' | 'system'
          title: string
          message: string
          action_url?: string | null
          action_label?: string | null
          read?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          type?: 'price_alert' | 'order' | 'credit' | 'payment' | 'review' | 'dispute' | 'system'
          title?: string
          message?: string
          action_url?: string | null
          action_label?: string | null
          read?: boolean
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      calculate_credit_score: {
        Args: { user_uuid: string }
        Returns: number
      }
      get_credit_grade: {
        Args: { score: number }
        Returns: string
      }
      get_credit_limit: {
        Args: { score: number }
        Returns: number
      }
      update_credit_score: {
        Args: { user_uuid: string }
        Returns: void
      }
    }
    Enums: {
      [_ in never]: never
    }
  }
}
