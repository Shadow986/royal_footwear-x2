-- Insert sample data
INSERT INTO products (name, description, price, image_url, category, subcategory, sizes, colors, stock, featured) VALUES
('Royal Classic Leather Shoes', 'Premium leather dress shoes perfect for formal occasions', 299.99, 'https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', 'shoes', 'dress', ARRAY['7','8','9','10','11','12'], ARRAY['Black','Brown','Tan'], 50, true),
('Urban Sneaker Collection', 'Comfortable and stylish sneakers for everyday wear', 159.99, 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', 'shoes', 'sneakers', ARRAY['6','7','8','9','10','11','12'], ARRAY['White','Black','Gray','Navy'], 75, true),
('Premium Cotton T-Shirt', 'Soft, comfortable cotton t-shirt with modern fit', 49.99, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', 'clothing', 'shirts', ARRAY['XS','S','M','L','XL','XXL'], ARRAY['White','Black','Navy','Gray'], 100, true),
('Designer Jacket', 'Stylish jacket perfect for any season', 199.99, 'https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', 'clothing', 'jackets', ARRAY['S','M','L','XL','XXL'], ARRAY['Black','Navy','Brown'], 30, true),
('Athletic Running Shoes', 'High-performance running shoes for athletes', 189.99, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', 'shoes', 'athletic', ARRAY['6','7','8','9','10','11','12'], ARRAY['White','Black','Red','Blue'], 60, false),
('Casual Denim Jeans', 'Classic fit denim jeans for everyday comfort', 89.99, 'https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', 'clothing', 'pants', ARRAY['28','30','32','34','36','38'], ARRAY['Blue','Black','Gray'], 80, false);

-- Insert sample categories
INSERT INTO categories (name, slug, description) VALUES
('Shoes', 'shoes', 'Premium footwear collection'),
('Clothing', 'clothing', 'Fashion clothing and apparel'),
('Dress Shoes', 'dress-shoes', 'Formal dress shoes'),
('Sneakers', 'sneakers', 'Casual and athletic sneakers'),
('Shirts', 'shirts', 'T-shirts and dress shirts'),
('Jackets', 'jackets', 'Jackets and outerwear');
