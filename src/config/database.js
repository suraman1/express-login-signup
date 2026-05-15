const mysql = require("mysql2");
const envVariables = ["DB_HOST", "DB_USER", "DB_PASSWORD", "DB_NAME"];
for (const variable of envVariables) {
  if (!process.env[variable]) {
    console.error(`Missing environmetal varibales ${variable}`);
    process.exit(1);
  }
}

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

db.connect((error) => {
  if (error) {
    console.error(`Unable to connect to database. ${error}`);
    process.exit(1);
  }
  console.log("Connected to database.");
});

db.on("error", () => {
  console.error("Database connection is error. ", error.message);
  if (error.code === "PROTOCOL_CONNECTION_LOST") {
    console.error("Database connection is lost.");
    process.exit(1);
  }
});

module.exports = db;
