
const eventEmitter=require("../utils/eventEmitter");
const express = require("express");

const router = express.Router();

const { ObjectId } = require("mongodb");
const { getDB } = require("../config/db");
const authMiddleware = require("../middleware/authMiddleware");

// CREATE NOTE
router.post("/", authMiddleware, async (req, res) => {
    try {
        const { title, content } = req.body;

        if (!title || !content) {
            return res.status(400).json({
                message: "Title and content are required"
            });
        }

        const db = getDB();

        const result = await db.collection("notes").insertOne({
            userId: req.userId,
            title,
            content,
            createdAt: new Date(),
            updatedAt: new Date()
        });

        eventEmitter.emit("noteCreated",{
            title:title,
            userId:req.userId
        })

        res.status(201).json({
            message: "Note created successfully",
            noteId: result.insertedId
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// READ ALL NOTES
router.get("/", authMiddleware, async (req, res) => {
    try {
        const db = getDB();

        const notes = await db.collection("notes")
            .find({ userId: req.userId })
            .toArray();

        res.json(notes);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// UPDATE NOTE
router.put("/:id", authMiddleware, async (req, res) => {
    try {
        if (!ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "Invalid note ID" });
        }

        const { title, content } = req.body;
        const db = getDB();

        const result = await db.collection("notes").updateOne(
            {
                _id: new ObjectId(req.params.id),
                userId: req.userId
            },
            {
                $set: {
                    ...(title !== undefined && { title }),
                    ...(content !== undefined && { content }),
                    updatedAt: new Date()
                }
            }
        );

        if (result.matchedCount === 0) {
            return res.status(404).json({ message: "Note not found" });
        }

        res.json({ message: "Note updated successfully" });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// DELETE NOTE
router.delete("/:id", authMiddleware, async (req, res) => {
    try {
        if (!ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "Invalid note ID" });
        }

        const db = getDB();

        const result = await db.collection("notes").deleteOne({
            _id: new ObjectId(req.params.id),
            userId: req.userId
        });

        if (result.deletedCount === 0) {
            return res.status(404).json({ message: "Note not found" });
        }

        res.json({ message: "Note deleted successfully" });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
