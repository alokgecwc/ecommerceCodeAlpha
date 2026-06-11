
const express = require("express");
const Order = require("../models/Order");
const auth = require("../middleware/auth");

const router = express.Router();

// Place Order
router.post(
  "/",
  auth,
  async (req, res) => {
    try {

      const { items, total } = req.body;

      await Order.create({
        userId: req.user.id,
        items,
        total
      });

      res.json({
        message: "Order Placed"
      });

    } catch (error) {

      res.status(500).json({
        message: error.message
      });

    }
  }
);

// My Orders
router.get(
  "/my-orders",
  auth,
  async (req, res) => {

    try {

      const orders = await Order.find({
        userId: req.user.id
      });

      res.json(orders);

    } catch (error) {

      res.status(500).json({
        message: error.message
      });

    }
  }
);

module.exports = router;

