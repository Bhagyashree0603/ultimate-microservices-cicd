const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const { Pool } = require("pg");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 4102;

const pool = new Pool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT || 5433),
  user: process.env.DB_USER || "appuser",
  password: process.env.DB_PASSWORD || "MicroDB@2026",
  database: process.env.DB_NAME || "microservices_db"
});

app.use(helmet());
app.use(cors());
app.use(express.json());

app.get("/health", async (req, res) => {
  try {
    await pool.query("SELECT 1");
    res.status(200).json({
      service: "product-service",
      status: "healthy",
      database: "connected"
    });
  } catch (error) {
    res.status(503).json({
      service: "product-service",
      status: "unhealthy",
      database: "disconnected"
    });
  }
});

app.get("/api/products", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM products ORDER BY id"
    );

    res.json({
      count: result.rows.length,
      products: result.rows
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: "Unable to fetch products" });
  }
});

app.get("/api/products/:id", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM products WHERE id = $1",
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: "Unable to fetch product" });
  }
});

app.post("/api/products", async (req, res) => {
  try {
    const { name, description, price, category, stock } = req.body;

    if (
      !name?.trim() ||
      typeof price !== "number" ||
      !Number.isFinite(price) ||
      price <= 0 ||
      !Number.isInteger(stock) ||
      stock < 0
    ) {
      return res.status(400).json({
        message: "Valid name, positive price and non-negative integer stock are required"
      });
    }

    const result = await pool.query(
      `INSERT INTO products (name, description, price, category, stock)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [name.trim(), description || null, price, category || null, stock]
    );

    res.status(201).json({
      message: "Product created successfully",
      product: result.rows[0]
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: "Unable to create product" });
  }
});

app.listen(PORT, () => {
  console.log(`Product Service running on port ${PORT}`);
});