-- ============================================
-- ELNA TECH - SUPABASE DATABASE SCHEMA
-- Version: 1.0.0
-- Date: Janvier 2026
-- ============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- USERS & PROFILES
-- ============================================

-- User Profiles (extends auth.users)
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  user_type TEXT NOT NULL CHECK (user_type IN ('buyer', 'seller', 'both')),
  business_name TEXT NOT NULL,
  phone TEXT NOT NULL UNIQUE,
  zone TEXT NOT NULL,
  sector TEXT,
  verified BOOLEAN DEFAULT FALSE,
  kyc_status TEXT DEFAULT 'pending' CHECK (kyc_status IN ('pending', 'verified', 'rejected')),
  kyc_document_url TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User Settings
CREATE TABLE public.user_settings (
  user_id UUID PRIMARY KEY REFERENCES public.profiles(id) ON DELETE CASCADE,
  notifications_enabled BOOLEAN DEFAULT TRUE,
  price_alerts_enabled BOOLEAN DEFAULT TRUE,
  language TEXT DEFAULT 'fr',
  currency TEXT DEFAULT 'XOF',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- CREDIT SCORING SYSTEM
-- ============================================

-- Credit Scores
CREATE TABLE public.credit_scores (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  score INTEGER NOT NULL CHECK (score >= 0 AND score <= 100),
  grade TEXT NOT NULL CHECK (grade IN ('A+', 'A', 'B+', 'B', 'C', 'D')),
  credit_limit INTEGER DEFAULT 0,
  available_credit INTEGER DEFAULT 0,
  payment_factor INTEGER DEFAULT 0,
  volume_factor INTEGER DEFAULT 0,
  tenure_factor INTEGER DEFAULT 0,
  dispute_factor INTEGER DEFAULT 0,
  diversity_factor INTEGER DEFAULT 0,
  calculated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id)
);

-- Credit History (tracks score changes)
CREATE TABLE public.credit_history (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  previous_score INTEGER,
  new_score INTEGER NOT NULL,
  change_amount INTEGER NOT NULL,
  reason TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Cash Advances
CREATE TABLE public.cash_advances (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  amount INTEGER NOT NULL,
  fee_percentage DECIMAL(4,2) NOT NULL,
  fee_amount INTEGER NOT NULL,
  total_repayment INTEGER NOT NULL,
  repayment_days INTEGER NOT NULL,
  due_date DATE NOT NULL,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'paid', 'overdue', 'defaulted')),
  paid_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- PRODUCTS & CATALOG
-- ============================================

-- Products
CREATE TABLE public.products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  seller_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  description TEXT,
  features TEXT[],
  price INTEGER NOT NULL,
  old_price INTEGER,
  stock INTEGER NOT NULL DEFAULT 0,
  min_order INTEGER DEFAULT 1,
  max_order INTEGER,
  unit TEXT DEFAULT 'unité',
  delivery_time TEXT DEFAULT '24-48h',
  delivery_fee INTEGER DEFAULT 2000,
  free_delivery_from INTEGER,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'out_of_stock')),
  views INTEGER DEFAULT 0,
  favorites INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Product Photos
