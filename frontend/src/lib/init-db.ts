import pool from './db';

const schema = `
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

export async function initDb() {
  try {
    const commands = schema.split(';').filter(cmd => cmd.trim());
    for (const cmd of commands) {
      await pool.query(cmd);
    }
    console.log('Database initialized successfully');
  } catch (error) {
    console.error('Error initializing database:', error);
  }
}
