import express from "express";
import dotenv from "dotenv"
import mongoose from "mongoose";
import product from "./Routes/productCRUD.js";
import register from "./Routes/userAuth/registration.js";
import login from "./Routes/userAuth/login.js";
import cart from "./Routes/cartRoute.js";
import cors from "cors"
const app = express();
dotenv.config();
const port = process.env.PORT||3000

// Middleware
app.use("/uploads", express.static("uploads"));
app.use(cors());
app.use(express.json());
app.use("/product",product);
app.use("/register",register);
app.use("/login",login);
app.use("/cart",cart);

// Basic route
app.get('/', (req, res) => {
  res.send('Hello World from Express!');
});

// Start the server
mongoose.connect( process.env.MONGO_URI)
.then((result)=>{
  console.log("Database connected successfully");
  app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
})
.catch((err)=>{
  console.log(err)
})

