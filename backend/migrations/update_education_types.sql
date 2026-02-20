-- Update existing education records to appropriate new types if any exist
UPDATE education SET program_type = 'Bachelor' WHERE program_type IN ('course', 'workshop');
UPDATE education SET program_type = 'Master' WHERE program_type IN ('certification', 'seminar');
