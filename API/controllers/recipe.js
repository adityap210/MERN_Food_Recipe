
import { Recipe } from "../Models/Recipe.js";
import { SavedRecipe } from "../Models/SavedRecipe.js";


export const add = async (req, res) => {
  const { title, ist, ing1, ing2, ing3, ing4, qty1, qty2, qty3, qty4, imgurl } =
    req.body;

  try {
    const recipe = await Recipe.create({
      title,
      ist,
      ing1,
      ing2,
      ing3,
      ing4,
      qty1,
      qty2,
      qty3,
      qty4,
      imgurl,
      user: req.user ? req.user._id : undefined,
    });

    res.json({ message: "Recipe Created Successfully..!", recipe });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const getAllRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.find();
    res.json({ recipe });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const getRecipeById = async (req, res) => {
  const id = req.params.id;

  try {
    const recipe = await Recipe.findById(id);
    if (!recipe) return res.status(404).json({ message: "Recipe not found" });
    res.json({ message: "Recipe by Id", recipe });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const getRecipeByUserId = async (req, res) => {
  const userId = req.params.id;

  try {
    const recipe = await Recipe.find({ user: userId });
    res.json({ message: "Recipe by USER Id", recipe });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const saveRecipeById = async (req, res) => {
  try {
    const recipeId = req.params.id;
    const user = req.user;
    if (!user) return res.status(401).json({ message: "Login first" });

    
    const recipeExists = await Recipe.findById(recipeId);
    if (!recipeExists) return res.status(404).json({ message: "Recipe not found" });

    
    const already = await SavedRecipe.findOne({ recipe: recipeId, user: user._id });
    if (already) return res.status(200).json({ message: "Recipe already saved" });

    const saved = await SavedRecipe.create({ recipe: recipeId, user: user._id });

    
    await saved.populate({
      path: "recipe",
      select: "_id title imgurl ist ing1 ing2 ing3 ing4 qty1 qty2 qty3 qty4",
    });

    res.json({ message: "Recipe saved Successfully..!", saved });
  } catch (error) {
    
    if (error.code === 11000) {
      return res.status(200).json({ message: "Recipe already saved" });
    }
    console.error("saveRecipeById error:", error);
    res.status(500).json({ message: error.message });
  }
};


export const getSavedRecipe = async (req, res) => {
  try {
    const user = req.user;
    if (!user) return res.status(401).json({ message: "Login first" });

    const savedItems = await SavedRecipe.find({ user: user._id })
      .populate({
        path: "recipe",
        select: "_id title imgurl ist ing1 ing2 ing3 ing4 qty1 qty2 qty3 qty4",
      })
      .sort({ createdAt: -1 });

    res.json({ recipe: savedItems });
  } catch (error) {
    console.error("getSavedRecipe error:", error);
    res.status(500).json({ message: error.message });
  }
};
