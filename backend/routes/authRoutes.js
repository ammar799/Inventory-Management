const {logIn, signUp} = require("../controllers/authControllers");
const express = require("express");
const router = express.Router();


router.post("/signup", signUp);
router.post("/login",(req,res,next)=>{
    console.log("Login route hit");
    next();
} ,logIn);

module.exports = router;