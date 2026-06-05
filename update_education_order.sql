-- SQL Command to add `display_order` column to the `education` table.
-- If you haven't added this column yet, you can run this command in your SQL client.

ALTER TABLE education ADD COLUMN display_order INT DEFAULT 0;

-- Optional: If you want to set initial sequential orders for existing rows
-- SET @order = 0;
-- UPDATE education SET display_order = (@order := @order + 1) ORDER BY created_at ASC;
