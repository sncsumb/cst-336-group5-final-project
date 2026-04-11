SET NAMES utf8;
SET time_zone = '+00:00';
SET foreign_key_checks = 0;
SET sql_mode = 'NO_AUTO_VALUE_ON_ZERO';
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

DROP TABLE IF EXISTS `user_recipes`;
CREATE TABLE `user_recipes` (
`recipeId` mediumint(9) NOT NULL AUTO_INCREMENT,
`recipeName` varchar(200) COLLATE utf8_unicode_ci NOT NULL,
`userId` smallint(6) NOT NULL,
`ingredients` json NOT NULL,
`instructions` json NOT NULL,
`dateCreated` DATETIME DEFAULT CURRENT_TIMESTAMP,
PRIMARY KEY (`recipeId`),
CONSTRAINT fk_name FOREIGN KEY (userId) 
REFERENCES users(id)
ON DELETE CASCADE
) ENGINE=MyISAM DEFAULT CHARSET=utf8 COLLATE=utf8_unicode_ci;
INSERT INTO `user_recipes` (`recipeId`, `recipeName`, `userId`, `ingredients`, `instructions`, `image`) VALUES
(1, 'recipe1', 1, '[{"measurement": 2, "units": "oz", "ingredient": "chicken"}]', '["rub chicken with salt", "sear the chicken"]'),
(2, 'recipe2', 1, '[{"measurement": 2, "units": "oz", "ingredient": "chicken"},{"measurement": 3, "units": "tbsp", "ingredient": "soy sauce"}]', '["rub chicken with salt", "sear the chicken"]'),
(3, 'recipe3', 2, '[{"measurement": 2, "units": "", "ingredient": "eggs"}]', '["scramble the eggs", "add salt and pepper"]');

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
)