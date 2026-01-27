const { Pool } = require("pg");

const pool = new Pool({
  host: "localhost",
  user: "postgres",
  password: "7585",
  database: "bstore",
  port: 5432,
});

module.exports = pool;
