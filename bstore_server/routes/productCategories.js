const express = require("express");
const pool = require("../shared/pool");
const productCategories = express.Router();

productCategories.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM estore.categories");
    res.status(200).json(result.rows);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

module.exports = productCategories;
