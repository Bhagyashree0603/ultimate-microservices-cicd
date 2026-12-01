
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 4104;

app.use(helmet());
app.use(cors());
app.use(express.json());

let payments = [];
let nextPaymentId = 1;

// Health check
app.get("/health", (req, res) => {
  res.status(200).json({
    service: "payment-service",
    status: "healthy",
    port: PORT,
    timestamp: new Date().toISOString()
  });
});

// Get all payments
app.get("/api/payments", (req, res) => {
  res.status(200).json({
    count: payments.length,
    payments
  });
});

// Get payment by ID
app.get("/api/payments/:id", (req, res) => {
  const payment = payments.find(
    item => item.id === Number(req.params.id)
  );

  if (!payment) {
    return res.status(404).json({
      message: "Payment not found"
    });
  }

  res.status(200).json(payment);
});

// Process a payment for an existing order
app.post("/api/payments", (req, res) => {
  const { orderId, amount, method } = req.body;

  if (
    !Number.isInteger(Number(orderId)) ||
    Number(orderId) <= 0 ||
    typeof amount !== "number" ||
    !Number.isFinite(amount) ||
    amount <= 0 ||
    typeof method !== "string" ||
    !method.trim()
  ) {
    return res.status(400).json({
      message: "Valid orderId, positive amount and payment method are required"
    });
  }

  const payment = {
    id: nextPaymentId++,
    orderId: Number(orderId),
    amount,
    method: method.trim().toUpperCase(),
    status: "SUCCESS",
    transactionId: `TXN-${Date.now()}`,
    createdAt: new Date().toISOString()
  };

  payments.push(payment);

  res.status(201).json({
    message: "Payment processed successfully",
    payment
  });
});

app.listen(PORT, () => {
  console.log(`Payment Service running on port ${PORT}`);
});
