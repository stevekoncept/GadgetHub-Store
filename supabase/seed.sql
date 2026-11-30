-- Run once in Supabase -> SQL Editor, AFTER schema.sql.
-- Rows are inserted in reverse so the newest-first ordering in the app
-- (order by id desc) shows them in the same order as storeData.js.

insert into products (name, category, brand, price, stock, rating, reviews, image, description, featured) values
  ('Samsung Galaxy Buds', 'Accessories', 'Samsung', 210000, 14, 4.5, 54, 'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=700&q=85', 'Compact wireless earbuds with rich, balanced sound.', false),
  ('iPhone 15', 'iPhones', 'Apple', 890000, 5, 4.7, 94, 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=700&q=85', 'Beautiful design, great cameras and smooth performance.', false),
  ('Dell Inspiron 15', 'Laptops', 'Dell', 620000, 7, 4.5, 39, 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=700&q=85', 'A dependable laptop for everyday tasks and productivity.', false),
  ('HP Pavilion 15', 'Laptops', 'HP', 680000, 3, 4.6, 47, 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=700&q=85', 'Reliable everyday performance in a clean, portable design.', false),
  ('iPad Air (M3)', 'Tablets', 'Apple', 900000, 9, 4.8, 62, 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=700&q=85', 'A versatile tablet for creativity, study and entertainment.', false),
  ('Galaxy Watch7', 'Accessories', 'Samsung', 380000, 4, 4.6, 75, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700&q=85', 'Track your day and stay connected from your wrist.', false),
  ('Samsung Galaxy S25', 'Samsung Phones', 'Samsung', 950000, 6, 4.8, 101, 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700&q=85', 'A sleek smartphone built for speed, photos and entertainment.', true),
  ('AirPods Pro (2nd Gen)', 'Accessories', 'Apple', 520000, 18, 4.8, 210, 'https://images.unsplash.com/photo-1603351154351-5e2d0600bb77?w=700&q=85', 'Immersive audio with active noise cancellation.', true),
  ('Samsung Galaxy Book4', 'Laptops', 'Samsung', 850000, 8, 4.7, 89, 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=700&q=85', 'A lightweight laptop for work, school and everyday productivity.', true),
  ('iPhone 16 Pro', 'iPhones', 'Apple', 1450000, 12, 4.9, 120, 'https://images.unsplash.com/photo-1730037028064-2e5ec3dc7bb0?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D', 'A powerful iPhone with a brilliant display and pro camera system.', true);
