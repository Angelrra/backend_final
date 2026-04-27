// Lógica de Negocio y DB
import Product from '../models/productModel.js';

export const createProduct = async (productData) => {
    return await Product.create(productData);
};

export const getProducts = async () => {
    return await Product.find({}).populate('category');
};

export const getProductById = async (id) => {
    return await Product.findById(id).populate('category');
};

export const updateProduct = async (id, productData) => {
    return await Product.findByIdAndUpdate(id, productData, { new: true });
};

export const deleteProduct = async (id) => {
    return await Product.findByIdAndDelete(id);
};
