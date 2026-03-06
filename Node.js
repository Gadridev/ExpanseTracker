const express = require("express");
const mongoose = require("mongoose");

// استيراد routes
const categoryRoutes = require("./Routes/categoryRoute");
const app = express();

app.use(express.json());

// ربط routes
app.use('/api/category', categoryRoutes);

// server
app.listen(3000, () => {
  console.log("Server is running on port 3000");
});

// connexion mongo
mongoose
  .connect("mongodb://localhost:27017/ExpenceTracker")
  .then(() => {
    console.log("connected to database!");
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });
