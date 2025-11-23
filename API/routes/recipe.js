
import express from "express";
import {
  add,
  getAllRecipe,
  getRecipeById,
  getRecipeByUserId,
  saveRecipeById,
  getSavedRecipe,
} from "../controllers/recipe.js";
import { Authenticate } from "../middleware/Auth.js";

const router = express.Router();

router.post("/add", Authenticate, add);

router.get("/", getAllRecipe);


router.get("/saved", Authenticate, getSavedRecipe);

router.get("/:id", getRecipeById);

router.get("/user/:id", getRecipeByUserId);

router.post("/:id", Authenticate, saveRecipeById);

export default router;
