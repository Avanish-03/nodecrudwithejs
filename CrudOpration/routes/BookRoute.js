const express = require('express');
const router = express.Router();
const Book = require("../models/Book");

router.use(express.urlencoded({ extended: true }));

// Get all books
router.get("/", (req, res) => {
    Book.find({})
        .then((books) => {
            res.send(books);
        })
        .catch((err) => {
            res.status(400).send("Error occurred while fetching books.");
        });
});

// Get one book by ID
router.get("/:id", (req, res) => {
    Book.findById({ "_id": req.params.id })
        .then((book) => {
            if (!book) return res.status(404).send("No book found.");
            res.status(200).send(book);
        })
        .catch((err) => {
            res.status(500).send("There was a problem finding the book.");
        });
});

// Insert a new book
router.post("/", (req, res) => {
    const book1 = new Book({
        name: req.body.name,
        price: req.body.price,
        quantity: req.body.quantity
    });

    book1.save()
        .then((book) => {
            res.status(200).send(book);
        })
        .catch((err) => {
            console.error(err);
            res.status(500).send("There was a problem saving the book.");
        });
});

// Update a book by ID
router.put("/:id", (req, res) => {
    Book.findOneAndUpdate({ "_id": req.params.id }, req.body, { new: true })
        .then((book) => {
            res.status(200).send(book);
        })
        .catch((err) => {
            res.status(500).send("There was a problem updating the book.");
        });
});

// Delete a book by ID
router.delete("/:id", (req, res) => {
    Book.findOneAndDelete({ "_id": req.params.id })
        .then((book) => {
            res.status(200).send(book);
        })
        .catch((err) => {
            res.status(500).send("There was a problem deleting the book.");
        });
});

module.exports = router; // Correct export
