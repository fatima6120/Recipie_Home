import "dotenv/config";
import express from "express";
import cors from "cors";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import db from "./db.js";

const app = express();
app.use(cors());
app.use(express.json());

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
      next();
    });
  });
};

app.get("/", (req, res) => {
  res.send("Recipes Home API is running");
});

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
      return res
        .status(201)
        .json({
          message: "Recipe added successfully",
          insertId: data.insertId,
        });
    },
  );
});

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
app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});
