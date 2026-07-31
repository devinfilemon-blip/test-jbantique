-- Run this on the Hostinger (live) MySQL database in phpMyAdmin.
-- Fixes: "Store temporarily unavailable" after deploying product slug URLs.

-- 1) Add slug column (skip this line if column already exists)
ALTER TABLE `product` ADD COLUMN `slug` VARCHAR(191) NULL;

-- 2) Backfill slugs from product names (MySQL 8+)
UPDATE `product`
SET `slug` = LOWER(
  TRIM(BOTH '-' FROM
    REGEXP_REPLACE(
      REGEXP_REPLACE(
        REGEXP_REPLACE(`name`, '[^a-zA-Z0-9[:space:]-]', ''),
        '[[:space:]]+',
        '-'
      ),
      '-+',
      '-'
    )
  )
)
WHERE `slug` IS NULL OR `slug` = '';

-- 3) Fallback for empty names
UPDATE `product`
SET `slug` = CONCAT('product-', REPLACE(`id`, '-', ''))
WHERE `slug` IS NULL OR `slug` = '';

-- 4) Make duplicate slugs unique by appending a short id suffix
UPDATE `product` p
JOIN (
  SELECT `slug`
  FROM `product`
  WHERE `slug` IS NOT NULL AND `slug` <> ''
  GROUP BY `slug`
  HAVING COUNT(*) > 1
) d ON d.`slug` = p.`slug`
SET p.`slug` = CONCAT(p.`slug`, '-', LEFT(REPLACE(p.`id`, '-', ''), 8));

-- 5) Add unique index (skip if it already exists)
CREATE UNIQUE INDEX `product_slug_key` ON `product`(`slug`);
