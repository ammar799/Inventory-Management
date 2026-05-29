// this file is to handle the authentication related operations like login, register, logout etc.
const User = require("../models/user");
const bcrypt = require("bcrypt"); // for hashing the password
const {logLoginAttempt} = require("../logs/utils/logger");

logLoginAttempt(`User login success`);

// register a new user
module.exports.signUp = async(req, res) => {
    try {
        const {name, email, password, role, store} = req.body;
        // check if the user already exists
        const existingUser = await User.findOne({email});
        if(existingUser){
            return res.status(400).json({message: "User already exists"});
        } 
        // hash the password
        const hasedPassword = await bcrypt.hash(password,10);
        // create a new user and save it to the database
        const newUser = new User({
            name,
            email,
            password: hasedPassword,
            role,
            store
        });
        await newUser.save();
        res.status(201).json({message: "User created successfully"});

    }catch(err){
        res.status(500).json({message: err.message});
    }
}
// login a user
module.exports.logIn = async(req, res) => {
    try {
        const {email, password} = req.body;
        // hash the password and compare it with the stored password
        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({message: "Invalid email"});
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch){
            return res.status(400).json({message: "Invalid password"});
        }
        res.status(200).json({message: "Login successful"});
    }catch(err){
        res.status(500).json({message: err.message});
    }
}