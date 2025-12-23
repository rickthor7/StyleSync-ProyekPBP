-- Create sellers table
CREATE TABLE sellers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  store_name VARCHAR(255) NOT NULL,
  company_name VARCHAR(255),
  email VARCHAR(255),
  phone VARCHAR(20),
  experience_years INT DEFAULT 0,
  rating DECIMAL(3, 1) DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create products table
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  seller_id UUID NOT NULL REFERENCES sellers(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  category VARCHAR(100),
  price_per_meter DECIMAL(10, 2) NOT NULL,
  stock_meters DECIMAL(10, 2) NOT NULL,
  image_url VARCHAR(500),
  description TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create designs table
CREATE TABLE designs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  style VARCHAR(100),
  mood VARCHAR(100),
  image_url VARCHAR(500),
  description TEXT,
  rating DECIMAL(3, 1) DEFAULT 0,
  likes_count INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Create orders table
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number VARCHAR(50) UNIQUE NOT NULL,
  customer_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  seller_id UUID NOT NULL REFERENCES sellers(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE SET NULL,
  customer_name VARCHAR(255) NOT NULL,
  quantity_meters DECIMAL(10, 2) NOT NULL,
  total_price DECIMAL(12, 2) NOT NULL,
  status VARCHAR(50) DEFAULT 'pending', -- pending, shipped, completed, returned
  order_date TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create design_favorites table
CREATE TABLE design_favorites (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  design_id UUID NOT NULL REFERENCES designs(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, design_id)
);

-- Create measurements table
CREATE TABLE measurements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  chest DECIMAL(5, 2),
  waist DECIMAL(5, 2),
  hip DECIMAL(5, 2),
  shoulder DECIMAL(5, 2),
  sleeve_length DECIMAL(5, 2),
  height DECIMAL(5, 2),
  analysis_result JSONB,
  scan_date TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create sensor_data table
CREATE TABLE sensor_data (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tailor_id UUID REFERENCES sellers(id) ON DELETE SET NULL,
  distance DECIMAL(5, 2) NOT NULL,
  status VARCHAR(20) DEFAULT 'safe', -- safe, warning, danger
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create indexes
CREATE INDEX idx_sellers_user_id ON sellers(user_id);
CREATE INDEX idx_products_seller_id ON products(seller_id);
CREATE INDEX idx_orders_seller_id ON orders(seller_id);
CREATE INDEX idx_orders_customer_id ON orders(customer_id);
CREATE INDEX idx_design_favorites_user_id ON design_favorites(user_id);
CREATE INDEX idx_measurements_user_id ON measurements(user_id);
CREATE INDEX idx_sensor_data_tailor_id ON sensor_data(tailor_id);
CREATE INDEX idx_sensor_data_created_at ON sensor_data(created_at DESC);

-- Enable RLS (Row Level Security)
ALTER TABLE sellers ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE designs ENABLE ROW LEVEL SECURITY;
ALTER TABLE design_favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE measurements ENABLE ROW LEVEL SECURITY;
ALTER TABLE sensor_data ENABLE ROW LEVEL SECURITY;

-- Create policies for sellers
CREATE POLICY "Users can read sellers" ON sellers FOR SELECT USING (true);
CREATE POLICY "Users can insert seller data for themselves" ON sellers FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Sellers can update their own data" ON sellers FOR UPDATE USING (auth.uid() = user_id);

-- Create policies for products
CREATE POLICY "Anyone can read products" ON products FOR SELECT USING (true);
CREATE POLICY "Sellers can insert their products" ON products FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM sellers WHERE sellers.id = products.seller_id AND sellers.user_id = auth.uid())
);
CREATE POLICY "Sellers can update their products" ON products FOR UPDATE USING (
  EXISTS (SELECT 1 FROM sellers WHERE sellers.id = products.seller_id AND sellers.user_id = auth.uid())
);
CREATE POLICY "Sellers can delete their products" ON products FOR DELETE USING (
  EXISTS (SELECT 1 FROM sellers WHERE sellers.id = products.seller_id AND sellers.user_id = auth.uid())
);

-- Create policies for orders
CREATE POLICY "Users can read their own orders" ON orders FOR SELECT USING (
  auth.uid() = customer_id OR 
  EXISTS (SELECT 1 FROM sellers WHERE sellers.id = orders.seller_id AND sellers.user_id = auth.uid())
);
CREATE POLICY "Customers can create orders" ON orders FOR INSERT WITH CHECK (auth.uid() = customer_id);
CREATE POLICY "Order owners can update" ON orders FOR UPDATE USING (
  auth.uid() = customer_id OR
  EXISTS (SELECT 1 FROM sellers WHERE sellers.id = orders.seller_id AND sellers.user_id = auth.uid())
);

-- Create policies for sensor_data
CREATE POLICY "Anyone can read sensor data" ON sensor_data FOR SELECT USING (true);
CREATE POLICY "Tailors can insert sensor data" ON sensor_data FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM sellers WHERE sellers.id = sensor_data.tailor_id AND sellers.user_id = auth.uid())
);
CREATE POLICY "Tailors can update their sensor data" ON sensor_data FOR UPDATE USING (
  EXISTS (SELECT 1 FROM sellers WHERE sellers.id = sensor_data.tailor_id AND sellers.user_id = auth.uid())
);
