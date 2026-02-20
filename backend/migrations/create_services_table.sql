-- Create services table
CREATE TABLE IF NOT EXISTS services (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    description TEXT,
    icon VARCHAR(100) DEFAULT 'Briefcase',
    category VARCHAR(100),
    features JSON,
    is_active BOOLEAN DEFAULT TRUE,
    display_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_slug (slug),
    INDEX idx_category (category),
    INDEX idx_is_active (is_active),
    INDEX idx_display_order (display_order)
);

-- Insert sample services
INSERT INTO services (title, slug, description, category, icon, features, is_active, display_order) VALUES
('Secure Network Architecture Consulting', 'secure-network-architecture', 'Comprehensive design and evaluation of enterprise network architectures to ensure robust security posture against modern cyber threats.', 'consulting', 'Network', '["Zero Trust Strategy", "Network Segmentation", "Firewall Rules Review", "Cloud Security Integration"]', TRUE, 1),
('Vulnerability Assessment and Penetration Testing', 'vapt', 'Systematic review of security weaknesses in systems, applications, and network infrastructure including simulated cyber attacks.', 'assessment', 'ShieldAlert', '["Web App Pen Testing", "Network Pen Testing", "Mobile App Testing", "Compliance Reporting (PCI-DSS)"]', TRUE, 2),
('Cybersecurity Awareness Training', 'cybersecurity-awareness-training', 'Interactive training programs designed to educate employees on recognizing and preventing phishing, social engineering, and internal threats.', 'training', 'Users', '["Phishing Simulations", "Safe Browsing Habits", "Data Handling Policies", "Custom Content"]', TRUE, 3);
