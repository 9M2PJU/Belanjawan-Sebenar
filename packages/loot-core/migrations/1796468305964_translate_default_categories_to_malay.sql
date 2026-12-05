BEGIN TRANSACTION;

-- Rename the default category groups to Bahasa Melayu. Only touch rows that
-- still use the original English names, and skip if the Malay name already
-- exists to avoid the UNIQUE constraint on category_groups.name.
UPDATE category_groups
SET name = 'Perbelanjaan Biasa'
WHERE name = 'Usual Expenses'
  AND tombstone = 0
  AND NOT EXISTS (
    SELECT 1 FROM category_groups WHERE name = 'Perbelanjaan Biasa'
  );

UPDATE category_groups
SET name = 'Pendapatan'
WHERE name = 'Income'
  AND tombstone = 0
  AND NOT EXISTS (
    SELECT 1 FROM category_groups WHERE name = 'Pendapatan'
  );

UPDATE category_groups
SET name = 'Pelaburan & Simpanan'
WHERE name = 'Investments and Savings'
  AND tombstone = 0
  AND NOT EXISTS (
    SELECT 1 FROM category_groups WHERE name = 'Pelaburan & Simpanan'
  );

-- Rename the original default expense categories.
UPDATE categories
SET name = 'Makanan & Minuman'
WHERE name = 'Food'
  AND tombstone = 0
  AND cat_group = (
    SELECT id FROM category_groups
    WHERE name = 'Perbelanjaan Biasa' AND tombstone = 0 LIMIT 1
  )
  AND NOT EXISTS (
    SELECT 1 FROM categories
    WHERE name = 'Makanan & Minuman' AND tombstone = 0
      AND cat_group = (
        SELECT id FROM category_groups
        WHERE name = 'Perbelanjaan Biasa' AND tombstone = 0 LIMIT 1
      )
  );

UPDATE categories
SET name = 'Perbelanjaan Lain'
WHERE name = 'General'
  AND tombstone = 0
  AND cat_group = (
    SELECT id FROM category_groups
    WHERE name = 'Perbelanjaan Biasa' AND tombstone = 0 LIMIT 1
  )
  AND NOT EXISTS (
    SELECT 1 FROM categories
    WHERE name = 'Perbelanjaan Lain' AND tombstone = 0
      AND cat_group = (
        SELECT id FROM category_groups
        WHERE name = 'Perbelanjaan Biasa' AND tombstone = 0 LIMIT 1
      )
  );

UPDATE categories
SET name = 'Bil & Utiliti'
WHERE name = 'Bills'
  AND tombstone = 0
  AND cat_group = (
    SELECT id FROM category_groups
    WHERE name = 'Perbelanjaan Biasa' AND tombstone = 0 LIMIT 1
  )
  AND NOT EXISTS (
    SELECT 1 FROM categories
    WHERE name = 'Bil & Utiliti' AND tombstone = 0
      AND cat_group = (
        SELECT id FROM category_groups
        WHERE name = 'Perbelanjaan Biasa' AND tombstone = 0 LIMIT 1
      )
  );

UPDATE categories
SET name = 'Bil Fleksibel'
WHERE name = 'Bills (Flexible)'
  AND tombstone = 0
  AND cat_group = (
    SELECT id FROM category_groups
    WHERE name = 'Perbelanjaan Biasa' AND tombstone = 0 LIMIT 1
  )
  AND NOT EXISTS (
    SELECT 1 FROM categories
    WHERE name = 'Bil Fleksibel' AND tombstone = 0
      AND cat_group = (
        SELECT id FROM category_groups
        WHERE name = 'Perbelanjaan Biasa' AND tombstone = 0 LIMIT 1
      )
  );

-- Rename the original default income categories.
UPDATE categories
SET name = 'Pendapatan Lain'
WHERE name = 'Income'
  AND tombstone = 0
  AND cat_group = (
    SELECT id FROM category_groups
    WHERE name = 'Pendapatan' AND tombstone = 0 LIMIT 1
  )
  AND NOT EXISTS (
    SELECT 1 FROM categories
    WHERE name = 'Pendapatan Lain' AND tombstone = 0
      AND cat_group = (
        SELECT id FROM category_groups
        WHERE name = 'Pendapatan' AND tombstone = 0 LIMIT 1
      )
  );

UPDATE categories
SET name = 'Baki Permulaan'
WHERE name = 'Starting Balances'
  AND tombstone = 0
  AND cat_group = (
    SELECT id FROM category_groups
    WHERE name = 'Pendapatan' AND tombstone = 0 LIMIT 1
  )
  AND NOT EXISTS (
    SELECT 1 FROM categories
    WHERE name = 'Baki Permulaan' AND tombstone = 0
      AND cat_group = (
        SELECT id FROM category_groups
        WHERE name = 'Pendapatan' AND tombstone = 0 LIMIT 1
      )
  );

-- Rename the original default savings category.
UPDATE categories
SET name = 'Simpanan'
WHERE name = 'Savings'
  AND tombstone = 0
  AND cat_group = (
    SELECT id FROM category_groups
    WHERE name = 'Pelaburan & Simpanan' AND tombstone = 0 LIMIT 1
  )
  AND NOT EXISTS (
    SELECT 1 FROM categories
    WHERE name = 'Simpanan' AND tombstone = 0
      AND cat_group = (
        SELECT id FROM category_groups
        WHERE name = 'Pelaburan & Simpanan' AND tombstone = 0 LIMIT 1
      )
  );

COMMIT;
