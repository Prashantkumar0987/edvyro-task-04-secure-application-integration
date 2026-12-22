
const Database = require("better-sqlite3");
const fs = require("fs");
const path = require("path");
require("dotenv").config();

const databasePath = path.resolve(
  __dirname,
  process.env.DATABASE_PATH || "./internships.db"
);

// Create database folder if it does not exist
fs.mkdirSync(path.dirname(databasePath), {
  recursive: true
});

// Connect to SQLite database
const db = new Database(databasePath);

// Enable foreign key support
db.pragma("foreign_keys = ON");

// Read and execute schema
const schemaPath = path.join(__dirname, "schema.sql");
const schema = fs.readFileSync(schemaPath, "utf8");

db.exec(schema);

console.log("SQLite database connected successfully!");

module.exports = db;
