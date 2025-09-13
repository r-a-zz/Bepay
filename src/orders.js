import express from "express";
import Order from "./models/Order.js";

const router = express.Router();

// Aggregation pipeline with $lookup to get orders with user details
router.get("/", async (req, res) => {
  try {
    const orders = await Order.aggregate([
      {
        $lookup: {
          from: "users",
          localField: "userId",
          foreignField: "_id",
          as: "userDetails",
        },
      },
    ]);
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
