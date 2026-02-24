-- ShopMart Database Schema
-- Run this SQL to create the database and tables

CREATE DATABASE IF NOT EXISTS shopmart;
USE shopmart;

-- Users table
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    is_admin BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Categories table
CREATE TABLE categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    slug VARCHAR(50) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Products table
CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    original_price DECIMAL(10,2),
    brand VARCHAR(100),
    category_id INT,
    image_url VARCHAR(500),
    stock_quantity INT DEFAULT 0,
    rating DECIMAL(3,2) DEFAULT 0.00,
    review_count INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
);

-- Orders table
CREATE TABLE orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    address VARCHAR(255) NOT NULL,
    city VARCHAR(100) NOT NULL,
    state VARCHAR(50) NOT NULL,
    zip_code VARCHAR(10) NOT NULL,
    subtotal DECIMAL(10,2) NOT NULL,
    shipping_cost DECIMAL(10,2) NOT NULL,
    tax_amount DECIMAL(10,2) NOT NULL,
    total_amount DECIMAL(10,2) NOT NULL,
    status ENUM('pending', 'processing', 'shipped', 'delivered', 'cancelled') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Order items table
CREATE TABLE order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    product_name VARCHAR(255) NOT NULL,
    product_price DECIMAL(10,2) NOT NULL,
    quantity INT NOT NULL,
    subtotal DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- Product retailers table
CREATE TABLE product_retailers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    product_id INT NOT NULL,
    retailer_name VARCHAR(100) NOT NULL,
    retailer_price DECIMAL(10,2) NOT NULL,
    retailer_url VARCHAR(500) NOT NULL,
    delivery_days INT DEFAULT 3,
    in_stock BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- Insert sample categories
INSERT INTO categories (name, slug) VALUES
('Electronics', 'electronics'),
('Clothing', 'clothing'),
('Home & Garden', 'home'),
('Sports', 'sports'),
('Books', 'books'),
('Beauty', 'beauty');

-- Insert sample admin user (password: admin123)
INSERT INTO users (first_name, last_name, email, password_hash, is_admin) VALUES
('Admin', 'User', 'admin@shopmart.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', TRUE);

-- Insert sample products
INSERT INTO products (name, description, price, original_price, brand, category_id, image_url, stock_quantity, rating, review_count) VALUES
('Apple iPhone 15 Pro', 'Latest iPhone with titanium design and A17 Pro chip', 999.99, 1099.99, 'Apple', 1, 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=400&fit=crop', 50, 4.8, 1542),
('Sony WH-1000XM5 Headphones', 'Industry-leading noise canceling wireless headphones', 349.99, 399.99, 'Sony', 1, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop', 30, 4.6, 892),
('Samsung 65" QLED TV', '4K Smart TV with Quantum Dot technology', 1299.99, 1499.99, 'Samsung', 1, 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=400&fit=crop', 15, 4.7, 234),
('Nike Air Max 270', 'Lifestyle sneakers with large Air unit in heel', 150.00, 180.00, 'Nike', 2, 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400&h=400&fit=crop', 75, 4.5, 1203),
('Levi 501 Original Jeans', 'Classic straight fit jeans', 89.99, 109.99, 'Levi', 2, 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop', 100, 4.3, 567),
('KitchenAid Stand Mixer', 'Professional 5-quart stand mixer with 10 speeds', 449.99, 499.99, 'KitchenAid', 3, 'https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=400&h=400&fit=crop', 25, 4.9, 2341),
('Dyson V15 Detect Vacuum', 'Cordless vacuum with laser dust detection', 749.99, 849.99, 'Dyson', 3, 'https://images.unsplash.com/photo-1600857062241-98e5dba7f214?w=400&h=400&fit=crop', 20, 4.6, 445),
('Wilson Evolution Basketball', 'Official size indoor basketball', 59.99, 69.99, 'Wilson', 4, 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400&h=400&fit=crop', 80, 4.4, 123);

-- Insert sample retailer data
INSERT INTO product_retailers (product_id, retailer_name, retailer_price, retailer_url, delivery_days, in_stock) VALUES
-- iPhone 15 Pro retailers
(1, 'Amazon', 999.99, 'https://amazon.com/s?k=Apple+iPhone+15+Pro', 2, TRUE),
(1, 'Best Buy', 999.99, 'https://bestbuy.com/site/searchpage.jsp?st=Apple+iPhone+15+Pro', 1, TRUE),
(1, 'Apple Store', 999.99, 'https://apple.com/iphone-15-pro', 3, TRUE),

-- Sony Headphones retailers
(2, 'Amazon', 349.99, 'https://amazon.com/s?k=Sony+WH-1000XM5+Headphones', 2, TRUE),
(2, 'Best Buy', 349.99, 'https://bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5+Headphones', 1, TRUE),
(2, 'B&H Photo', 339.99, 'https://bhphotovideo.com/c/search?Ntt=Sony+WH-1000XM5+Headphones', 3, TRUE),

-- Samsung TV retailers
(3, 'Amazon', 1299.99, 'https://amazon.com/s?k=Samsung+65+QLED+TV', 3, TRUE),
(3, 'Best Buy', 1299.99, 'https://bestbuy.com/site/searchpage.jsp?st=Samsung+65+QLED+TV', 2, TRUE),
(3, 'Walmart', 1279.99, 'https://walmart.com/search/?query=Samsung+65+QLED+TV', 4, TRUE),

-- Nike Shoes retailers
(4, 'Nike', 150.00, 'https://nike.com/w/air-max-270-shoes', 3, TRUE),
(4, 'Amazon', 139.99, 'https://amazon.com/s?k=Nike+Air+Max+270', 2, TRUE),
(4, 'Foot Locker', 150.00, 'https://footlocker.com/search?query=Nike+Air+Max+270', 4, FALSE);