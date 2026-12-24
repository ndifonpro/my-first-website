const express = require("express");
const cors = require("cors");

const app = express();

const PORT = 3000;

// Allow frontend applications to communicate with this backend
app.use(cors());

// Website homepage
app.get("/", (req, res) => {
  res.send("My first backend server is running!");
});

// API endpoint
app.get("/api/status", (req, res) => {
  res.json({
    application: "My First Website",
    status: "Online",
    message: "Welcome to my first API!",
    version: "1.0.0",
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
