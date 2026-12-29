const express = require("express");
const User = require("../models/User");
const Item = require("../models/Item");
const Claim = require("../models/Claim");
const Notification = require("../models/Notification");
const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();

// All admin routes require authentication and admin role
router.use(protect, adminOnly);

// VIEW DASHBOARD STATISTICS
router.get("/stats", async (req, res) => {
  try {
    const [users, items, claims, pendingClaims] = await Promise.all([
      User.countDocuments(),
      Item.countDocuments(),
      Claim.countDocuments(),
      Claim.countDocuments({ status: "Pending" }),
    ]);

    res.json({ users, items, claims, pendingClaims });
  } catch (error) {
    res.status(500).json({ message: "Unable to load statistics." });
  }
});

// VIEW ALL USERS
router.get("/users", async (req, res) => {
  try {
    const users = await User.find()
      .select("-password")
      .sort({ createdAt: -1 });

    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Unable to fetch users." });
  }
});

// VIEW ALL ITEMS
router.get("/items", async (req, res) => {
  try {
    const items = await Item.find()
      .populate("reportedByUser", "name email")
      .sort({ createdAt: -1 });

    res.json(items);
  } catch (error) {
    res.status(500).json({ message: "Unable to fetch items." });
  }
});

// VIEW ALL CLAIMS
router.get("/claims", async (req, res) => {
  try {
    const claims = await Claim.find()
      .populate("claimant", "name email studentId")
      .populate("item", "title type location")
      .sort({ createdAt: -1 });

    res.json(claims);
  } catch (error) {
    res.status(500).json({ message: "Unable to fetch claims." });
  }
});

// APPROVE OR REJECT A CLAIM
router.patch("/claims/:id", async (req, res) => {
  try {
    const { status } = req.body;

    if (!["Approved", "Rejected"].includes(status)) {
      return res.status(400).json({
        message: "Status must be Approved or Rejected.",
      });
    }

    const claim = await Claim.findById(req.params.id);

    if (!claim) {
      return res.status(404).json({ message: "Claim not found." });
    }

    claim.status = status;
    await claim.save();

    await Notification.create({
      recipient: claim.claimant,
      email: claim.claimantEmail,
      title: `Claim ${status}`,
      message: `Your claim for "${claim.itemTitle}" has been ${status.toLowerCase()}.`,
      item: claim.item,
      claim: claim._id,
    });

    res.json({
      message: `Claim ${status.toLowerCase()} successfully.`,
      claim,
    });
  } catch (error) {
    res.status(500).json({ message: "Unable to update claim." });
  }
});

module.exports = router;