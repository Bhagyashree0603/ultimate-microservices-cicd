const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const axios = require("axios");
const { Pool } = require("pg");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 4103;

const pool = new Pool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT || 5433),
  user: process.env.DB_USER || "appuser",
  password: process.env.DB_PASSWORD || "MicroDB@2026",
  database: process.env.DB_NAME || "microservices_db"
});

const PRODUCT_SERVICE_URL =
  process.env.PRODUCT_SERVICE_URL || "http://localhost:4102";

app.use(helmet());
app.use(cors());
app.use(express.json());

app.get("/health", async (req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({
      service: "order-service",
      status: "healthy",
      database: "connected"
    });
  } catch (error) {
    res.status(503).json({ status: "unhealthy", database: "disconnected" });
  }
});

app.get("/api/orders", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM orders ORDER BY id"
    );

    res.json({
      count: result.rows.length,
      orders: result.rows
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: "Unable to fetch orders" });
  }
});

app.get("/api/orders/:id", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM orders WHERE id = $1",
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: "Unable to fetch order" });
  }
});

app.post("/api/orders", async (req, res) => {
  const client = await pool.connect();

  try {
    const { productId, quantity } = req.body;

    if (
      !Number.isInteger(Number(productId)) ||
      Number(productId) <= 0 ||
      !Number.isInteger(quantity) ||
      quantity <= 0
    ) {
      return res.status(400).json({
        message: "Valid productId and positive integer quantity are required"
      });
    }

    const response = await axios.get(
      `${PRODUCT_SERVICE_URL}/api/products/${productId}`
    );

    const product = response.data;

    await client.query("BEGIN");

    const stockResult = await client.query(
      `UPDATE products
       SET stock = stock - $1
       WHERE id = $2 AND stock >= $1
       RETURNING id`,
      [quantity, productId]
    );

    if (stockResult.rowCount === 0) {
      await client.query("ROLLBACK");
      return res.status(400).json({
        message: "Insufficient product stock"
      });
    }

    const totalAmount = Number(product.price) * quantity;

    const orderResult = await client.query(
      `INSERT INTO orders (product_id, quantity, total_amount, status)
       VALUES ($1, $2, $3, 'CONFIRMED')
       RETURNING *`,
      [productId, quantity, totalAmount]
    );

    await client.query("COMMIT");

    res.status(201).json({
      message: "Order created successfully",
      order: orderResult.rows[0]
    });
  } catch (error) {
    await client.query("ROLLBACK");

    if (error.response?.status === 404) {
      return res.status(404).json({ message: "Product not found" });
    }

    console.error("Order creation error:", error.message);
    res.status(500).json({ message: "Unable to create order" });
  } finally {
    client.release();
  }
});

app.listen(PORT, () => {
  console.log(`Order Service running on port ${PORT}`);
});
