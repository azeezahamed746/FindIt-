const express = require("express");
const Claim = require("../models/Claim");
const Item = require("../models/Item");
const Notification = require("../models/Notification");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// SUBMIT A CLAIM
router.post("/:itemId", protect, async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({
        message: "Please provide details to verify your claim.",
      });
    }

    const item = await Item.findById(req.params.itemId);

    if (!item) {
      return res.status(404).json({
        message: "Item not found.",
      });
    }

    if (item.reportedByUser.toString() === req.user._id.toString()) {
      return res.status(400).json({
        message: "You cannot claim your own reported item.",
      });
    }

    const existingClaim = await Claim.findOne({
      item: item._id,
      claimant: req.user._id,
    });

    if (existingClaim) {
      return res.status(409).json({
        message: "You have already submitted a claim for this item.",
      });
    }

    const claim = await Claim.create({
      item: item._id,
      itemTitle: item.title,
      claimant: req.user._id,
      claimantName: req.user.name,
      claimantEmail: req.user.email,
      message: message.trim(),
    });

    // Notify the person who reported the item
    await Notification.create({
      recipient: item.reportedByUser,
      email: item.email,
      title: "New item claim",
      message: `${req.user.name} submitted a claim for ${item.title}.`,
      item: item._id,
      claim: claim._id,
    });

    res.status(201).json({
      message: "Claim submitted successfully!",
      claim,
    });
  } catch (error) {
    console.error("Submit claim error:", error.message);

    if (error.code === 11000) {
      return res.status(409).json({
        message: "You have already claimed this item.",
      });
    }

    res.status(500).json({
      message: "Unable to submit claim.",
    });
  }
});

// VIEW MY CLAIMS
router.get("/my", protect, async (req, res) => {
  try {
    const claims = await Claim.find({
      claimant: req.user._id,
    })
      .populate("item", "title type location image")
      .sort({ createdAt: -1 });

    res.json(claims);
  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch your claims.",
    });
  }
});

module.exports = router;