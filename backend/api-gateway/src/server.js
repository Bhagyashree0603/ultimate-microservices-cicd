
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const dotenv = require("dotenv");
const { createProxyMiddleware } = require("http-proxy-middleware");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4200;

app.use(helmet());
app.use(cors());

const services = {
  auth: process.env.AUTH_SERVICE_URL || "http://localhost:4101",
  products: process.env.PRODUCT_SERVICE_URL || "http://localhost:4102",
  orders: process.env.ORDER_SERVICE_URL || "http://localhost:4103",
  payments: process.env.PAYMENT_SERVICE_URL || "http://localhost:4104"
};

app.get("/health", (req, res) => {
  res.status(200).json({
    service: "api-gateway",
    status: "healthy",
    port: PORT,
    timestamp: new Date().toISOString()
  });
});

// Authentication Service
app.use(
  "/api/auth",
  createProxyMiddleware({
    target: services.auth,
    changeOrigin: true,
    pathRewrite: {
      "^/api/auth": ""
    }
  })
);

// Product Service
app.use(
  "/api/products",
  createProxyMiddleware({
    target: services.products,
    changeOrigin: true,
    pathRewrite: (path, req) => req.originalUrl
  })
);

// Order Service
app.use(
  "/api/orders",
  createProxyMiddleware({
    target: services.orders,
    changeOrigin: true,
    pathRewrite: (path, req) => req.originalUrl
  })
);

// Payment Service
app.use(
  "/api/payments",
  createProxyMiddleware({
    target: services.payments,
    changeOrigin: true,
    pathRewrite: (path, req) => req.originalUrl
  })
);

app.listen(PORT, () => {
  console.log(`API Gateway running on port ${PORT}`);
});

