Project Description:

Recipe Home is a full web application for recipes developed using React.js, Node.js, Express, and MySQL for the CSCI426 Advanced Web Programming course.
The website allows users to explore recipes divided into three categories: Main Dishes, Desserts, and Smoothies. Users can also create an account and add their own recipes.

Website: https://fatima6120.github.io/Recipie_Home/

Backend: https://mellow-respect-production-bc06d390.up.railway.app/

The website includes these pages:

- Home: Displays a welcome section and introduces the recipe categories.

- Main Dishes: Includes Falafel, Lahm Bi Ajeen, Creamy Chicken Pasta, and Kibbeh.

- Desserts: Includes Eclairs, Cheesecake, Chocolate Custard Cake, and Cinnamon Rolls.

- Smoothies: Includes Strawberry, Banana Vanilla, Berries, and Tropical Smoothies.

- Recipe Details: Displays the image, time, ingredients, and steps of one recipe.

- Sign Up and Log In: Allow users to create an account and log in.

- Add Recipe and Edit Recipe: Provide forms to add a new recipe or change an existing one.

- Contact Us: Provides a form where visitors can enter their name, email, and message.

User roles:

- Visitor: Can read the recipes.

- User: Can add recipes, and edit or delete only their own recipes.

- Admin: Can edit or delete any recipe.

Technologies used:

- Frontend: React components, props, state management, event handling, React Router, Axios, and CSS for styling and responsiveness.

- Backend: Node.js, Express .

- Database: MySQL.

- Hosting: GitHub Pages for the website, and Railway for the backend and database.

Setup Instructions:

- Download or clone the repository from GitHub.

- Open the project folder in Visual Studio Code.

- Make sure Node.js, npm, and XAMPP are installed.

Database:

- Start Apache and MySQL in XAMPP.

- Open http://localhost/phpmyadmin and create a database named recipes_home.

- Open the database, click Import, and choose the file database/recipes_home.sql

Backend:

- Open a terminal in the backend folder: cd backend

- Install the required dependencies: npm install

- Create a file named .env inside the backend folder and write this line in it, with any long random text: JWT_SECRET=your_random_text

- Start the backend: npm start

Website:

- Open a second terminal in the project directory.

- Install the required dependencies: npm install

- Start the React application: npm start

Admin account:

- Sign up on the website, then change the Role of your account from user to admin in the users table in phpMyAdmin, and log in again.

Screenshots of the UI

Home Page:
![Home Page](screenshots/home .png)

Main Dish Page:
![Main-Dishes Page](screenshots/main .png)

Desserts:
![Desserts Page](screenshots/desserts .png)

Smoothies:
![Smoothies Page](screenshots/smoothies .png)

Recipe Details:
![Recipe Details Page](screenshots/recipe .png)

Recipe Details for an Admin:
![Admin Recipe Page](screenshots/admin .png)

Sign Up:
![Sign Up Page](screenshots/signup.png)

Log In:
![Log In Page](screenshots/login .png)

Add Recipe:
![Add Recipe Page](screenshots/add .png)

Edit Recipe:
![Edit Recipe Page](screenshots/edit .png)

Contact Us:
![Contact Page](screenshots/contact .png)

Database Tables:
![Database Tables](screenshots/database .png)
