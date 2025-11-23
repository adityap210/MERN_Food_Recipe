
import mongoose from "mongoose";

const saveRecipeSchema = new mongoose.Schema({
  recipe: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Recipe",
    required: true,
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});


saveRecipeSchema.index({ recipe: 1, user: 1 }, { unique: true });

export const SavedRecipe = mongoose.model("SavedRecipe", saveRecipeSchema);
