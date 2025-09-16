import Recipe from "../models/recipeModel.js";

// Create new recipe
export const createRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.create(req.body);
    res.status(201).json({ status: "success", data: recipe });
  } catch (error) {
    res.status(400).json({ status: "error", message: error.message });
  }
};

// Get all recipes
export const getAllRecipes = async (req, res) => {
  try {
    const recipes = await Recipe.find();
    res.status(200).json({ status: "success", data: recipes });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
};

// Get recipe by ID
export const getRecipeById = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).json({ status: "error", message: "Recipe not found" });
    res.status(200).json({ status: "success", data: recipe });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
};

// Update recipe by ID
export const updateRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!recipe) return res.status(404).json({ status: "error", message: "Recipe not found" });
    res.status(200).json({ status: "success", data: recipe });
  } catch (error) {
    res.status(400).json({ status: "error", message: error.message });
  }
};

// Delete recipe by ID
export const deleteRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findByIdAndDelete(req.params.id);
    if (!recipe) return res.status(404).json({ status: "error", message: "Recipe not found" });
    res.status(200).json({ status: "success", message: "Recipe deleted successfully" });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
};
