CREATE TABLE IF NOT EXISTS products (
  id          SERIAL PRIMARY KEY,
  name        VARCHAR(100) NOT NULL,
  price       NUMERIC(10, 2) NOT NULL DEFAULT 0,
  description TEXT,
  created_at  TIMESTAMP DEFAULT NOW()
);

INSERT INTO products (name, price, description) VALUES
  ('Laptop', 999.99, '14-inch, 16GB RAM'),
  ('Mouse', 19.50, 'Wireless mouse');
