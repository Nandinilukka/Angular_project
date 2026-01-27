const express = require("express");
const products = express.Router();
const pool = require("../shared/pool");

products.get("/", async (req, res) => {
  const mainCategoryid = req.query.maincategoryid;
  const subCategoryid = req.query.subcategoryid;
  const keyword = req.query.keyword;

  let query = "SELECT * FROM estore.products";
  let queryParams = [];

  if (mainCategoryid) {
    query = `
          SELECT p.*
          FROM estore.products p
          JOIN estore.categories c
            ON p.category_id = c.id
          WHERE c.parent_category_id = $1
        `;
    queryParams = [mainCategoryid];

    if (keyword) {
      query += ` AND p.keywords ILIKE $2`;
      queryParams.push(`%${keyword}%`);
    }
  } else if (subCategoryid) {
    query = `
          SELECT p.*
          FROM estore.products p
          WHERE p.category_id = $1
        `;
    queryParams = [subCategoryid];
  }

  try {
    const result = await pool.query(query, queryParams);
    res.status(200).json(result.rows);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

products.get("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    const { rows } = await pool.query(
      "SELECT * FROM estore.products WHERE id = $1",
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: "product not found" });
    }

    return res.status(200).json(rows[0]);
  } catch (err) {
    console.error("Error fetching product:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

// products.get("/(:id)", (req, res) => {
//   let id = req.params.id;
//   pool.query("select * from products where id = " + id, (error, products) => {
//     if (error) res.status(500).send(error);
//     else res.status(200).send(products);
//   });
// });

module.exports = products;
