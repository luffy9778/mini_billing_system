const express = require("express");

const app = express();
const PORT = 4002;

app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    service: "billing",
    status: "running",
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`billing running on port ${PORT}`);
});