/*
# Create orders table for mochi shop (single-tenant, no auth)

1. New Tables
- `orders`
  - `id` (uuid, primary key)
  - `customer_name` (text, not null) — nombre del cliente
  - `phone` (text, not null) — teléfono de contacto
  - `email` (text, nullable) — correo opcional
  - `address` (text, nullable) — dirección de entrega opcional
  - `items` (jsonb, not null) — arreglo de productos pedidos: [{ flavor, quantity, price }]
  - `package_id` (text, nullable) — identificador del paquete/promoción seleccionado
  - `total` (numeric, not null) — total a pagar en MXN
  - `notes` (text, nullable) — notas o instrucciones especiales
  - `status` (text, not null default 'pendiente') — estado del pedido
  - `created_at` (timestamptz, default now())
2. Security
- Enable RLS on `orders`.
- Grant SELECT, INSERT to `anon` + `authenticated` so the Data API can reach the table.
- Allow anon + authenticated to insert orders (public ordering, no sign-in required).
- Allow anon + authenticated to view orders (so the customer can see order confirmation).
*/

CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  phone text NOT NULL,
  email text,
  address text,
  items jsonb NOT NULL DEFAULT '[]'::jsonb,
  package_id text,
  total numeric(10,2) NOT NULL DEFAULT 0,
  notes text,
  status text NOT NULL DEFAULT 'pendiente',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT ON orders TO anon, authenticated;

DROP POLICY IF EXISTS "anon_select_orders" ON orders;
CREATE POLICY "anon_select_orders"
ON orders FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_orders" ON orders;
CREATE POLICY "anon_insert_orders"
ON orders FOR INSERT
TO anon, authenticated WITH CHECK (true);