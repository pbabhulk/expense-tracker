const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors()); // allow frontend requests
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "Backend is running 🚀" });
});

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});
