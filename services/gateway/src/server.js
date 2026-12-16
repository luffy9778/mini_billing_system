require("dotenv").config();

const express = require("express");
const cors = require("cors");

const { PORT, FRONTEND_URL } = require("./config/services");

const proxyRoutes = require("./routes/proxy.routes");

const app = express();

app.disable("x-powered-by");

app.use(
  cors({
    origin: FRONTEND_URL,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.get("/health", (req, res) => {
  return res.status(200).json({
    success: true,
    service: "gateway",
    status: "running",
  });
});

app.use(proxyRoutes);

app.use((req, res) => {
  return res.status(404).json({
    success: false,
    message: "Gateway route not found",
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Gateway running on port ${PORT}`);
});