CREATE TABLE public.product_photos (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  photo_url TEXT NOT NULL,
  is_primary BOOLEAN DEFAULT FALSE,
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Product Price History (for transparency)
CREATE TABLE public.price_history (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  seller_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  price INTEGER NOT NULL,
  recorded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Price Alerts
CREATE TABLE public.price_alerts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  product_name TEXT NOT NULL,
  category TEXT NOT NULL,
  target_price INTEGER NOT NULL,
  active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- ORDERS & TRANSACTIONS
-- ============================================

-- Orders
CREATE TABLE public.orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_number TEXT UNIQUE NOT NULL,
  buyer_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  seller_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  status TEXT DEFAULT 'pending' CHECK (status IN (
    'pending', 'paid', 'preparing', 'in_delivery', 
    'delivered', 'cancelled', 'disputed'
  )),
  subtotal INTEGER NOT NULL,
  delivery_fee INTEGER DEFAULT 0,
  escrow_fee INTEGER NOT NULL,
  total INTEGER NOT NULL,
  delivery_address TEXT NOT NULL,
  delivery_zone TEXT NOT NULL,
  delivery_code TEXT NOT NULL, -- OTP for delivery validation
  delivery_validated_at TIMESTAMP WITH TIME ZONE,
  escrow_status TEXT DEFAULT 'held' CHECK (escrow_status IN ('held', 'released', 'refunded')),
  escrow_released_at TIMESTAMP WITH TIME ZONE,
  payment_method TEXT NOT NULL CHECK (payment_method IN ('flooz', 'tmoney', 'wallet')),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Order Items
CREATE TABLE public.order_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES public.products(id),
  quantity INTEGER NOT NULL,
  unit_price INTEGER NOT NULL,
  total_price INTEGER NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Disputes
CREATE TABLE public.disputes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  dispute_number TEXT UNIQUE NOT NULL,
  order_id UUID NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  raised_by UUID NOT NULL REFERENCES public.profiles(id),
  reason TEXT NOT NULL,
  description TEXT NOT NULL,
  status TEXT DEFAULT 'open' CHECK (status IN ('open', 'investigating', 'resolved', 'closed')),
  resolution TEXT,
  resolved_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- WALLET & TRANSACTIONS
-- ============================================

-- Wallets
CREATE TABLE public.wallets (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  balance INTEGER DEFAULT 0,
  pending_in INTEGER DEFAULT 0,
  pending_out INTEGER DEFAULT 0,
  total_in INTEGER DEFAULT 0,
  total_out INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id)
);

-- Wallet Transactions
CREATE TABLE public.wallet_transactions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  wallet_id UUID NOT NULL REFERENCES public.wallets(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('in', 'out')),
  category TEXT NOT NULL CHECK (category IN (
    'recharge', 'withdrawal', 'payment', 'refund', 
    'escrow_release', 'cash_advance', 'fee', 'transfer'
  )),
  amount INTEGER NOT NULL,
  balance_after INTEGER NOT NULL,
  reference_type TEXT, -- 'order', 'cash_advance', etc.
  reference_id UUID,
  description TEXT NOT NULL,
  status TEXT DEFAULT 'completed' CHECK (status IN ('pending', 'completed', 'failed')),
  metadata JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- CONTACTS & RELATIONSHIPS
-- ============================================

-- Business Contacts
CREATE TABLE public.contacts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  contact_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  relationship_type TEXT NOT NULL CHECK (relationship_type IN ('supplier', 'client')),
  notes TEXT,
  total_orders INTEGER DEFAULT 0,
  total_amount INTEGER DEFAULT 0,
  last_order_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, contact_id)
);

-- ============================================
-- REVIEWS & RATINGS
-- ============================================

-- Reviews
CREATE TABLE public.reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  reviewer_id UUID NOT NULL REFERENCES public.profiles(id),
  reviewed_id UUID NOT NULL REFERENCES public.profiles(id),
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(order_id, reviewer_id)
);

-- ============================================
-- NOTIFICATIONS
-- ============================================

-- Notifications
CREATE TABLE public.notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN (
    'price_alert', 'order', 'credit', 'payment', 
    'review', 'dispute', 'system'
  )),
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  action_url TEXT,
  action_label TEXT,
  read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- FUNCTIONS & TRIGGERS
-- ============================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply updated_at trigger to relevant tables
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_products_updated_at BEFORE UPDATE ON public.products
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_orders_updated_at BEFORE UPDATE ON public.orders
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_wallets_updated_at BEFORE UPDATE ON public.wallets
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to calculate credit score
CREATE OR REPLACE FUNCTION calculate_credit_score(user_uuid UUID)
RETURNS INTEGER AS $$
DECLARE
  payment_score INTEGER;
  volume_score INTEGER;
  tenure_score INTEGER;
  dispute_score INTEGER;
  diversity_score INTEGER;
  total_score INTEGER;
