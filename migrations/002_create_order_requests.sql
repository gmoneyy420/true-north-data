CREATE TABLE IF NOT EXISTS order_requests (
  id BIGSERIAL PRIMARY KEY,
  order_ref TEXT NOT NULL UNIQUE,
  pack_id TEXT NOT NULL,
  pack_name TEXT NOT NULL,
  county TEXT NOT NULL DEFAULT '',
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  company TEXT NOT NULL DEFAULT '',
  notes TEXT NOT NULL DEFAULT '',
  industry_geography TEXT NOT NULL DEFAULT '',
  desired_fields TEXT NOT NULL DEFAULT '',
  delivery_cadence TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS order_requests_created_at_idx
  ON order_requests (created_at DESC);
