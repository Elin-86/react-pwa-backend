const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// ====== Mongoose-schema för products ======
const productSchema = new mongoose.Schema({
  name: String,
  type: String,
  brand: String,
  activeIngredients: [String], // array av strängar
});

// Mongoose modell, kopplad till collection "products"
const Product = mongoose.model("Product", productSchema, "products");

// ====== Connect to MongoDB ======
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Atlas connected"))
  .catch((err) => console.error("MongoDB error:", err));

// ====== API endpoint ======
app.get("/api/products", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: "Something went wrong" });
  }
});

// ====== Start server ======
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
