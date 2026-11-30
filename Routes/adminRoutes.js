
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// Admin-only route
router.get(
    "/",
    authMiddleware,
    roleMiddleware("admin"),
    (req, res) => {
        res.status(200).json({
            message: "Welcome to Admin Dashboard!",
            userId: req.userId,
            role: req.userRole
        });
    }
);

module.exports = router;
