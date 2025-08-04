const express = require("express");
const cors = require("cors");
const app = express();
const dotenv = require("dotenv");
const connectDatabase = require("./config/database.config.js");
const cloudinary = require("cloudinary");
dotenv.config();

app.use(cors());
app.use(express.json());

// Database connection
connectDatabase();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const ollamaRoutes = require("./routes/ollama.routers.js");
const userRoutes = require("./routes/user.routes.js");

app.use("/api/v1/ollama", ollamaRoutes);
app.use("/api/v1/user", userRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Server is working on http://localhost:${process.env.PORT}`);
  console.log(`Server is working on http://localhost:${process.env.DB_URI}`);
});