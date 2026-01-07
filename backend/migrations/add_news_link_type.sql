-- Add link_type and external_url columns to news_events table
ALTER TABLE news_events
ADD COLUMN link_type ENUM('inside', 'outside') DEFAULT 'inside' AFTER status,
ADD COLUMN external_url VARCHAR(500) NULL AFTER link_type;

-- Add index for better query performance
CREATE INDEX idx_link_type ON news_events(link_type);

-- Update existing records to have default link_type
UPDATE news_events SET link_type = 'inside' WHERE link_type IS NULL;
