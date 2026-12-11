const express = require("express");
const cors = require("cors");
const path = require("path");
const userRoutes = require("./routes/userRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const productRoutes = require("./routes/productRoutes");

const app = express();

app.set("query parser", "extended");

app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "*",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

app.use(
  "/uploads",
  express.static(path.resolve(__dirname, "..", "public", "uploads")),
);

app.use("/v1", userRoutes);
app.use("/v1", categoryRoutes);
app.use("/v1", productRoutes);

app.get("/", (req, res) => {
  return res.status(200).json({
    message: "Digital Store API is running",
    timestamp: new Date().toISOString(),
  });
});

app.use((req, res) => {
  return res.status(404).json({ error: "Rota não encontrada" });
});

module.exports = app;
