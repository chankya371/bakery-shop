import express from "express";
import {
  addToCart,
  getCart,
  updateCart,
  deleteCart,
} from "../controllers/cartController.js";

const router = express.Router();

// CREATE
router.post("/add", addToCart);

// READ
router.get("/", getCart);

// UPDATE
router.put("/:id", updateCart);

// DELETE
router.delete("/:id", deleteCart);

export default router;