import fs from "fs";
import db from "./db.js";

const file = fs.readFileSync("recipes_home.sql", "utf8");

const queries = file
  .replace(/^--.*$/gm, "")
  .replace(/CREATE DATABASE[^;]*;/i, "")
  .replace(/^USE [^;]*;/im, "")
  .split(/;\s*$/m)
  .filter((q) => q.trim());

db.query("SELECT COUNT(*) AS total FROM recipes", (err, data) => {
  if (!err) {
    console.log("Already imported, recipes: " + data[0].total);
    process.exit();
  }

  const run = (i) => {
    if (i === queries.length) {
      console.log("Import done");
      process.exit();
    }
    db.query(queries[i], (err) => {
      if (err) {
        console.log("Import failed: " + (err.message || err.code));
        process.exit(1);
      }
      run(i + 1);
    });
  };
  run(0);
});
