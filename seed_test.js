import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Category from './src/models/categoryModel.js';
import Product from './src/models/productModel.js';
import User from './src/models/userModel.js';

dotenv.config();

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/lomitos');
    console.log('Conectado...');
    await User.deleteMany();
    await Category.deleteMany();
    await Product.deleteMany();
    console.log('Cleared.');
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};
seedDB();
