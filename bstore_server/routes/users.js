const express = require("express");
const pool = require("../shared/pool");
const bcrypt = require("bcryptjs");

const user = express.Router();

user.post("/signup", async (req, res) => {
  const { firstname, lastname, address, email, state, city, pin, password } =
    req.body;

  try {
    const [existingUser] = await pool
      .promise()
      .query("select count(*) as count from users wher email=?", [email]);

    if (existingUser[0].count > 0) {
      return res.status(200).send("Email already exists");
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    await pool
      .promise()
      .query(
        `insert into users(email,firstName,lastName,address,state,city,pin,password) values(?,?,?,?,?,?,?,?)`,
        [email, firstName, lastName, address, state, city, pin, hashedPassword]
      );
    res.status(201).send("success");
  } catch (error) {
    res.status(500).send(error.message) || "Something went wrong";
  }
});

module.export = user;
