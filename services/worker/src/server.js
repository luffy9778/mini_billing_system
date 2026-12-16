const express = require("express");

const app = express();
const PORT = 4003;

app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    service: "worker",
    status: "running",
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`worker running on port ${PORT}`);
});