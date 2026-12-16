const express = require("express");
const { createProxyMiddleware } = require("http-proxy-middleware");

const { AUTH_SERVICE_URL, BILLING_SERVICE_URL } = require("../config/services");

const router = express.Router();

// Match the complete API prefix
const matchesPrefix = (pathname, prefix) => {
  return pathname === prefix || pathname.startsWith(`${prefix}/`);
};

const handleProxyError = (serviceName) => {
  return (error, req, res) => {
    console.error(`${serviceName} proxy error:`, error.message);

    if (!res.headersSent) {
      res.writeHead(502, {
        "Content-Type": "application/json",
      });

      res.end(
        JSON.stringify({
          success: false,
          message: `${serviceName} service unavailable`,
        }),
      );
    }
  };
};

// Auth service proxy
const authProxy = createProxyMiddleware({
  target: AUTH_SERVICE_URL,
  changeOrigin: true,
  xfwd: true,

  pathFilter: (pathname) => matchesPrefix(pathname, "/api/auth"),

  on: {
    error: handleProxyError("Auth"),
  },
});

// Billing service proxy
const billingProxy = createProxyMiddleware({
  target: BILLING_SERVICE_URL,
  changeOrigin: true,
  xfwd: true,

  pathFilter: (pathname) => matchesPrefix(pathname, "/api/billing"),

  on: {
    error: handleProxyError("Billing"),
  },
});

router.use(authProxy);
router.use(billingProxy);

module.exports = router;
