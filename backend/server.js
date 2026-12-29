import express from "express";
import cors from "cors";
import db from "./db.js";

const app = express();
app.use(cors());
app.use(express.json());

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
app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});
