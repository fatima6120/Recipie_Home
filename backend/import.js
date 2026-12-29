import fs from "fs";
import mysql from "mysql2";

const file = fs.readFileSync("../database/recipes_home.sql", "utf8");
const sql = file.split("USE `recipes_home`;")[1];

const db = mysql.createConnection(
  process.env.MYSQL_URL + "?multipleStatements=true",
);

db.query(sql, (err) => {
  if (err) {
    console.log("Import failed: " + (err.message || err.code));
  } else {
    console.log("Import done");
  }
  db.end();
});
