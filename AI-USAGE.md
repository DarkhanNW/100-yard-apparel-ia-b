# AI Usage Log

AI tools were used in this project as disclosed below. All code was reviewed, run and checked by me.

| Date | Tool | What I asked for | What I kept or changed | How I checked it |
|---|---|---|---|---|
| Nov 27 | Claude | `db/schema.sql` with the three tables (`products`, `orders`, `order_items`), RLS enabled on all three, and the "anyone may read products" policy + `grant select` on `products` only; `db/seed.sql` with 10 rows from our 100-Yard Apparel catalog; `.gitignore` and `config.example.js` | Kept the files as given. Chose one stock total per product (instead of one row per size) so each product has a single stock number. Set Limited Run Championship Tee to stock 0 (sold out) and Midnight Alternate Jersey to stock 3 (low stock). Used placeholder images | Ran `schema.sql` then `seed.sql` in my new, blank Supabase project; `curl` on `/rest/v1/products` with the publishable key returned all 10 rows; checked `git status` didn't list `config.js` before pushing |
