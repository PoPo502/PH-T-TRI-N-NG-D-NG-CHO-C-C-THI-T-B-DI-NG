UPDATE store_products SET image_url = 'https://ui-avatars.com/api/?name=' || replace(ingredient_name, ' ', '+') || '&background=random&color=fff&size=500';
