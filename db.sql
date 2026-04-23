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
-- Add Pasword and email columns to the users table.
ALTER TABLE `users` 
ADD COLUMN `email` VARCHAR(100) NOT NULL,
ADD COLUMN `password` VARCHAR(255) NOT NULL;
INSERT INTO `users` (`userId`, `firstName`, `lastName`, `userName`, `email`, `password`) VALUES
(1, 'Cat', 'Meow', 'admin','admin@email.com', '$2a$10$06ofFgXJ9wysAOzQh0D0..RcDp1w/urY3qhO6VuUJL2c6tzAJPfj6'),
(2, 'Neko', 'Nyaa', 'cat', 'cat@email.com', '$2a$10$06ofFgXJ9wysAOzQh0D0..RcDp1w/urY3qhO6VuUJL2c6tzAJPfj6');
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
(1, 'Garlic Butter Chicken', 1, 'a rich and savory chicken dish',
'[{"measurement": 2, "units": "pieces", "ingredient": "chicken breast"},
{"measurement": 3, "units": "cloves", "ingredient": "garlic"},
{"measurement": 2, "units": "tbsp", "ingredient": "butter"},
{"measurement": 1, "units": "tsp", "ingredient": "salt"},
{"measurement": 1, "units": "tsp", "ingredient": "black pepper"},
{"measurement": 1, "units": "tbsp", "ingredient": "olive oil"}]',
'[
"Season the chicken generously with salt and pepper on both sides. Let it sit for a few minutes so the seasoning absorbs properly. This helps enhance the overall flavor of the dish.",
"Prepare the garlic by mincing it finely. Measure out the butter and keep it ready near the stove. Having ingredients ready makes cooking smoother.",
"Heat butter in a pan over medium heat until it melts completely. Add minced garlic and cook until fragrant but not burned. Stir continuously to avoid scorching.",
"Place the chicken into the pan and sear until golden brown on one side. Flip carefully to maintain a nice crust. Cook evenly on the other side as well.",
"Reduce the heat slightly to avoid burning the butter. Continue cooking the chicken slowly for even doneness. Spoon butter over the chicken frequently.",
"Check that the chicken is fully cooked by cutting into the thickest part. Ensure there is no pink remaining inside. Adjust seasoning if necessary.",
"Remove from heat and let the chicken rest for a few minutes. This helps retain the juices and improves texture. Serve warm with your preferred sides."
]',
'https://images.unsplash.com/photo-1586530844517-791ce35ad21d?q=80&w=1001&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 
'American','Chicken','dinner'),
(2, 'Veggie Omelette', 1, 'a quick healthy breakfast option',
'[{"measurement": 3, "units": "large", "ingredient": "eggs"},
{"measurement": 1, "units": "cup", "ingredient": "mixed vegetables of choice"},
{"measurement": 1, "units": "tbsp", "ingredient": "milk"},
{"measurement": 1, "units": "tsp", "ingredient": "salt"},
{"measurement": 1, "units": "tsp", "ingredient": "black pepper"},
{"measurement": 1, "units": "tbsp", "ingredient": "butter"}]',
'[
"Crack the eggs into a bowl and whisk them thoroughly. Add a pinch of salt and pepper for seasoning. Make sure the mixture is smooth and well combined.",
"Heat a non-stick pan and add a small amount of oil or butter. Pour in the egg mixture and let it cook slightly. Add the vegetables evenly across the surface.",
"Fold the omelette carefully and cook until fully set. Flip if necessary to ensure even cooking. Serve hot for the best taste and texture."
]',
'https://images.unsplash.com/photo-1609272270052-5aa27050b578?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHZlZ2V0YWJsZSUyMG9tZWxldGV8ZW58MHx8MHx8fDA%3D', 
'American','Egg','Breakfast'),
(3, 'Beef Stir Fry', 1, 'a fast and flavorful beef dish',
'[{"measurement": 200, "units": "g", "ingredient": "beef strips"},
{"measurement": 1, "units": "cup", "ingredient": "broccoli"},
{"measurement": 1, "units": "cup", "ingredient": "carrots"},
{"measurement": 2, "units": "tbsp", "ingredient": "soy sauce"},
{"measurement": 2, "units": "cloves", "ingredient": "garlic"},
{"measurement": 1, "units": "tbsp", "ingredient": "oil"}]',
'[
"Slice the beef into thin strips to ensure quick cooking. Season lightly with salt and pepper. Prepare all vegetables ahead of time for efficiency.",
"Wash and chop the broccoli into bite-sized pieces. Slice the carrots thinly for even cooking. Keep all vegetables ready before starting.",
"Mince the garlic finely and set it aside. Measure out the soy sauce and other seasonings. This preparation helps streamline the cooking process.",
"Heat oil in a wok over high heat until it is very hot. Add the beef and spread it out evenly. Let it sear briefly before stirring.",
"Stir fry the beef quickly until browned on all sides. Avoid overcooking to keep it tender. Remove the beef and set it aside.",
"Add more oil if needed and toss in the vegetables. Stir continuously to prevent burning. Cook until slightly tender but still crisp.",
"Add the minced garlic to the vegetables. Stir quickly until fragrant. Be careful not to burn the garlic.",
"Return the beef to the wok and mix everything together. Pour in the soy sauce evenly. Toss well to coat all ingredients.",
"Continue cooking for another minute to combine flavors. Taste and adjust seasoning if necessary. Ensure everything is heated through.",
"Remove from heat and transfer to a serving dish. Let it cool slightly before serving. Enjoy while hot for best flavor."
]',
'https://images.unsplash.com/photo-1617518165278-c722bce52478?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGJlZWYlMjBzdGlyJTIwZnJ5fGVufDB8fDB8fHww', 'Chinese','Beef','Dinner'),
(4, 'Avocado Toast', 1, 'simple and nutritious snack',
'[{"measurement": 1, "units": "whole", "ingredient": "avocado"},
{"measurement": 2, "units": "slices", "ingredient": "bread"},
{"measurement": 1, "units": "tsp", "ingredient": "salt"},
{"measurement": 1, "units": "tsp", "ingredient": "black pepper"},
{"measurement": 1, "units": "tsp", "ingredient": "lemon juice"},
{"measurement": 1, "units": "tbsp", "ingredient": "olive oil"}]',
'[
"Toast the bread slices until they are golden and crisp. Make sure they are not burned for best flavor. Set them aside once done.",
"Cut the avocado in half and remove the pit. Scoop out the flesh and mash it in a bowl. Add salt, pepper, and optional lemon juice.",
"Spread the avocado mixture evenly over the toast. Add toppings if desired such as chili flakes or eggs. Serve immediately while fresh."
]',
'https://images.unsplash.com/photo-1603046891726-36bfd957e0bf?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 
'American','Vegetarian','Snack'),
(5, 'Fish Tacos', 2, 'light and tasty seafood tacos',
'[{"measurement": 2, "units": "fillets", "ingredient": "white fish"},
{"measurement": 4, "units": "pieces", "ingredient": "taco shells"},
{"measurement": 1, "units": "cup", "ingredient": "cabbage"},
{"measurement": 1, "units": "cup", "ingredient": "salsa"},
{"measurement": 1, "units": "tsp", "ingredient": "lime juice"},
{"measurement": 1, "units": "tsp", "ingredient": "salt"}]',
'[
"Season the fish with spices and a bit of lime juice. Let it rest so the flavors can soak in. This enhances the taste of the fish.",
"Cook the fish in a pan until flaky and fully cooked. Turn carefully to avoid breaking it apart. Remove from heat and let it cool slightly.",
"Assemble the tacos by placing fish into the shells. Add toppings like cabbage and sauce. Serve immediately while warm."
]',
'https://images.unsplash.com/photo-1624300629298-e9de39c13be5?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 'Mexican','Seafood','Lunch'),
(6, 'Margherita Pasta', 2, 'classic tomato basil pasta',
'[{"measurement": 200, "units": "g", "ingredient": "pasta"},
{"measurement": 1, "units": "cup", "ingredient": "tomato sauce"},
{"measurement": 2, "units": "cloves", "ingredient": "garlic"},
{"measurement": 1, "units": "tsp", "ingredient": "salt"},
{"measurement": 1, "units": "tsp", "ingredient": "black pepper"},
{"measurement": 1, "units": "tbsp", "ingredient": "olive oil"},
{"measurement": 1, "units": "tbsp", "ingredient": "basil"}]',
'[
"Boil water in a large pot and add salt generously. Cook the pasta according to package instructions until al dente. Drain and set aside.",
"Heat olive oil in a pan over medium heat. Add minced garlic and sauté until fragrant. Be careful not to burn it.",
"Pour in the tomato sauce and stir well. Add salt, pepper, and basil for flavor. Let it simmer gently for a few minutes.",
"Add the cooked pasta into the sauce. Toss everything together until evenly coated. Ensure the pasta absorbs some of the sauce.",
"Remove from heat and let it rest briefly. Serve hot with optional cheese on top. Enjoy immediately for best taste."
]',
'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 'Italian','Pasta','Dinner'),
(7, 'Berry Smoothie Bowl', 2, 'refreshing and healthy bowl',
'[{"measurement": 1, "units": "cup", "ingredient": "mixed berries"},
{"measurement": 1, "units": "cup", "ingredient": "yogurt"},
{"measurement": 1, "units": "tbsp", "ingredient": "honey"},
{"measurement": 1, "units": "tbsp", "ingredient": "granola"},
{"measurement": 1, "units": "tsp", "ingredient": "chia seeds"}]',
'[
"Add berries and yogurt into a blender. Blend until smooth and creamy in texture. Stop occasionally to scrape down the sides.",
"Check the consistency and adjust with liquid if needed. Blend again briefly to combine everything evenly. Taste and adjust sweetness if desired.",
"Pour the mixture into a bowl and add toppings. Use granola or fresh fruit for extra texture. Serve immediately while cold."
]',
'https://images.unsplash.com/photo-1590301157284-ab2f8707bdc1?q=80&w=1035&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
'American','Vegetarian','Breakfast'),
(8, 'Honey Glazed Salmon', 1, 'a sweet and savory salmon dish',
'[{"measurement": 2, "units": "fillets", "ingredient": "salmon"},
{"measurement": 2, "units": "tbsp", "ingredient": "honey"},
{"measurement": 1, "units": "tbsp", "ingredient": "soy sauce"},
{"measurement": 2, "units": "cloves", "ingredient": "garlic"},
{"measurement": 1, "units": "tsp", "ingredient": "salt"},
{"measurement": 1, "units": "tsp", "ingredient": "black pepper"}]',
'[
"Season the salmon fillets with salt and pepper on both sides. Let them rest for a few minutes so the seasoning can absorb. This helps bring out the natural flavor of the fish.",
"Heat a pan over medium heat and add a bit of oil. Place the salmon skin-side down and cook until crispy. Flip carefully and cook the other side until just done.",
"Add honey to the pan and let it coat the salmon evenly. Spoon the glaze over the fish repeatedly to enhance flavor. Remove from heat and let it rest before serving."
]',
'https://images.unsplash.com/photo-1575835638288-74138ce93c0e?q=80&w=1036&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 
'Canadian','Seafood','Dinner'),

(9, 'Mushroom Risotto', 1, 'creamy and comforting rice dish',
'[{"measurement": 1, "units": "cup", "ingredient": "arborio rice"},
{"measurement": 1, "units": "cup", "ingredient": "mushrooms"},
{"measurement": 3, "units": "cups", "ingredient": "broth"},
{"measurement": 1, "units": "tbsp", "ingredient": "butter"},
{"measurement": 2, "units": "cloves", "ingredient": "garlic"},
{"measurement": 1, "units": "tbsp", "ingredient": "parmesan cheese"}]',
'[
"Heat broth in a separate pot and keep it warm throughout cooking. In another pan, sauté mushrooms until soft and fragrant. Set them aside once cooked.",
"In the same pan, toast the arborio rice lightly with a bit of oil or butter. Add a ladle of warm broth and stir continuously. Allow the liquid to absorb before adding more broth.",
"Continue adding broth gradually while stirring constantly. This process creates a creamy texture without adding cream. Stir in the mushrooms at the end and serve warm."
]',
'https://plus.unsplash.com/premium_photo-1695240028448-9a8bf3e164f5?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 
'Italian','Rice','Dinner');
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