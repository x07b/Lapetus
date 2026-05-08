-- Create database
CREATE DATABASE IF NOT EXISTS lapetus;
USE lapetus;

-- Users table for admin authentication
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  email VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Blog posts table
CREATE TABLE blog_posts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  excerpt TEXT,
  content TEXT NOT NULL,
  image_url VARCHAR(255),
  status ENUM('Draft', 'Published') DEFAULT 'Draft',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Portfolio projects table
CREATE TABLE portfolio_projects (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  category ENUM('graphic-design', 'media-management', 'editing') NOT NULL,
  description TEXT,
  image_url VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Testimonials table
CREATE TABLE testimonials (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  company VARCHAR(100),
  rating INT NOT NULL CHECK (rating BETWEEN 1 AND 5),
  text TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Contact submissions table
CREATE TABLE contact_submissions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL,
  project_type ENUM('graphic-design', 'media-management', 'editing', 'other') NOT NULL,
  budget ENUM('less-than-1000', '1000-5000', '5000-10000', 'more-than-10000') NOT NULL,
  contact_method ENUM('email', 'phone') NOT NULL,
  message TEXT NOT NULL,
  status ENUM('New', 'Responded', 'Archived') DEFAULT 'New',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert default admin user (username: najd, password: admin123)
-- In a real application, you would hash the password
INSERT INTO users (username, password, email) 
VALUES ('najd', 'admin123', 'najd.benhmida@gmail.com');

-- Insert sample blog posts
INSERT INTO blog_posts (title, excerpt, content, status) VALUES
('Design Trends 2023', 'Exploring the latest design trends for the upcoming year.', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.', 'Published'),
('Optimizing Your Content Strategy', 'Tips and tricks for an effective content strategy.', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.', 'Published'),
('The Importance of Brand Consistency', 'Why maintaining brand consistency is crucial for your business.', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.', 'Draft');

-- Insert sample portfolio projects
INSERT INTO portfolio_projects (title, category, description) VALUES
('Brand Identity', 'graphic-design', 'Complete brand identity for a tech startup'),
('Social Media Campaign', 'media-management', 'Comprehensive social media strategy and content'),
('Product Photography', 'editing', 'Professional product photo editing and retouching'),
('Logo Design', 'graphic-design', 'Minimalist logo design for a luxury brand'),
('Content Calendar', 'media-management', 'Monthly content planning and scheduling'),
('Video Editing', 'editing', 'Short-form video editing for social media');

-- Insert sample testimonials
INSERT INTO testimonials (name, company, rating, text) VALUES
('John Smith', 'ABC Corp', 5, 'Lapetus delivered exceptional results for our brand. Their attention to detail and creative approach exceeded our expectations.'),
('Jane Doe', 'XYZ Inc', 5, 'Working with Lapetus was a game-changer for our social media presence. Their team is professional, responsive, and incredibly talented.'),
('Michael Johnson', '123 Studios', 4, 'The quality of work provided by Lapetus is outstanding. They truly understand our brand and consistently deliver high-quality content.');