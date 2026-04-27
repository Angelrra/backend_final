// Maneja HTTP
import * as categoryService from '../services/categoryService.js';

export const createCategory = async (req, res) => {
    try {
        const category = await categoryService.createCategory(req.body);
        res.status(201).json(category);
    } catch (error) {
        res.status(400).json({ mensaje: error.message });
    }
};

export const getCategories = async (req, res) => {
    try {
        const categories = await categoryService.getCategories();
        res.json(categories);
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
};

export const getCategoryById = async (req, res) => {
    try {
        const category = await categoryService.getCategoryById(req.params.id);
        if (!category) return res.status(404).json({ mensaje: 'Categoría no encontrada' });
        res.json(category);
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
};

export const updateCategory = async (req, res) => {
    try {
        const category = await categoryService.updateCategory(req.params.id, req.body);
        if (!category) return res.status(404).json({ mensaje: 'Categoría no encontrada' });
        res.json(category);
    } catch (error) {
        res.status(400).json({ mensaje: error.message });
    }
};

export const deleteCategory = async (req, res) => {
    try {
        const category = await categoryService.deleteCategory(req.params.id);
        if (!category) return res.status(404).json({ mensaje: 'Categoría no encontrada' });
        res.json({ mensaje: 'Categoría eliminada' });
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
};
