// Lógica de Negocio y DB
import Category from '../models/categoryModel.js';

export const createCategory = async (categoryData) => {
    return await Category.create(categoryData);
};

export const getCategories = async () => {
    return await Category.find({});
};

export const getCategoryById = async (id) => {
    return await Category.findById(id);
};

export const updateCategory = async (id, categoryData) => {
    return await Category.findByIdAndUpdate(id, categoryData, { new: true });
};

export const deleteCategory = async (id) => {
    return await Category.findByIdAndDelete(id);
};
