USE menuhub;

-- CATEGORIAS
INSERT INTO categories (name, description) VALUES
('Hambúrgueres', 'Hambúrgueres artesanais'),
('Porções', 'Porções e acompanhamentos'),
('Bebidas', 'Bebidas geladas'),
('Sobremesas', 'Doces e sobremesas');

-- INGREDIENTES
INSERT INTO ingredients (name) VALUES
('Pão brioche'),
('Carne bovina'),
('Queijo cheddar'),
('Alface'),
('Tomate'),
('Bacon'),
('Batata'),
('Chocolate');

-- PRODUTOS
INSERT INTO products
(category_id, name, description, price, is_available)
VALUES
(1, 'Classic Burger', 'Pão brioche, carne e queijo cheddar', 25.90, TRUE),
(1, 'Bacon Burger', 'Hambúrguer artesanal com bacon', 31.90, TRUE),
(2, 'Batata Frita', 'Porção de batatas fritas', 18.00, TRUE),
(3, 'Refrigerante Lata', 'Refrigerante de 350ml', 7.00, TRUE),
(4, 'Brownie', 'Brownie de chocolate', 12.00, TRUE);

-- RELACIONAMENTO: PRODUTOS E INGREDIENTES
INSERT INTO product_ingredients
(product_id, ingredient_id)
VALUES
(1, 1), (1, 2), (1, 3), (1, 4), (1, 5),
(2, 1), (2, 2), (2, 3), (2, 6),
(3, 7),
(5, 8);

-- ADICIONAIS
INSERT INTO additions (name, price) VALUES
('Bacon extra', 5.00),
('Queijo cheddar extra', 4.00),
('Molho especial', 2.50),
('Cebola caramelizada', 3.50);

-- RELACIONAMENTO: PRODUTOS E ADICIONAIS
INSERT INTO product_additions
(product_id, addition_id)
VALUES
(1, 1), (1, 2), (1, 3), (1, 4),
(2, 2), (2, 3),
(3, 3);
