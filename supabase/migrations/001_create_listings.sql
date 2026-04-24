-- Create the listings table
CREATE TABLE IF NOT EXISTS listings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  brand TEXT NOT NULL,
  price NUMERIC(10, 2) NOT NULL,
  condition TEXT NOT NULL DEFAULT 'Good',
  image_url TEXT,
  contact_info TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Enable Row Level Security
ALTER TABLE listings ENABLE ROW LEVEL SECURITY;

-- Allow anyone (anon) to read all listings
CREATE POLICY "listings_anon_select" ON listings
  FOR SELECT TO anon USING (true);

-- Allow anyone (anon) to insert listings (no auth required)
CREATE POLICY "listings_anon_insert" ON listings
  FOR INSERT TO anon WITH CHECK (true);

-- Allow anyone (anon) to update listings (no auth required)
CREATE POLICY "listings_anon_update" ON listings
  FOR UPDATE TO anon USING (true) WITH CHECK (true);

-- Allow anyone (anon) to delete listings (no auth required)
CREATE POLICY "listings_anon_delete" ON listings
  FOR DELETE TO anon USING (true);

-- Trigger to auto-update updated_at on row change
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER listings_updated_at
  BEFORE UPDATE ON listings
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Optional: seed with a few demo listings
INSERT INTO listings (title, description, brand, price, condition, contact_info) VALUES
  ('Dell XPS 15 Laptop', '15.6" 4K OLED display, Intel Core i9-13900H, 32GB RAM, 1TB SSD. Excellent performance for creative work and gaming.', 'Dell', 1299.99, 'Good', 'seller@example.com'),
  ('Apple MacBook Pro 14"', 'M3 Pro chip, 18GB unified memory, 512GB SSD, Space Gray. AppleCare+ included until 2026.', 'Apple', 1799.00, 'Like New', 'mac-seller@example.com'),
  ('Custom Gaming PC', 'AMD Ryzen 9 7900X, RTX 4080, 64GB DDR5 RAM, 2TB NVMe SSD, 850W PSU. Built 6 months ago.', 'Custom Build', 2499.00, 'Good', 'gamer@example.com'),
  ('HP EliteBook 840 G9', 'Business ultrabook, Intel Core i7-1255U, 16GB RAM, 512GB SSD, Windows 11 Pro. Perfect for professionals.', 'HP', 849.99, 'Like New', 'hp-seller@example.com'),
  ('Lenovo ThinkPad X1 Carbon', '11th Gen Intel Core i7, 16GB RAM, 1TB SSD, 14" IPS display. Lightweight at only 2.48 lbs.', 'Lenovo', 999.00, 'Good', 'thinkpad@example.com'),
  ('ASUS ROG Strix G15', 'AMD Ryzen 9 6900HX, RTX 3070 Ti, 16GB RAM, 1TB SSD. Eclipse Gray color. Comes with original box.', 'ASUS', 1149.00, 'Fair', 'rog-seller@example.com');
