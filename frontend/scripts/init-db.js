require('dotenv').config({ path: '.env.local' });
const mysql = require('mysql2/promise');

const schema = `
CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\`;
USE \`${process.env.DB_NAME}\`;

CREATE TABLE IF NOT EXISTS properties (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) NOT NULL UNIQUE,
  type ENUM('off-plan', 'resale') DEFAULT 'off-plan',
  category VARCHAR(100),
  description TEXT,
  price VARCHAR(100),
  bedrooms VARCHAR(20),
  bathrooms VARCHAR(20),
  area VARCHAR(50),
  location VARCHAR(255),
  status VARCHAR(50),
  roi VARCHAR(50),
  images JSON,
  featured BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS leads (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255),
  phone VARCHAR(50),
  email VARCHAR(255),
  message TEXT,
  property_id INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (property_id) REFERENCES properties(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS settings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  \`key\` VARCHAR(100) UNIQUE,
  \`value\` TEXT
);
`;

async function init() {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
    });

    console.log('Connected to MySQL');
    
    const commands = schema.split(';').filter(cmd => cmd.trim());
    for (const cmd of commands) {
      await connection.query(cmd);
    }
    
    console.log('Database and Tables initialized successfully');
    await connection.end();
  } catch (error) {
    console.error('Error:', error);
  }
}

init();
