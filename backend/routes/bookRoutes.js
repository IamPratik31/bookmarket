 const express = require("express");
const router = express.Router();
const Book = require("../models/Book");
const auth = require("../middleware/auth");

// Add book
router.post("/add-book", auth, async (req, res) => {
  const book = new Book({
    ...req.body,
    sellerId: req.user.id
  });

  await book.save();
  res.send("Book Added");
});

// Get books
router.get("/", async (req, res) => {
  const books = await Book.find();
  res.json(books);
});

module.exports = router;