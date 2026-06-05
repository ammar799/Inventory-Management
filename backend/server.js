const express = require("express");
const cors = require("cors"); // it is used to allow cross-origin requests from the frontend to the backend
const helemt = require("helmet"); // it is used to set various HTTP headers to help protect the app from some well-known web vulnerabilities by setting appropriate HTTP headers.
const rateLimit = require("express-rate-limit"); // it is used to limit repeated requests to public APIs and/or endpoints such as password reset. It helps to protect against brute-force attacks and denial-of-service attacks by limiting the number of requests that can be made to a particular endpoint within a specified time frame.
const session = require("express-session");
const flash = require("connect-flash");
const {flashMiddleware} = require("./middleware/flashMiddleware")
const app = express();
const connectDB = require("./config/db");
const {connectRedis} = require("./config/redis");
require("dotenv").config();

// Middleware
app.use(express.json());
connectDB();
connectRedis();
app.use(cors());
app.use(helemt());
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
});
app.use(limiter);


// using sessions
app.use(
    session(
        {
            secret:"abc",
            resave:false,
            saveUninitialized : false
        }
    )
);
// app.use(flash());
// app.use(flashMiddleware);
//const { flashMiddleware } = require("./middleware/flashMiddleware");


// Routes
const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productsRoutes");
const inventoryRoutes = require("./routes/inventoryRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const orderRoutes = require("./routes/orderRoutes");

app.use("/api/inventory", inventoryRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/orders", orderRoutes);
// Start the server
app.listen(5000, () => {
  console.log("Server is running on port 5000");
});