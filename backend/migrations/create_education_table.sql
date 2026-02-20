-- Create education table
CREATE TABLE IF NOT EXISTS education (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    description TEXT,
    program_type VARCHAR(100) NOT NULL,
    duration VARCHAR(100),
    level VARCHAR(50),
    instructor VARCHAR(255),
    url VARCHAR(500),
    is_active BOOLEAN DEFAULT TRUE,
    display_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_slug (slug),
    INDEX idx_program_type (program_type),
    INDEX idx_is_active (is_active),
    INDEX idx_display_order (display_order)
);

-- Insert sample education programs
INSERT INTO education (title, slug, description, program_type, duration, level, instructor, url, is_active, display_order) VALUES
('Advanced Ethical Hacking Bootcamp', 'advanced-ethical-hacking', 'An intensive, hands-on bootcamp covering advanced penetration testing techniques, exploit development, and post-exploitation strategies.', 'course', '12 Weeks', 'advanced', 'Kalpin Erlangga Silaen', 'https://example.com/course/1', TRUE, 1),
('Introduction to Cloud Security', 'intro-cloud-security', 'Foundational seminar covering cloud security principles, IAM, securing data at rest and in transit across leading public cloud providers.', 'seminar', '2 Days', 'beginner', 'Dr. Charles Lim', '', TRUE, 2),
('Certified Secure Software Engineer Preparation', 'csse-prep-workshop', 'Targeted workshop aimed at preparing participants for the CSSE exam with practical secure coding exercises in various languages.', 'workshop', '5 Days', 'intermediate', 'Dr. Eka Budiarto', 'https://example.com/workshop/1', TRUE, 3);
