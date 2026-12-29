import "dotenv/config";
import express from "express";
import cors from "cors";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import db from "./db.js";

const app = express();
app.use(cors()); // lets the React app (port 3000) call this API (port 5000)
app.use(express.json()); // lets us read the JSON sent by Axios in req.body

// checks the token sent by React, and finds the user in the database
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization;

  jwt.verify(token, process.env.JWT_SECRET, (err, payload) => {
    if (err) {
      return res.status(401).json({ message: "Please log in first" });
    }

    const q = "SELECT * FROM users WHERE UserID = ?";
    db.query(q, [payload.id], (err, data) => {
      if (err) {
        console.log(err);
        return res.status(500).json({ message: "Something went wrong" });
      }
      if (data.length === 0) {
        return res.status(401).json({ message: "Please log in first" });
      }
      req.user = data[0];
      next(); // continue to the route
    });
  });
};

// Test route - open http://localhost:5000/ in the browser
app.get("/", (req, res) => {
  res.send("Recipes Home API is running");
});

// GET /categories : all categories
app.get("/categories", (req, res) => {
  const q = "SELECT * FROM categories ORDER BY CategoryID";
  db.query(q, (err, data) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ message: "Something went wrong" });
    }
    return res.json(data);
  });
});

// GET /recipes : all recipes with the category NAME (JOIN)
app.get("/recipes", (req, res) => {
  const q =
    "SELECT r.*, c.CategoryName " +
    "FROM recipes r INNER JOIN categories c ON r.CategoryID = c.CategoryID " +
    "ORDER BY r.RecipeID";
  db.query(q, (err, data) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ message: "Something went wrong" });
    }
    return res.json(data);
  });
});

// GET /recipes/category/:name : the recipes of one category
app.get("/recipes/category/:name", (req, res) => {
  const q =
    "SELECT r.*, c.CategoryName " +
    "FROM recipes r INNER JOIN categories c ON r.CategoryID = c.CategoryID " +
    "WHERE c.CategoryName = ? ORDER BY r.RecipeID";
  db.query(q, [req.params.name], (err, data) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ message: "Something went wrong" });
    }
    return res.json(data);
  });
});

// GET /recipes/:id : one recipe
app.get("/recipes/:id", (req, res) => {
  const q =
    "SELECT r.*, c.CategoryName " +
    "FROM recipes r INNER JOIN categories c ON r.CategoryID = c.CategoryID " +
    "WHERE r.RecipeID = ?";

  db.query(q, [req.params.id], (err, data) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ message: "Something went wrong" });
    }
    if (data.length === 0) {
      return res.status(404).json({ message: "Recipe not found" });
    }
    return res.json(data[0]);
  });
});

// POST /recipes : insert a new recipe
app.post("/recipes", verifyToken, (req, res) => {
  const {
    title,
    description,
    ingredients,
    steps,
    prepTime,
    image,
    categoryId,
  } = req.body;

  if (
    !title ||
    !description ||
    !ingredients ||
    !steps ||
    !prepTime ||
    !image ||
    !categoryId
  ) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const q =
    "INSERT INTO recipes (`Title`, `Description`, `Ingredients`, `Steps`, `PrepTime`, `Image`, `CategoryID`, `UserID`) VALUES (?,?,?,?,?,?,?,?)";

  db.query(
    q,
    [
      title,
      description,
      ingredients,
      steps,
      prepTime,
      image,
      categoryId,
      req.user.UserID,
    ],
    (err, data) => {
      if (err) {
        console.log(err);
        return res.status(500).json({ message: "Something went wrong" });
      }
      return res.status(201).json({
        message: "Recipe added successfully",
        insertId: data.insertId,
      });
    },
  );
});

// PUT /recipes/:id : update one recipe (its author or an admin)
app.put("/recipes/:id", verifyToken, (req, res) => {
  const id = req.params.id;
  const {
    title,
    description,
    ingredients,
    steps,
    prepTime,
    image,
    categoryId,
  } = req.body;

  if (
    !title ||
    !description ||
    !ingredients ||
    !steps ||
    !prepTime ||
    !image ||
    !categoryId
  ) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const q =
    "UPDATE recipes SET `Title` = ?, `Description` = ?, `Ingredients` = ?, " +
    "`Steps` = ?, `PrepTime` = ?, `Image` = ?, `CategoryID` = ? " +
    "WHERE RecipeID = ? AND (UserID = ? OR ? = 'admin')";

  db.query(
    q,
    [
      title,
      description,
      ingredients,
      steps,
      prepTime,
      image,
      categoryId,
      id,
      req.user.UserID,
      req.user.Role,
    ],
    (err, data) => {
      if (err) {
        console.log(err);
        return res.status(500).json({ message: "Something went wrong" });
      }
      if (data.affectedRows === 0) {
        return res
          .status(403)
          .json({ message: "You can change only your own recipes" });
      }
      return res.json({ message: "Recipe updated successfully" });
    },
  );
});

// DELETE /recipes/:id : delete one recipe (its author or an admin)
app.delete("/recipes/:id", verifyToken, (req, res) => {
  const id = req.params.id;

  const q =
    "DELETE FROM recipes WHERE RecipeID = ? AND (UserID = ? OR ? = 'admin')";

  db.query(q, [id, req.user.UserID, req.user.Role], (err, data) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ message: "Something went wrong" });
    }
    if (data.affectedRows === 0) {
      return res
        .status(403)
        .json({ message: "You can change only your own recipes" });
    }
    return res.json({ message: "Recipe deleted successfully" });
  });
});

// POST /signup : create a new account
app.post("/signup", (req, res) => {
  const { fullName, email, password } = req.body;

  if (!fullName || !email || !password || password.length < 8) {
    return res.status(400).json({ message: "Check the fields" });
  }

  // save a hash, never the real password
  const hash = bcrypt.hashSync(password, 10);

  const q =
    "INSERT INTO users (`FullName`, `Email`, `Password`) VALUES (?,?,?)";

  db.query(q, [fullName, email, hash], (err, data) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ message: "Something went wrong" });
    }
    return res.status(201).json({ message: "Account created successfully" });
  });
});

// POST /login : check the email and password, then send a token
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const q = "SELECT * FROM users WHERE Email = ?";

  db.query(q, [email], (err, data) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ message: "Something went wrong" });
    }

    const user = data[0];
    if (!user || !bcrypt.compareSync(String(password), user.Password)) {
      return res.status(401).json({ message: "Wrong email or password" });
    }

    const token = jwt.sign({ id: user.UserID }, process.env.JWT_SECRET);
    return res.json({ token: token, id: user.UserID, role: user.Role });
  });
});

const port = process.env.PORT || 5000;
app.listen(port, () => {
  console.log("Backend running on port " + port);
});
