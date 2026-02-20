-- Create categories table
CREATE TABLE IF NOT EXISTS categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    description TEXT,
    logo_url VARCHAR(500),
    is_active BOOLEAN DEFAULT TRUE,
    display_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert some default categories
INSERT IGNORE INTO categories (name, slug, description, display_order) VALUES
('CompTIA', 'comptia', 'The Computing Technology Industry Association (CompTIA) is a leading voice and advocate for the $5 trillion global information technology ecosystem.', 1),
('EC-Council', 'ec-council', 'International Council of E-Commerce Consultants, also known as EC-Council, is the world’s largest cybersecurity technical certification body.', 2),
('Nexera', 'nexera', 'Partnering with Nexera to deliver cutting-edge technology training and consulting.', 3),
('ISC2', 'isc2', 'The International Information System Security Certification Consortium, or ISC2, is a non-profit organization which specializes in training and certifications for cybersecurity professionals.', 4),
('ISACA', 'isaca', 'ISACA is an international professional association focused on IT governance.', 5),
('Training Services', 'training-services', 'Professional training services and general courses.', 6),
('Consulting Services', 'consulting-services', 'Expert consulting and auditing services for your organization.', 7);

-- Modify services table (MariaDB syntax fix: multiple ADD COLUMN without IF NOT EXISTS)
-- First check if the column exists in your app logic, or just run this once. 
-- Since IF NOT EXISTS is not supported for ADD COLUMN in older MariaDB/MySQL natively this way, we do it in a standard ALTER TABLE
ALTER TABLE services 
    ADD COLUMN category_id INT,
    ADD COLUMN difficulty VARCHAR(50) DEFAULT 'Beginner',
    ADD COLUMN overview TEXT,
    ADD COLUMN curriculum JSON,
    ADD COLUMN price_sgu DECIMAL(10,2),
    ADD COLUMN price_public DECIMAL(10,2),
    ADD COLUMN schedule_date VARCHAR(255),
    ADD COLUMN exam_date VARCHAR(255),
    ADD COLUMN registration_deadline VARCHAR(255),
    ADD COLUMN whatsapp_contact VARCHAR(50),
    ADD COLUMN email_contact VARCHAR(255);

-- Update existing services to have a category
UPDATE services SET category_id = (SELECT id FROM categories WHERE slug = 'training-services' LIMIT 1) WHERE category_id IS NULL;
