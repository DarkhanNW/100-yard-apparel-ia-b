-- 100-Yard Apparel — seed data (run AFTER schema.sql)
-- Stock flattened to ONE integer per product = total units across all sizes.
-- Required rows: Limited Run Championship = sold out (0); Midnight Alternate = low stock (3).

insert into products (sku, name, category, price, stock, image_url) values
  ('100Y-JER-001', 'Sunday Showdown Home Jersey',     'Jerseys', 3200.00, 24, 'https://placehold.co/600x600?text=Sunday+Showdown'),
  ('100Y-JER-002', 'Primetime Away Jersey',           'Jerseys', 3300.00, 18, 'https://placehold.co/600x600?text=Primetime+Away'),
  ('100Y-JER-003', 'Midnight Alternate Jersey',       'Jerseys', 3400.00,  3, 'https://placehold.co/600x600?text=Midnight+Alternate'),
  ('100Y-JER-004', 'Retro Game Day Jersey',           'Jerseys', 3100.00, 12, 'https://placehold.co/600x600?text=Retro+Game+Day'),
  ('100Y-HOO-001', 'Endzone Pullover Hoodie',         'Hoodies', 2800.00, 15, 'https://placehold.co/600x600?text=Endzone+Pullover'),
  ('100Y-HOO-002', 'Cold Front Fleece Hoodie',        'Hoodies', 2950.00,  9, 'https://placehold.co/600x600?text=Cold+Front+Fleece'),
  ('100Y-HOO-003', 'Sideline Zip Hoodie',             'Hoodies', 2650.00, 20, 'https://placehold.co/600x600?text=Sideline+Zip'),
  ('100Y-TEE-001', 'Tailgate Graphic Tee',            'Tees',    1250.00, 40, 'https://placehold.co/600x600?text=Tailgate+Graphic'),
  ('100Y-TEE-002', 'Fourth Quarter Tee',              'Tees',    1190.00, 32, 'https://placehold.co/600x600?text=Fourth+Quarter'),
  ('100Y-TEE-003', 'Limited Run Championship Tee',    'Tees',    1450.00,  0, 'https://placehold.co/600x600?text=Championship+Tee');
