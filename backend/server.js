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

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});