BEGIN
  -- Payment reliability (35%)
  SELECT COALESCE(
    CASE 
      WHEN COUNT(*) = 0 THEN 0
      ELSE (COUNT(*) FILTER (WHERE status = 'delivered') * 100 / COUNT(*))::INTEGER
    END, 0
  ) INTO payment_score
  FROM public.orders
  WHERE buyer_id = user_uuid;

  -- Volume (25%)
  SELECT COALESCE(
    LEAST((SUM(total) / 10000)::INTEGER, 100), 0
  ) INTO volume_score
  FROM public.orders
  WHERE buyer_id = user_uuid AND status = 'delivered';

  -- Tenure (20%)
  SELECT COALESCE(
    LEAST((EXTRACT(EPOCH FROM (NOW() - created_at)) / 86400 / 3.65)::INTEGER, 100), 0
  ) INTO tenure_score
  FROM public.profiles
  WHERE id = user_uuid;

  -- Disputes (15% - negative impact)
  SELECT COALESCE(
    100 - (COUNT(*) * 10)::INTEGER, 100
  ) INTO dispute_score
  FROM public.disputes
  WHERE raised_by = user_uuid;

  -- Diversity (5%)
  SELECT COALESCE(
    LEAST(COUNT(DISTINCT seller_id) * 10, 100), 0
  ) INTO diversity_score
  FROM public.orders
  WHERE buyer_id = user_uuid;

  -- Calculate weighted total
  total_score := (
    (payment_score * 35 / 100) +
    (volume_score * 25 / 100) +
    (tenure_score * 20 / 100) +
    (dispute_score * 15 / 100) +
    (diversity_score * 5 / 100)
  );

  RETURN GREATEST(LEAST(total_score, 100), 0);
END;
$$ LANGUAGE plpgsql;

-- Function to get credit grade from score
CREATE OR REPLACE FUNCTION get_credit_grade(score INTEGER)
RETURNS TEXT AS $$
BEGIN
  RETURN CASE
    WHEN score >= 90 THEN 'A+'
    WHEN score >= 80 THEN 'A'
    WHEN score >= 70 THEN 'B+'
    WHEN score >= 60 THEN 'B'
    WHEN score >= 50 THEN 'C'
    ELSE 'D'
  END;
END;
$$ LANGUAGE plpgsql;

-- Function to get credit limit from score
CREATE OR REPLACE FUNCTION get_credit_limit(score INTEGER)
RETURNS INTEGER AS $$
BEGIN
  RETURN CASE
    WHEN score >= 90 THEN 500000
    WHEN score >= 80 THEN 350000
    WHEN score >= 70 THEN 250000
    WHEN score >= 60 THEN 150000
    WHEN score >= 50 THEN 50000
    ELSE 0
  END;
END;
$$ LANGUAGE plpgsql;

-- Function to update credit score
CREATE OR REPLACE FUNCTION update_credit_score(user_uuid UUID)
RETURNS VOID AS $$
DECLARE
  new_score INTEGER;
  new_grade TEXT;
  new_limit INTEGER;
  old_score INTEGER;
BEGIN
  -- Calculate new score
  new_score := calculate_credit_score(user_uuid);
  new_grade := get_credit_grade(new_score);
  new_limit := get_credit_limit(new_score);

  -- Get old score
  SELECT score INTO old_score
  FROM public.credit_scores
  WHERE user_id = user_uuid;

  -- Upsert credit score
  INSERT INTO public.credit_scores (
    user_id, score, grade, credit_limit, available_credit, calculated_at
  )
  VALUES (
    user_uuid, new_score, new_grade, new_limit, new_limit, NOW()
  )
  ON CONFLICT (user_id) DO UPDATE SET
    score = new_score,
    grade = new_grade,
    credit_limit = new_limit,
    available_credit = new_limit - (
      SELECT COALESCE(SUM(total_repayment), 0)
      FROM public.cash_advances
      WHERE user_id = user_uuid AND status = 'active'
    ),
    calculated_at = NOW();

  -- Record history if score changed
  IF old_score IS NOT NULL AND old_score != new_score THEN
    INSERT INTO public.credit_history (user_id, previous_score, new_score, change_amount, reason)
    VALUES (user_uuid, old_score, new_score, new_score - old_score, 'Automatic calculation');
  END IF;
