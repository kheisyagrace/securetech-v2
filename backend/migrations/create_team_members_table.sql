-- Create team_members table
CREATE TABLE IF NOT EXISTS team_members (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    role VARCHAR(100) NOT NULL,
    specialization JSON,
    bio TEXT,
    email VARCHAR(255),
    photo_url VARCHAR(500),
    display_order INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_slug (slug),
    INDEX idx_role (role),
    INDEX idx_is_active (is_active),
    INDEX idx_display_order (display_order)
);

-- Insert existing team members from mockData
INSERT INTO team_members (name, slug, role, specialization, bio, email, photo_url, display_order, is_active) VALUES
('Dr. Ir. Charles Lim, Msc., Bsc., CSAP, Security+, CySA+, CND, CCSE, CTIA, CHFI, EDRP, ECSA, ECSP, ECIH, CEH, CEI', 'charles-lim', 'Principal Investigator', '["Machine Learning", "Computer Vision"]', 'Dr. Chen leads our AI research division with a focus on efficient neural architectures.', 's.chen@research.edu', '/images/honeypot.png', 1, TRUE),
('Kalpin Erlangga Silaen, S.Si., M.Kom., CISSP, CEH, ECIH, ECSA, CHFI', 'kalpin-silaen', 'Principal Investigator', '["Machine Learning", "Computer Vision"]', 'Dr. Chen leads our AI research division with a focus on efficient neural architectures.', 's.chen@research.edu', '/images/honeypot.png', 2, TRUE),
('Dr. Eka Budiarto, S.T., M.Sc.', 'eka-budiarto', 'Principal Investigator', '["Machine Learning", "Computer Vision"]', 'Dr. Chen leads our AI research division with a focus on efficient neural architectures.', 's.chen@research.edu', '/images/honeypot.png', 3, TRUE),
('Moch Irfa Igfirli', 'irfa-igfirli', 'Researcher Assistant', '["Edge Computing", "Model Optimization"]', 'Dr. Park specializes in optimizing machine learning models for deployment on edge devices.', 'm.park@research.edu', '/images/honeypot.png', 4, TRUE),
('Dendi Risman Saputra', 'dendi-risman', 'Researcher Assistant', '["Edge Computing", "Model Optimization"]', 'Dr. Park specializes in optimizing machine learning models for deployment on edge devices.', 'm.park@research.edu', '/images/honeypot.png', 5, TRUE),
('Jundi Al hafidz', 'jundi-al-hafidz', 'Researcher Assistant', '["Edge Computing", "Model Optimization"]', 'Dr. Park specializes in optimizing machine learning models for deployment on edge devices.', 'm.park@research.edu', '/images/honeypot.png', 6, TRUE),
('Brilian Adi Saputra', 'brilian-adi', 'Researcher Assistant', '["Edge Computing", "Model Optimization"]', 'Dr. Park specializes in optimizing machine learning models for deployment on edge devices.', 'm.park@research.edu', '/images/honeypot.png', 7, TRUE),
('Andi Parada', 'andi-parada', 'Researcher Assistant', '["Edge Computing", "Model Optimization"]', 'Dr. Park specializes in optimizing machine learning models for deployment on edge devices.', 'm.park@research.edu', '/images/honeypot.png', 8, TRUE),
('Ardhi Atmaja Karo Karo', 'ardi-atmaja-karo-karo', 'Researcher Assistant', '["Edge Computing", "Model Optimization"]', 'Dr. Park specializes in optimizing machine learning models for deployment on edge devices.', 'm.park@research.edu', '/images/honeypot.png', 9, TRUE),
('Mariano Tendean', 'mariano-tendean', 'Researcher Assistant', '["Edge Computing", "Model Optimization"]', 'Dr. Park specializes in optimizing machine learning models for deployment on edge devices.', 'm.park@research.edu', '/images/honeypot.png', 10, TRUE);
