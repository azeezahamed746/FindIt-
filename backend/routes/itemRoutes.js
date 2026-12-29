const express = require("express");
const Item = require("../models/Item");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// REPORT A LOST OR FOUND ITEM
router.post("/", protect, async (req, res) => {
  try {
    const { title, category, type, description, location, date, image } =
      req.body;

    if (!title || !category || !type || !description || !location || !date) {
      return res.status(400).json({
        message: "Please fill in all required fields.",
      });
    }

    if (!["Lost", "Found"].includes(type)) {
      return res.status(400).json({
        message: "Item type must be Lost or Found.",
      });
    }

    const item = await Item.create({
      title,
      category,
      type,
      description,
      location,
      date,
      image: image || "",
      reportedBy: req.user.name,
      email: req.user.email,
      reportedByUser: req.user._id,
    });

    res.status(201).json({
      message: "Item reported successfully!",
      item,
    });
  } catch (error) {
    console.error("Report item error:", error.message);
    res.status(500).json({
      message: "Unable to report item.",
    });
  }
});

// BROWSE ALL ITEMS
router.get("/", async (req, res) => {
  try {
    const items = await Item.find()
      .sort({ createdAt: -1 })
      .populate("reportedByUser", "name email");

    res.json(items);
  } catch (error) {
    console.error("Browse items error:", error.message);
    res.status(500).json({
      message: "Unable to fetch items.",
    });
  }
});

// GET ITEMS REPORTED BY LOGGED-IN STUDENT
router.get("/my/reports", protect, async (req, res) => {
  try {
    const items = await Item.find({
      reportedByUser: req.user._id,
    }).sort({ createdAt: -1 });

    res.json(items);
  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch your reports.",
    });
  }
});

// GET ONE ITEM
router.get("/:id", async (req, res) => {
  try {
    const item = await Item.findById(req.params.id).populate(
      "reportedByUser",
      "name email"
    );

    if (!item) {
      return res.status(404).json({
        message: "Item not found.",
      });
    }

    res.json(item);
  } catch (error) {
    res.status(400).json({
      message: "Invalid item ID.",
    });
  }
});

module.exports = router;
