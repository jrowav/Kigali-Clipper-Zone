-- Kigali Clipper Zone Salon - Complete Database Schema
-- Includes public + admin tables

CREATE DATABASE IF NOT EXISTS kigali_clipper_zone;
USE kigali_clipper_zone;

-- =============================================
-- Table: services
-- =============================================
CREATE TABLE IF NOT EXISTS services (
  id INT AUTO_INCREMENT PRIMARY KEY,
  service_name VARCHAR(100) NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  category VARCHAR(50) DEFAULT NULL,
  duration INT DEFAULT 30,
  is_active TINYINT(1) DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================
-- Table: barbers
-- =============================================
CREATE TABLE IF NOT EXISTS barbers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  barber_name VARCHAR(100) NOT NULL,
  specialty VARCHAR(200) DEFAULT NULL,
  is_active TINYINT(1) DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================
-- Table: appointments
-- =============================================
CREATE TABLE IF NOT EXISTS appointments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(100) NOT NULL,
  phone_number VARCHAR(20) NOT NULL,
  email VARCHAR(100) DEFAULT NULL,
  service VARCHAR(100) NOT NULL,
  preferred_barber VARCHAR(100) DEFAULT NULL,
  appointment_date DATE NOT NULL,
  appointment_time TIME NOT NULL,
  notes TEXT DEFAULT NULL,
  status ENUM('pending', 'confirmed', 'completed', 'cancelled') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================
-- Table: testimonials
-- =============================================
CREATE TABLE IF NOT EXISTS testimonials (
  id INT AUTO_INCREMENT PRIMARY KEY,
  customer_name VARCHAR(100) NOT NULL,
  review TEXT NOT NULL,
  rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
  is_visible TINYINT(1) DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================
-- Table: admin_users (Admin Dashboard)
-- =============================================
CREATE TABLE IF NOT EXISTS admin_users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  email VARCHAR(100) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('admin', 'superadmin') DEFAULT 'admin',
  is_active TINYINT(1) DEFAULT 1,
  last_login TIMESTAMP NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================
-- Table: settings (Business Configuration)
-- =============================================
CREATE TABLE IF NOT EXISTS settings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  setting_key VARCHAR(100) NOT NULL UNIQUE,
  setting_value TEXT NOT NULL,
  description VARCHAR(255) DEFAULT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================
-- Seed Data: Services
-- =============================================
INSERT IGNORE INTO services (id, service_name, description, price, category, duration) VALUES
(1, 'Classic Haircut', 'Professional classic haircut tailored to your style', 8000.00, 'Haircut', 30),
(2, 'Fade Haircut', 'Crisp fade haircut - skin, low, mid, or high fade', 10000.00, 'Haircut', 45),
(3, 'Beard Trim', 'Expert beard shaping and trimming', 6000.00, 'Grooming', 20),
(4, 'Hair Styling', 'Modern hair styling with premium products', 8000.00, 'Styling', 30),
(5, 'Hair Coloring', 'Professional hair coloring services', 25000.00, 'Coloring', 60),
(6, 'Kids Haircut', 'Friendly haircut for children under 12', 5000.00, 'Haircut', 20),
(7, 'VIP Grooming Package', 'Complete grooming: haircut + beard + facial + hot towel', 25000.00, 'Package', 90),
(8, 'Hair Wash & Treatment', 'Premium wash, conditioning, and scalp treatment', 12000.00, 'Treatment', 30);

-- =============================================
-- Seed Data: Barbers
-- =============================================
INSERT IGNORE INTO barbers (id, barber_name, specialty) VALUES
(1, 'Barber Jean', 'Classic Cuts & Fades'),
(2, 'Barber Patrick', 'Beard Grooming & Styling'),
(3, 'Barber Eric', 'Hair Coloring & Modern Styles'),
(4, 'Barber David', 'VIP Packages & Hot Shaves');

-- =============================================
-- Seed Data: Testimonials
-- =============================================
INSERT IGNORE INTO testimonials (id, customer_name, review, rating) VALUES
(1, 'Jean Paul', 'Best barber in Kigali! The fade was perfect and the service was exceptional.', 5),
(2, 'Alice M.', 'My son loves his new haircut. The staff is very friendly and professional.', 4),
(3, 'Patrick K.', 'VIP grooming package was incredible. Hot towel shave is a must-try!', 5),
(4, 'Samuel N.', 'Great atmosphere and skilled barbers. My go-to spot in Kigali.', 4),
(5, 'David R.', 'Professional service, clean environment, and affordable prices. Highly recommend.', 5);

-- =============================================
-- Seed Data: Default Admin User
-- Username: KCZ | Password: wamunigga1 (bcrypt hash)
-- =============================================
INSERT IGNORE INTO admin_users (id, username, email, password_hash, role) VALUES
(1, 'KCZ', 'admin@kigaliclipperzone.com', '$2b$12$SWPsLZg4Uq7gtQOOyZbQU.LdImmuveLIG26sBlo9Jsh4rAllxcZem', 'superadmin');

-- =============================================
-- Seed Data: Default Settings
-- =============================================
INSERT IGNORE INTO settings (setting_key, setting_value, description) VALUES
('business_name', 'Kigali Clipper Zone Salon', 'Business name displayed across the site'),
('business_phone', '+250 788 295 833', 'Primary business phone number'),
('business_whatsapp', '+250788295833', 'WhatsApp number (without + and spaces)'),
('business_email', 'info@kigaliclipperzone.com', 'Business email address'),
('business_address', 'La Bonne Adresse, KN 2 Roundabout, Kigali, Rwanda', 'Physical business address'),
('business_hours', 'Open Daily · 7:00 AM – 11:00 PM', 'Business operating hours');
