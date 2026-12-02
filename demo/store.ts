// Made-up customers and orders for the demo agent's tools.
export const customers = [
  { customer_id: 'CUS-1042', name: 'Maya Okafor', email: 'maya@example.com', default_address: { line1: '18 Alder Row', city: 'Portland', state: 'OR', zip: '97205' }, orders: ['ORD-4471', 'ORD-4502', 'ORD-4620'] },
  { customer_id: 'CUS-2177', name: 'Daniel Reyes', email: 'daniel@example.com', default_address: { line1: '902 Quarry Lane', city: 'Austin', state: 'TX', zip: '78704' }, orders: ['ORD-5108', 'ORD-5133'] },
  { customer_id: 'CUS-3310', name: 'Priya Nair', email: 'priya@example.com', default_address: { line1: '44 Harbor Street', city: 'Boston', state: 'MA', zip: '02110' }, orders: ['ORD-6021'] },
]

export const orders = [
  {
    order_id: 'ORD-4471', customer_id: 'CUS-1042', status: 'shipped', placed_at: '2026-11-18',
    items: [{ sku: 'KB-87M', name: 'mechanical keyboard', price: 129.0 }, { sku: 'WR-GEL', name: 'gel wrist rest', price: 24.5 }],
    total: 166.24, carrier: 'UPS', tracking_number: '1Z84A7F20391256604', estimated_delivery: '2026-11-24',
    ship_to: { line1: '18 Alder Row', city: 'Portland', state: 'OR', zip: '97205' },
  },
  {
    order_id: 'ORD-4502', customer_id: 'CUS-1042', status: 'delivered', placed_at: '2026-11-02',
    items: [{ sku: 'MN-27Q', name: '27-inch monitor', price: 318.99 }],
    total: 345.31, carrier: 'FedEx', tracking_number: '774489120553', delivered_at: '2026-11-07',
    ship_to: { line1: '2200 Mill Road, Unit 6', city: 'Portland', state: 'OR', zip: '97214' },
  },
  {
    order_id: 'ORD-4620', customer_id: 'CUS-1042', status: 'processing', placed_at: '2026-11-29',
    items: [{ sku: 'HD-220', name: 'wireless headphones', price: 149.0 }],
    total: 161.3, carrier: null, tracking_number: null,
    ship_to: { line1: '18 Alder Row', city: 'Portland', state: 'OR', zip: '97205' },
  },
  {
    order_id: 'ORD-5108', customer_id: 'CUS-2177', status: 'shipped', placed_at: '2026-11-20',
    items: [{ sku: 'RT-AX6', name: 'wifi router', price: 189.0 }, { sku: 'CB-C6A', name: 'ethernet cable 5m', price: 12.99 }],
    total: 218.65, carrier: 'USPS', tracking_number: '9400111899223817645520', estimated_delivery: '2026-11-27',
    ship_to: { line1: '902 Quarry Lane', city: 'Austin', state: 'TX', zip: '78704' },
  },
  {
    order_id: 'ORD-5133', customer_id: 'CUS-2177', status: 'processing', placed_at: '2026-11-30',
    items: [{ sku: 'SSD-1T', name: '1TB portable SSD', price: 94.0 }],
    total: 101.76, carrier: null, tracking_number: null,
    ship_to: { line1: '902 Quarry Lane', city: 'Austin', state: 'TX', zip: '78704' },
  },
  {
    order_id: 'ORD-6021', customer_id: 'CUS-3310', status: 'shipped', placed_at: '2026-11-22',
    items: [{ sku: 'WC-1080', name: 'webcam', price: 59.0 }, { sku: 'TR-MIN', name: 'mini tripod', price: 18.0 }, { sku: 'LT-RNG', name: 'ring light', price: 34.5 }],
    total: 118.47, carrier: 'DHL', tracking_number: 'JD014600884213907', estimated_delivery: '2026-11-28',
    ship_to: { line1: '700 Canal Street, Floor 3', city: 'Boston', state: 'MA', zip: '02114' },
  },
]
