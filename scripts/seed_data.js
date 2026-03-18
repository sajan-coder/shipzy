const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

async function seed() {
  console.log('Seeding Supabase data...');

  // 1. Seed Shipments
  const { data: shipData, error: shipError } = await supabase
    .from('shipments')
    .upsert([
      { id: 'SHP-1205', status: 'Held', origin: 'Mumbai', destination: 'Sydney', carrier: 'Maersk', total_value: '$12,450', customer_name: 'Global Tech', category: 'Timber', corridor: 'India -> Australia' },
      { id: 'SHP-1206', status: 'Delivered', origin: 'Guangzhou', destination: 'Dubai', carrier: 'FedEx', total_value: '$4,200', customer_name: 'Apex Industries', category: 'Electronics', corridor: 'China -> UAE' },
      { id: 'SHP-1207', status: 'In Transit', origin: 'Los Angeles', destination: 'London', carrier: 'DHL', total_value: '$8,150', customer_name: 'Oceanic Trading', category: 'Machinery', corridor: 'USA -> UK' },
      { id: 'SHP-1208', status: 'At Customs', origin: 'Hamburg', destination: 'Mumbai', carrier: 'UPS', total_value: '$1,800', customer_name: 'Sunrise Logistics', category: 'Parts', corridor: 'Germany -> India' },
    ], { onConflict: 'id' });

  if (shipError) console.error('Shipment seed error:', shipError);

  // 2. Seed Alerts
  const { data: alertData, error: alertError } = await supabase
    .from('alerts')
    .upsert([
      { title: 'Timber Biosecurity Spike', type: 'Biosecurity', hs_code: '4403', corridor: 'India -> Australia', risk_level: 'High', cause: 'Surge in pest detections in timber shipments from South Asia.' },
      { title: 'New Battery Regulation', type: 'Regulatory', hs_code: '8517', corridor: 'China -> UAE', risk_level: 'Medium', cause: 'Mandatory certification for lithium-ion units applied immediately.' },
    ]);

  if (alertError) console.error('Alert seed error:', alertError);

  console.log('Seed completed successfully!');
}

seed();
