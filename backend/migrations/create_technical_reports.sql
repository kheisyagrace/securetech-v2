-- Create technical_reports table
CREATE TABLE IF NOT EXISTS `technical_reports` (
  `id` int NOT NULL AUTO_INCREMENT,
  `title` varchar(255) NOT NULL,
  `authors` json DEFAULT NULL,
  `year` int DEFAULT NULL,
  `abstract` text,
  `report_number` varchar(100) DEFAULT NULL,
  `institution` varchar(255) DEFAULT NULL,
  `url` varchar(500) DEFAULT NULL,
  `pdf_path` varchar(255) DEFAULT NULL,
  `description` text,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
