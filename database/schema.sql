SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS synthub
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE synthub;

DROP TABLE IF EXISTS synthuri;
DROP TABLE IF EXISTS categorii;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  parola_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categorii (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE synthuri (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  categorie_id INT UNSIGNED NULL,
  title VARCHAR(100) NOT NULL,
  owned BOOLEAN NOT NULL DEFAULT FALSE,
  synthesis_type ENUM('analog', 'digital', 'modular', 'hybrid', 'fm', 'groovebox') NOT NULL DEFAULT 'analog',
  brand VARCHAR(100) NULL,
  price DECIMAL(10, 2) NULL,
  polyphony VARCHAR(100) NULL,
  year INT NULL,
  image VARCHAR(500) NULL,
  youtubeId VARCHAR(100) NULL,
  description TEXT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_synthuri_user
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_synthuri_categorie
    FOREIGN KEY (categorie_id) REFERENCES categorii (id) ON DELETE SET NULL,
  INDEX idx_synthuri_user (user_id)
);

-- Date inițiale: categorii
INSERT INTO categorii (nume) VALUES
  ('Studio'),
  ('Live / Scenă'),
  ('Eurorack'),
  ('Portabil');

-- Utilizatori demo, parola pentru amândoi: parola123 (hash bcrypt, cost 10)
INSERT INTO users (id, nume, email, parola_hash) VALUES
  (1, 'Ana Demo', 'ana@synthub.local', '$2b$10$HFA5AEE1YiIQ3gqqta6b9.yxY9arLAxWj9EVfMuje3PeDMuipcoEC'),
  (2, 'Bogdan Demo', 'bogdan@synthub.local', '$2b$10$HFA5AEE1YiIQ3gqqta6b9.yxY9arLAxWj9EVfMuje3PeDMuipcoEC'),
  (3, 'Ștefan Istrate', 'istratestefan752@gmail.com', '$2b$10$HFA5AEE1YiIQ3gqqta6b9.yxY9arLAxWj9EVfMuje3PeDMuipcoEC');

-- Elemente diferite pentru fiecare utilizator, ca separarea datelor să se vadă
INSERT INTO synthuri (user_id, categorie_id, title, owned, synthesis_type, brand, price, polyphony, year, description) VALUES
  (1, 1, 'Moog Subsequent 37', TRUE, 'analog', 'Moog Music', 1899, '2 voci (Parafonic)', 2017, 'Sintetizator analogic cu filtru ladder clasic și 37 de clape.'),
  (1, 2, 'Korg Minilogue xd', FALSE, 'analog', 'Korg', 649, '4 voci (Polifonic)', 2019, 'Polisintetizator analogic cu motor digital multi-engine și efecte stereo.'),
  (1, 1, 'Sequential Prophet-6', TRUE, 'analog', 'Sequential', 3499, '6 voci (Polifonic)', 2015, 'Arhitectură complet analogică discretă inspirată de Prophet-5.'),
  (1, 4, 'Roland JU-06A', TRUE, 'digital', 'Roland', 399, '4 voci (Polifonic)', 2019, 'Recreează sunetul Juno-60 și Juno-106 într-un format compact.'),
  (2, 3, 'Make Noise 0-Coast', FALSE, 'modular', 'Make Noise', 529, 'Monofonic', 2016, 'Sintetizator semi-modular care combină sinteza East Coast și West Coast.'),
  (2, 2, 'Elektron Digitakt II', FALSE, 'groovebox', 'Elektron', 999, '16 piste stereo', 2024, 'Sampler și sequencer stereo pentru performanță live și studio.'),
  (2, NULL, 'Arturia PolyBrute 12', FALSE, 'hybrid', 'Arturia', 3999, '12 voci (Polifonic)', 2024, 'Sintetizator polifonic expresiv cu claviatură FullTouch MPE.');