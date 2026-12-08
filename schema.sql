CREATE DATABASE IF NOT EXISTS db_geekverse;

USE db_geekverse;

CREATE TABLE IF NOT EXISTS hqs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(150) NOT NULL,
    autor VARCHAR(100) NOT NULL,
    editora VARCHAR(100) NOT NULL,
    imagem_url TEXT NOT NULL,
    preco DECIMAL(10,2) NOT NULL
);

INSERT INTO hqs (titulo, autor, editora, imagem_url, preco)
VALUES
(
    'Homem-Aranha',
    'Stan Lee',
    'Marvel',
    'https://i.pinimg.com/736x/ac/9e/77/ac9e77fea193fff5670b2399c7e73a4e.jpg',
    39.90
),
(
    'Batman',
    'Bob Kane',
    'DC Comics',
    'https://i.pinimg.com/1200x/15/93/dc/1593dc2d653e3427ac71b42e0e880896.jpg',
    45.90
),
(
    'Superman',
    'Jerry Siegel',
    'DC Comics',
    'https://i.pinimg.com/1200x/1f/5e/6d/1f5e6db44aa0abd86664ed083f15982c.jpg',
    42.90
);

SELECT * FROM hqs;

