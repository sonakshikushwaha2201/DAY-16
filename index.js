const express = require("express");
const usersRouter = require("./routes/users");

const app = express();
const PORT = 3000;

// Middleware to handle JSON
app.use(express.json());

// Routes
app.use("/api/users", usersRouter);

// Home route
app.get("/", (req, res) => {
  res.send("Server is running");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});