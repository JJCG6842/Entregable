CREATE TABLE IF NOT EXISTS public.productos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre text NOT NULL,
  descripcion text,
  precio numeric(10,2) NOT NULL DEFAULT 0,
  categoria text,
  imagen text,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);