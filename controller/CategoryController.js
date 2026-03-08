import Category from "../model/Category.js";

export const createCategory = async (req, res, next) => {
  try {
    
    const category = await Category.create({ name: req.body.name });
    res.status(201).json({ status: "success", data: category });
  } catch (err) {
    next(err);
  }
};

export const getCategories = async (req, res, next) => {
  try {
    const categories = await Category.find();
    res.json({ status: "success", data: categories });
  } catch (err) {
    next(err);
  }
};
