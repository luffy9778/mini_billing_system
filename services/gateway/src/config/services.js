module.exports = {
  PORT: process.env.PORT || 4000,

  AUTH_SERVICE_URL: process.env.AUTH_SERVICE_URL || "http://auth:4001",

  BILLING_SERVICE_URL: process.env.BILLING_SERVICE_URL || "http://billing:4002",

  FRONTEND_URL: process.env.FRONTEND_URL || "http://localhost:3000",
};
