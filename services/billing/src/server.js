require("dotenv").config();
const express = require("express");
const connectDB = require("./config/database");

const app = express();
const PORT = process.env.PORT || 4002;

app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    service: "billing",
    status: "running",
  });
});

app.use("/api/billing", require("./routes/billing.routes"));

app.use((err, req, res, next) => {
  console.log(err);
  res
    .status(err.statusCode || 500)
    .json({ success: false, message: err.message || "Internal Server Error" });
});

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Billing service running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Billing startup failed:", error);
    process.exit(1);
  }
};

startServer();
