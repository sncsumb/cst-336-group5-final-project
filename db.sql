-- DATABASE FOR USERS, USER RECIPES, AND USER REVIEWS
-- IF YOU NEED ANYTHING TO BE CHANGE, LET THE TEAM KNOW
-- DO NOT EDIT WITHOUT LETTING OTHER TEAMMATES KNOW
SET NAMES utf8;
SET time_zone = '+00:00';
SET foreign_key_checks = 0;
SET sql_mode = 'NO_AUTO_VALUE_ON_ZERO';
-- USERS TABLE
DROP TABLE IF EXISTS `users`;
CREATE TABLE `users` (
`userId` mediumint(9) NOT NULL AUTO_INCREMENT,
`firstName` varchar(25) COLLATE utf8_unicode_ci NOT NULL,
`lastName` varchar(25) COLLATE utf8_unicode_ci NOT NULL,
`userName` varchar(25) COLLATE utf8_unicode_ci NOT NULL,
PRIMARY KEY (`userId`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8 COLLATE=utf8_unicode_ci;
INSERT INTO `users` (`userId`, `firstName`, `lastName`, `userName`) VALUES
(1, 'Cat', 'Meow', 'the_cat_cooks'),
(2, 'Neko', 'Nyaa', 'neko_ocha');
-- USER RECIPES TABLE
DROP TABLE IF EXISTS `user_recipes`;
CREATE TABLE `user_recipes` (
`recipeId` mediumint(9) NOT NULL AUTO_INCREMENT,
`recipeName` varchar(200) COLLATE utf8_unicode_ci NOT NULL,
`userId` smallint(6) NOT NULL,
`description` varchar(200) COLLATE utf8_unicode_ci,
`ingredients` json NOT NULL,
`instructions` json NOT NULL,
`image` varchar(500) NOT NULL,
`area` varchar(100) COLLATE utf8_unicode_ci NOT NULL,
`category` varchar(100) COLLATE utf8_unicode_ci NOT NULL,
`type` varchar(100) COLLATE utf8_unicode_ci NOT NULL,
`dateCreated` DATETIME DEFAULT CURRENT_TIMESTAMP,
PRIMARY KEY (`recipeId`),
CONSTRAINT fk_name FOREIGN KEY (userId) 
REFERENCES users(id)
ON DELETE CASCADE
) ENGINE=MyISAM DEFAULT CHARSET=utf8 COLLATE=utf8_unicode_ci;
INSERT INTO `user_recipes` (`recipeId`, `recipeName`, `userId`, `description`, `ingredients`, `instructions`, `image`, `area`, `category`, `type`) VALUES
(1, 'recipe1', 3, 'a quick easy meal', '[{"measurement": 2, "units": "oz", "ingredient": "chicken"}]', 
    '["rub chicken with salt", "sear the chicken"]',
    'https://images.unsplash.com/photo-1633436375795-12b3b339712f?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    'turkish','chicken','lunch'),
(2, 'recipe2', 3, 'a quick easy meal', '[{"measurement": 2, "units": "oz", "ingredient": "chicken"},{"measurement": 3, 
    "units": "tbsp", "ingredient": "soy sauce"}]', 
    '["rub chicken with salt", "sear the chicken"]',
    'https://images.unsplash.com/photo-1674315604997-bc5fcaa1ac32?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    'turkish','chicken','lunch'),
(3, 'recipe3', 4, 'a quick easy meal', '[{"measurement": 2, 
    "units": "", "ingredient": "eggs"}]', 
    '["scramble the eggs", "add salt and pepper"]',
    'https://images.unsplash.com/photo-1633436375795-12b3b339712f?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    'turkish','chicken','lunch'),
(4, 'recipe4', 3, 'a quick easy meal', '[{"measurement": 2, 
    "units": "", "ingredient": "eggs"}]', 
    '["scramble the eggs", "add salt and pepper"]',
    'https://images.unsplash.com/photo-1567529854970-ce2c4207e242?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    'turkish','chicken','lunch'),
(5, 'recipe5', 4, 'a quick easy meal', '[{"measurement": 2, 
    "units": "", "ingredient": "eggs"}]', 
    '["scramble the eggs", "add salt and pepper"]',
    'https://images.unsplash.com/photo-1633436375795-12b3b339712f?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    'turkish','chicken','lunch'),
(6, 'recipe6', 4, 'a quick easy meal', '[{"measurement": 2, 
    "units": "", "ingredient": "eggs"}]', 
    '["scramble the eggs", "add salt and pepper"]',
    'https://images.unsplash.com/photo-1633436375795-12b3b339712f?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    'turkish','chicken','lunch'),
(7, 'recipe7', 3, 'a quick easy meal', '[{"measurement": 2, 
    "units": "", "ingredient": "eggs"}]', 
    '["scramble the eggs", "add salt and pepper"]',
    'https://images.unsplash.com/photo-1674315605007-8cc99e05c4c3?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    'turkish','chicken','lunch');
-- USER REVIEWS TABLE
DROP TABLE IF EXISTS `user_reviews`;
CREATE TABLE `user_reviews` (
    `reviewId` mediumint(9) NOT NULL AUTO_INCREMENT,
    `userId` smallint(6) NOT NULL,
    `recipeId` smallint(6) NOT NULL,
    `comment` varchar(500) COLLATE utf8_unicode_ci NOT NULL,
    `rating` smallint(6) NOT NULL,
    PRIMARY KEY (`reviewId`),
    CONSTRAINT fk_name FOREIGN KEY (userId) 
    REFERENCES users(id)
    ON DELETE CASCADE
);

-- Add Pasword and email columns to the users table.
ALTER TABLE `users` 
ADD COLUMN `email` VARCHAR(100) NOT NULL,
ADD COLUMN `password` VARCHAR(255) NOT NULL;

-- First, remove the problematic table if it exists
DROP TABLE IF EXISTS `user_reviews`;

-- Re-create it with the correct reference to userId
CREATE TABLE `user_reviews` (
    `reviewId` mediumint(9) NOT NULL AUTO_INCREMENT,
    `userId` mediumint(9) NOT NULL,
    `recipeId` mediumint(9) NOT NULL,
    `comment` varchar(500) COLLATE utf8_unicode_ci NOT NULL,
    `rating` smallint(6) NOT NULL,
    `dateCreated` DATETIME DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`reviewId`),
    CONSTRAINT fk_review_user FOREIGN KEY (userId) REFERENCES users(userId) ON DELETE CASCADE,
    CONSTRAINT fk_review_recipe FOREIGN KEY (recipeId) REFERENCES user_recipes(recipeId) ON DELETE CASCADE
) ENGINE=MyISAM DEFAULT CHARSET=utf8 COLLATE=utf8_unicode_ci;