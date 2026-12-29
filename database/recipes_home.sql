-- phpMyAdmin SQL Dump
-- version 5.1.3
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 29, 2026 at 02:09 PM
-- Server version: 10.4.24-MariaDB
-- PHP Version: 7.4.29

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `recipes_home`
--

-- --------------------------------------------------------

--
-- Table structure for table `categories`
--

CREATE TABLE `categories` (
  `CategoryID` int(11) NOT NULL,
  `CategoryName` varchar(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `categories`
--

INSERT INTO `categories` (`CategoryID`, `CategoryName`) VALUES
(2, 'Desserts'),
(1, 'Main Dishes'),
(3, 'Smoothies');

-- --------------------------------------------------------

--
-- Table structure for table `messages`
--

CREATE TABLE `messages` (
  `MessageID` int(11) NOT NULL,
  `FullName` varchar(80) NOT NULL,
  `Email` varchar(120) NOT NULL,
  `Message` text NOT NULL,
  `CreatedAt` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

--
-- Table structure for table `recipes`
--

CREATE TABLE `recipes` (
  `RecipeID` int(11) NOT NULL,
  `Title` varchar(100) NOT NULL,
  `Description` varchar(200) NOT NULL,
  `Ingredients` text NOT NULL,
  `Steps` text NOT NULL,
  `PrepTime` int(11) NOT NULL,
  `Image` varchar(255) DEFAULT NULL,
  `CategoryID` int(11) NOT NULL,
  `UserID` int(11) DEFAULT NULL,
  `CreatedAt` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `recipes`
--

INSERT INTO `recipes` (`RecipeID`, `Title`, `Description`, `Ingredients`, `Steps`, `PrepTime`, `Image`, `CategoryID`, `UserID`, `CreatedAt`) VALUES
(1, 'Falafel', 'Perfect falafel, crispy yet tender', '2 cups dried chickpeas, soaked overnight\n1 onion\n4 garlic cloves\n1 cup parsley\n1 cup coriander\n2 tsp cumin\n1 tsp baking powder\nSalt and pepper\nOil for frying', 'Drain the soaked chickpeas well. Do not boil them.\nBlend the chickpeas, onion, garlic and herbs until the mix looks like coarse crumbs.\nAdd the cumin, salt and pepper, then rest the mix in the fridge for 1 hour.\nStir in the baking powder and shape small balls.\nFry in hot oil for 4 to 5 minutes until deep golden.', 90, 'images/falafel.jpeg', 1, NULL, '2026-12-29 13:08:39'),
(2, 'Lahm Bi Ajeen', 'Super authentic, perfectly seasoned', '500 g pizza dough\n400 g minced beef or lamb\n2 tomatoes, finely chopped\n1 onion, finely chopped\n1 tbsp pomegranate molasses\n1 tsp seven spices\nSalt\nLemon wedges', 'Heat the oven to 230 C.\nMix the meat, tomatoes, onion, pomegranate molasses, spices and salt.\nRoll the dough into thin small circles.\nSpread a thin layer of the meat mix on each circle.\nBake for 10 to 12 minutes until the meat is cooked and the edges are golden.\nServe with lemon.', 45, 'images/lhme.jpeg', 1, NULL, '2026-12-29 13:08:39'),
(3, 'Kibbeh', 'Crispy, golden and perfectly spiced meat', '2 cups fine bulgur\n500 g lean minced beef\n1 onion, grated\n1 tsp seven spices\nSalt\nFor the filling: 250 g minced beef, 1 chopped onion, 1/4 cup pine nuts\nOil for frying', 'Rinse the bulgur and leave it to soften for 20 minutes.\nKnead the bulgur with the lean beef, grated onion, spices and salt until smooth.\nFor the filling, cook the beef with the chopped onion, then add the toasted pine nuts.\nShape the dough into hollow ovals, fill them and close the ends.\nFry in hot oil until brown all over and cooked through.', 75, 'images/kibbeh.jpeg', 1, NULL, '2026-12-29 13:08:39'),
(4, 'Creamy Chicken Pasta', 'Tender chicken, creamy sauce', '300 g pasta\n2 chicken breasts\n2 garlic cloves\n1 cup cooking cream\n1/2 cup grated parmesan\n1 tbsp olive oil\nSalt and black pepper', 'Boil the pasta in salted water and keep half a cup of the water.\nSeason the chicken and cook it in the oil until no pink is left inside, then slice it.\nFry the garlic for 1 minute in the same pan.\nAdd the cream and parmesan and simmer for 3 minutes.\nAdd the pasta and chicken, and loosen the sauce with the pasta water.', 35, 'images/pasta.jpg', 1, NULL, '2026-12-29 13:08:39'),
(5, 'Cinnamon Rolls', 'Soft, fluffy, with cinnamon and sugar on top', '3 cups flour\n1 cup warm milk\n2 tsp instant yeast\n1/4 cup sugar\n1 egg\n80 g soft butter\nFor the filling: 1/2 cup brown sugar, 1 tbsp cinnamon, 50 g butter', 'Mix the flour, milk, yeast, sugar, egg and butter, then knead for 8 minutes.\nCover and leave to rise for 1 hour.\nRoll the dough into a rectangle and spread the butter, brown sugar and cinnamon.\nRoll it up, cut into 9 pieces and rest for 30 minutes.\nBake at 180 C for 22 to 25 minutes.', 130, 'images/roll.jpg', 2, NULL, '2026-12-29 13:08:39'),
(6, 'Eclairs', 'Light and creamy, topped with chocolate', '1/2 cup water\n60 g butter\n1/2 cup flour\n2 eggs\n1 cup pastry cream\n100 g dark chocolate\n1/4 cup cream', 'Boil the water and butter, then stir in the flour until a ball forms.\nCool for 5 minutes, then beat in the eggs one at a time.\nPipe long strips on a tray and bake at 200 C for 25 to 30 minutes.\nCool the shells and fill them with the pastry cream.\nMelt the chocolate with the cream and dip the tops.', 70, 'images/eclair.jpg', 2, NULL, '2026-12-29 13:08:39'),
(7, 'Chocolate Custard Cake', 'Soft chocolate cake with smooth chocolate custard', '1 baked chocolate sponge\n2 cups milk\n3 tbsp cornstarch\n3 tbsp cocoa powder\n1/3 cup sugar\n100 g dark chocolate', 'Whisk the milk, cornstarch, cocoa and sugar in a cold pan.\nHeat while stirring until the custard thickens and bubbles.\nTake it off the heat and stir in the chocolate.\nCut the sponge into two layers.\nSpread the custard between the layers and on top, then chill for 2 hours.', 60, 'images/custard.jpeg', 2, NULL, '2026-12-29 13:08:39'),
(8, 'Cheesecake', 'Rich, creamy, with a buttery biscuit crust', '200 g plain biscuits\n90 g melted butter\n600 g cream cheese\n3/4 cup sugar\n3 eggs\n1 tsp vanilla\n1/2 cup sour cream', 'Crush the biscuits, mix with the butter and press into a 22 cm pan.\nBeat the cream cheese and sugar until smooth.\nAdd the eggs one at a time, then the vanilla and sour cream.\nPour over the crust and bake at 160 C for 50 minutes.\nCool in the oven with the door open, then chill overnight.', 75, 'images/cheesecake.jpg', 2, NULL, '2026-12-29 13:08:39'),
(9, 'Banana Vanilla', 'Just banana and vanilla doing magic', '2 ripe bananas\n1 cup cold milk\n1/2 tsp vanilla\n1 tsp honey\nIce cubes', 'Peel and slice the bananas.\nBlend everything for 1 minute until smooth.\nPour into two glasses and serve cold.', 5, 'images/banana.jpeg', 3, NULL, '2026-12-29 13:08:39'),
(10, 'Strawberry', 'Sweet, creamy, and strawberry', '2 cups strawberries\n1/2 cup plain yogurt\n1/2 cup milk\n1 tbsp honey\nIce cubes', 'Wash the strawberries and remove the leaves.\nBlend everything until smooth.\nTaste and add more honey if needed.', 5, 'images/strawberry.jpeg', 3, NULL, '2026-12-29 13:08:39'),
(11, 'Berries', 'Refreshing, juicy, full of flavor', '1 cup mixed berries\n1 banana\n3/4 cup orange juice\n1/2 cup plain yogurt\nIce cubes', 'Put the juice and yogurt in the blender first.\nAdd the berries, banana and ice.\nBlend for 1 to 2 minutes and serve.', 5, 'images/berry.jpg', 3, NULL, '2026-12-29 13:08:39'),
(12, 'Tropical', 'A mix of the sun and fruits in a drink', '1 cup pineapple pieces\n1 cup mango pieces\n1 banana\n3/4 cup coconut milk\nIce cubes', 'Cut the fruit into small pieces.\nBlend the fruit with the coconut milk and ice until smooth.\nServe right away.', 7, 'images/tropical.jpeg', 3, NULL, '2026-12-29 13:08:39');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `UserID` int(11) NOT NULL,
  `FullName` varchar(80) NOT NULL,
  `Email` varchar(120) NOT NULL,
  `Password` varchar(100) NOT NULL,
  `Role` enum('user','admin') NOT NULL DEFAULT 'user',
  `CreatedAt` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Indexes for dumped tables
--

--
-- Indexes for table `categories`
--
ALTER TABLE `categories`
  ADD PRIMARY KEY (`CategoryID`),
  ADD UNIQUE KEY `uq_category_name` (`CategoryName`);

--
-- Indexes for table `messages`
--
ALTER TABLE `messages`
  ADD PRIMARY KEY (`MessageID`);

--
-- Indexes for table `recipes`
--
ALTER TABLE `recipes`
  ADD PRIMARY KEY (`RecipeID`),
  ADD KEY `fk_recipes_category` (`CategoryID`),
  ADD KEY `fk_recipes_user` (`UserID`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`UserID`),
  ADD UNIQUE KEY `uq_user_email` (`Email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `categories`
--
ALTER TABLE `categories`
  MODIFY `CategoryID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `messages`
--
ALTER TABLE `messages`
  MODIFY `MessageID` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `recipes`
--
ALTER TABLE `recipes`
  MODIFY `RecipeID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `UserID` int(11) NOT NULL AUTO_INCREMENT;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `recipes`
--
ALTER TABLE `recipes`
  ADD CONSTRAINT `fk_recipes_category` FOREIGN KEY (`CategoryID`) REFERENCES `categories` (`CategoryID`) ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_recipes_user` FOREIGN KEY (`UserID`) REFERENCES `users` (`UserID`) ON DELETE SET NULL ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
