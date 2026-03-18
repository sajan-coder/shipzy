-- Shipments Table
CREATE TABLE shipments (
  id TEXT PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  status TEXT, -- 'Delivered', 'In Transit', 'At Customs', 'Held', 'Cancelled'
  origin TEXT,
  destination TEXT,
  carrier TEXT,
  total_value TEXT,
  customer_name TEXT,
  category TEXT, -- Timber, Electronics, etc.
  corridor TEXT -- India -> Australia, etc.
);

-- Shipment Updates (Timeline)
CREATE TABLE shipment_updates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  shipment_id TEXT REFERENCES shipments(id),
  status TEXT,
  location TEXT,
  notes TEXT,
  timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Alerts (System-wide risks)
CREATE TABLE alerts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT,
  type TEXT, -- 'Biosecurity', 'Regulatory', 'Logistics'
  hs_code TEXT,
  corridor TEXT,
  risk_level TEXT, -- 'High', 'Medium', 'Low'
  cause TEXT,
  status TEXT DEFAULT 'active'
);
