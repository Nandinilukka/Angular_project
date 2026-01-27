const express = require("express");
const cors = require("cors");
const productCategories = require("./routes/productCategories");
const products = require("./routes/products");
const user = require("./routes/users");
const bodyParser = require("body-parser");
const app = express();
const PORT = 5001;

app.use(cors());
// app.use(bodyParser.json()); //it will pass every incoming request like post and put

app.use("/productCategories", productCategories);
app.use("/products", products);
// app.use("/users", user);

const server = app.listen(PORT, () => {
  console.log("App is running on port -5001");
});
