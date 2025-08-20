const express = require("express");
const Book = require("../Book");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// GET all books (public)
router.get("/", async (_req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// Add new book (admin only)
router.post("/", authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== "admin")
      return res.status(403).json({ message: "Access denied" });

    const { title, author, category, image } = req.body;

    const book = new Book({ title, author, category, image });
    await book.save();

    res.status(201).json({ message: "Book added", book });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// Delete book (admin only)
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== "admin")
      return res.status(403).json({ message: "Access denied" });

    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });

    res.json({ message: "Book deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// Reserve a book (user only)
router.post("/reserve/:id", authMiddleware, async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });

    if (!book.available) {
      return res.status(400).json({ message: "Book already reserved" });
    }

    book.available = false;
    book.reservedBy = req.user.id;
    await book.save();

    res.json({ message: "Book reserved", book });
  } catch (err) {
    console.error("Reserve error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Unreserve a book (only by user who reserved it)
router.post("/unreserve/:id", authMiddleware, async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });

    if (book.reservedBy?.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not your reservation" });
    }

    book.available = true;
    book.reservedBy = null;
    await book.save();

    res.json({ message: "Book unreserved", book });
  } catch (err) {
    console.error("Unreserve error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
