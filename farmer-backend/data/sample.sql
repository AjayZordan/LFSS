
USE farmerdb;

CREATE TABLE IF NOT EXISTS crops (
  id INT AUTO_INCREMENT PRIMARY KEY,
  season VARCHAR(20),
  city VARCHAR(50),
  soil_type VARCHAR(50),
  crop VARCHAR(100)
);

-- Sample data
INSERT INTO crops (season, city, soil_type, crop) VALUES
('summer', 'chennai', 'red', 'Rice'),
('winter', 'delhi', 'black', 'Wheat'),
('rainy', 'mumbai', 'alluvial', 'Sugarcane');
