-- Update categories table to add show_experts toggle (default true)
ALTER TABLE `categories` 
ADD COLUMN `show_experts` BOOLEAN DEFAULT TRUE AFTER `description`;

-- Create service_experts table
CREATE TABLE IF NOT EXISTS `service_experts` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `category_id` INT NOT NULL,
  `name` VARCHAR(255) NOT NULL,
  `role` VARCHAR(255) NOT NULL,
  `image_url` VARCHAR(255),
  `linkedin_url` VARCHAR(255),
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`category_id`) REFERENCES `categories`(`id`) ON DELETE CASCADE
);
