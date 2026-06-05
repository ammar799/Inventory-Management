const {logIn, signUp} = require("../controllers/authControllers");
const express = require("express");
const router = express.Router();

console.log("authRoutes loaded");
router.post("/signup", signUp);
router.post("/login",(req,res,next)=>{
    console.log("Login route hit");
    next();
} ,logIn);

module.exports = router;