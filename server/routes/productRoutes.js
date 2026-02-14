const express = require("express");
const multer = require("multer");
const Product = require("../models/Product");

const router = express.Router();

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => cb(null, Date.now() + file.originalname),
});

const upload = multer({ storage });

router.post("/", upload.single("image"), async (req, res) => {
  const product = await Product.create({
    ...req.body,
    image: req.file.filename,
  });
  res.json(product);
});

router.get("/", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

router.delete("/:id", async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

module.exports = router;

router.patch("/:id/status", async (req, res) => {
  const product = await Product.findById(req.params.id);
  product.status = product.status === "published" ? "unpublished" : "published";
  await product.save();
  res.json(product);
});
