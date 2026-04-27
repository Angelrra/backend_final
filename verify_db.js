import mongoose from 'mongoose';
import Category from './src/models/categoryModel.js';
import Product from './src/models/productModel.js';
import dotenv from 'dotenv';
dotenv.config();

const verify = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/lomitos');
        const catCount = await Category.countDocuments();
        const prodCount = await Product.countDocuments();
        console.log(`Verificación Exitosa:`);
        console.log(`- Categorías encontradas: ${catCount}`);
        console.log(`- Productos encontrados: ${prodCount}`);
        process.exit();
    } catch (e) {
        console.error("Error al conectar:", e.message);
        process.exit(1);
    }
}
verify();
