import mysql from "mysql2";

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "recipes_home",
});

db.connect((err) => {
  if (err) {
    console.log("MySQL connection failed: " + (err.message || err.code));
    return;
  }
  console.log("Connected to MySQL");
});

export default db;
