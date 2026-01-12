import express from "express";
import Recipe from "../models/Recipe.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const recipes = await Recipe.find().populate("author", "username");
  res.json(recipes);
});

router.post("/", protect, async (req, res) => {
  const recipe = await Recipe.create({
    ...req.body,
    author: req.user.id
  });
  res.json(recipe);
});

router.delete("/:id", protect, async (req, res) => {
  await Recipe.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
});

export default router;
