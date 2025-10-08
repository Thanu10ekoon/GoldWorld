-- Run this script in MySQL Workbench (configured to use port 3307)

-- Create database and user
CREATE DATABASE IF NOT EXISTS goldworld CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE goldworld;

CREATE USER IF NOT EXISTS 'goldworld_app'@'%' IDENTIFIED BY 'secure_password';
GRANT ALL PRIVILEGES ON goldworld.* TO 'goldworld_app'@'%';
FLUSH PRIVILEGES;

-- Table: users
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('customer','admin') DEFAULT 'customer',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table: products
CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(160) NOT NULL,
  description VARCHAR(255),
  price DECIMAL(10,2) NOT NULL,
  image_url VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Table: orders
CREATE TABLE IF NOT EXISTS orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT NOT NULL,
  status ENUM('pending','processing','completed','cancelled') DEFAULT 'pending',
  total_price DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- Seed data
INSERT INTO users (name, email, password_hash, role)
VALUES
  ('Demo Customer', 'demo@goldworld.com', '$2a$10$B3Q2qYQgQki71RJKVQ1BMOMDT6vKrrO5gkP7FpC18JNpDutZCRa7e', 'customer')
ON DUPLICATE KEY UPDATE email = VALUES(email);
-- Password for demo user: Demo@123

INSERT INTO products (name, description, price, image_url)
VALUES
  ('Golden Necklace', '24k handcrafted necklace', 799.99, NULL),
  ('Royal Bracelet', 'Gold plated luxury bracelet', 249.50, NULL),
  ('Sunrise Earrings', 'Delicate studs with gem inlays', 129.00, NULL)
ON DUPLICATE KEY UPDATE price = VALUES(price);