END;
$$ LANGUAGE plpgsql;

-- Trigger to update credit score after order completion
CREATE OR REPLACE FUNCTION trigger_credit_score_update()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.status = 'delivered' AND OLD.status != 'delivered' THEN
    PERFORM update_credit_score(NEW.buyer_id);
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_credit_score_on_order_completion
AFTER UPDATE ON public.orders
FOR EACH ROW
EXECUTE FUNCTION trigger_credit_score_update();

-- ============================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.credit_scores ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.credit_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cash_advances ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.price_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.price_alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.disputes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wallets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wallet_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

-- Profiles: Users can read all, but only update their own
CREATE POLICY "Public profiles are viewable by everyone" ON public.profiles
  FOR SELECT USING (true);

CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

-- Products: All can read active products, sellers can CRUD their own
CREATE POLICY "Active products are viewable by everyone" ON public.products
  FOR SELECT USING (status = 'active' OR seller_id = auth.uid());

CREATE POLICY "Sellers can insert own products" ON public.products
  FOR INSERT WITH CHECK (auth.uid() = seller_id);

CREATE POLICY "Sellers can update own products" ON public.products
  FOR UPDATE USING (auth.uid() = seller_id);

CREATE POLICY "Sellers can delete own products" ON public.products
  FOR DELETE USING (auth.uid() = seller_id);

-- Orders: Buyers and sellers can see their own orders
CREATE POLICY "Users can view own orders" ON public.orders
  FOR SELECT USING (auth.uid() = buyer_id OR auth.uid() = seller_id);

CREATE POLICY "Buyers can create orders" ON public.orders
  FOR INSERT WITH CHECK (auth.uid() = buyer_id);

CREATE POLICY "Users can update own orders" ON public.orders
  FOR UPDATE USING (auth.uid() = buyer_id OR auth.uid() = seller_id);

-- Wallets: Users can only see their own wallet
CREATE POLICY "Users can view own wallet" ON public.wallets
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can update own wallet" ON public.wallets
  FOR UPDATE USING (auth.uid() = user_id);

-- Notifications: Users can only see their own notifications
CREATE POLICY "Users can view own notifications" ON public.notifications
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can update own notifications" ON public.notifications
  FOR UPDATE USING (auth.uid() = user_id);

-- ============================================
-- INDEXES FOR PERFORMANCE
-- ============================================

CREATE INDEX idx_profiles_phone ON public.profiles(phone);
CREATE INDEX idx_profiles_zone ON public.profiles(zone);
CREATE INDEX idx_products_seller ON public.products(seller_id);
CREATE INDEX idx_products_category ON public.products(category);
CREATE INDEX idx_products_status ON public.products(status);
CREATE INDEX idx_orders_buyer ON public.orders(buyer_id);
CREATE INDEX idx_orders_seller ON public.orders(seller_id);
CREATE INDEX idx_orders_status ON public.orders(status);
CREATE INDEX idx_orders_created_at ON public.orders(created_at DESC);
CREATE INDEX idx_wallet_transactions_wallet ON public.wallet_transactions(wallet_id);
CREATE INDEX idx_wallet_transactions_created_at ON public.wallet_transactions(created_at DESC);
CREATE INDEX idx_notifications_user ON public.notifications(user_id);
CREATE INDEX idx_notifications_read ON public.notifications(read);
CREATE INDEX idx_price_history_product ON public.price_history(product_id, recorded_at DESC);

-- ============================================
-- SAMPLE DATA (for development)
-- ============================================

-- This would be populated by the application
-- but here's the structure for reference

-- Insert sample user (would be done via Auth)
-- INSERT INTO public.profiles ...

-- ============================================
-- END OF SCHEMA
-- ============================================
