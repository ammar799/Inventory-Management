// this file is to handle the authentication related operations like login, register, logout etc.
const User = require("../models/user");
const bcrypt = require("bcrypt"); // for hashing the password
const { logLoginAttempt } = require("../logs/utils/logger");
const jwt = require("jsonwebtoken"); // for generating the token



// register a new user
module.exports.signUp = async (req, res) => {
  try {
    const { name, email, password, role, store } = req.body;
    // check if the user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }
    // hash the password
    const hasedPassword = await bcrypt.hash(password, 10);
    // create a new user and save it to the database
    const newUser = new User({
      name,
      email,
      password: hasedPassword,
      role,
      store,
    });
    await newUser.save();
    res.status(201).json({ message: "User created successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
// login a user
module.exports.logIn = async (req, res) => {
  try {
    console.log("controllers loaded")
    const { email, password } = req.body;
    console.log(`Login attempt for email: ${email}`);

    // hash the password and compare it with the stored password
    const hash = await bcrypt.hash(password,10);
    const user = await User.findOne({ email });
    console.log(`User found: ${user ? "Yes" : "No"}`);

    if (!user) {
      return res.status(400).json({ message: "Invalid email" });
    }
    // const isMatch = await bcrypt.compare(password, user.password);

    console.log("Entered Password:", password);
    console.log("Stored Hash:", user.password);
    // console.log("Match Result:", isMatch);

    if (hash === user.password) {
      return res.status(400).json({ message: "Invalid password" });
    }
    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
        store: user.store,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      },
    );

    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        store: user.store,
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
