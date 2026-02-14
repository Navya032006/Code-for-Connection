-- Create Database
CREATE DATABASE IF NOT EXISTS lost_found_db;
USE lost_found_db;

-- Lost Items Table
CREATE TABLE IF NOT EXISTS lost_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    item_type VARCHAR(100) NOT NULL,
    color VARCHAR(50) NOT NULL,
    location VARCHAR(255) NOT NULL,
    date_lost DATE NOT NULL,
    description TEXT NOT NULL,
    image_path VARCHAR(255) NOT NULL,
    status ENUM('pending', 'returned', 'archived') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Found Items Table
CREATE TABLE IF NOT EXISTS found_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    item_type VARCHAR(100) NOT NULL,
    color VARCHAR(50) NOT NULL,
    location VARCHAR(255) NOT NULL,
    date_found DATE NOT NULL,
    description TEXT NOT NULL,
    image_path VARCHAR(255) NOT NULL,
    status ENUM('pending', 'returned', 'archived') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Connections Table (tracks connection requests between users)
CREATE TABLE IF NOT EXISTS connections (
    id INT AUTO_INCREMENT PRIMARY KEY,
    item_type ENUM('lost', 'found') NOT NULL,
    item_id INT NOT NULL,
    match_id INT NOT NULL,
    message TEXT NOT NULL,
    status ENUM('pending', 'accepted', 'rejected') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Messages Table (stores conversation messages)
CREATE TABLE IF NOT EXISTS messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    connection_id INT NOT NULL,
    sender_type ENUM('lost_owner', 'found_owner') NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (connection_id) REFERENCES connections(id) ON DELETE CASCADE
);