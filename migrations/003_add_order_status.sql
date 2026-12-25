ALTER TABLE order_requests
  ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'new';

CREATE INDEX IF NOT EXISTS order_requests_status_idx
  ON order_requests (status);
