import mysql from "mysql2";

const db = mysql.createPool(
  process.env.MYSQL_URL || {
    host: "localhost",
    user: "root",
    password: "",
    database: "recipes_home",
  },
);

db.query("SELECT 1", (err) => {
  if (err) {
    console.log("MySQL connection failed: " + (err.message || err.code));
    return;
  }
  console.log("Connected to MySQL");
});

export default db;
