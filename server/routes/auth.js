const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

const router = express.Router();

router.post("/register", async (req, res) => {

  const { name, email, password } = req.body;

  const hashPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    password: hashPassword
  });

  res.json({
    message: "User Registered"
  });

});
const jwt = require("jsonwebtoken");

router.post("/login", async (req, res) => {

  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user) {
    return res.json({ message: "User not found" });
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    return res.json({ message: "Wrong password" });
  }

  const token = jwt.sign(
    { id: user._id },
    "secretkey"
  );

  res.json({
    message: "Login Success",
    token
  });

});

module.exports = router;