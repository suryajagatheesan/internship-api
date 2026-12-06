
const express = require("express");
const internshipRoutes = require("./routes");

const app = express();

// Middleware
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.json({
    message: "Internship Management API is running!"
  });
});

// Internship API routes
app.use("/api/internships", internshipRoutes);

// Invalid routes
app.use((req, res) => {
  res.status(404).json({
    error: "Route not found"
  });
});

// Start server
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
