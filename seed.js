import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Category from './src/models/categoryModel.js';
import Product from './src/models/productModel.js';
import User from './src/models/userModel.js';

dotenv.config();

const categoriesData = [
  { name: 'Lomos', description: 'Los mejores lomos de la ciudad' },
  { name: 'Hamburguesas', description: 'Gourmet y caseras' },
  { name: 'Empanadas', description: 'Sabores tradicionales' },
  { name: 'Papas Fritas', description: 'Crujientes y abundantes' },
  { name: 'Bebidas', description: 'Refrescos y más' }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/lomitos');
    console.log('Conectado...');

    await User.deleteMany();
    await Category.deleteMany();
    await Product.deleteMany();

    const createdCats = [];
    for (const cat of categoriesData) {
      const newCat = await Category.create(cat);
      createdCats.push(newCat);
    }
    console.log('Categorías creadas.');

    const admin = await User.create({
      name: 'Admin Lomitos',
      email: 'admin@lomitos.com',
      password: 'admin123',
      phone: '5491122334455',
      role: 'admin'
    });
    console.log('Admin creado.');

    const findCatId = (name) => createdCats.find(c => c.name === name)._id;

    const products = [
      { name: 'Lomo Completo', price: 17000, image: '/assets/img/lomos/lomos.jpg', description: 'Carne de lomo, tomate, lechuga, huevo, queso pategras, jamón, mayo casera.', category: findCatId('Lomos') },
      { name: 'Lomo + cebolla (25cm )', price: 19000, image: '/assets/img/lomos/lomo-cebolla.jpg', description: 'Lomo completo más cebolla salteada al vino.', category: findCatId('Lomos') },
      { name: 'Lomo roquefort (25 cm)', price: 21000, image: '/assets/img/lomos/lomo-roquefort.png', description: 'Carne de lomo, abundante queso roquefort.', category: findCatId('Lomos') },
      { name: 'Hamburguesa clásica simple', price: 7500, image: '/assets/img/hamburguesa/simple.jpg', description: '140g de carne, queso pategras.', category: findCatId('Hamburguesas') },
      { name: 'Hamburguesa clásica doble', price: 10000, image: '/assets/img/hamburguesa/doble.jpg', description: '280g de carne, queso pategras.', category: findCatId('Hamburguesas') },
      { name: 'Hamburguesa triple', price: 13000, image: '/assets/img/hamburguesa/triple.png', description: '420g de carne, queso pategras.', category: findCatId('Hamburguesas') },
      { name: 'Capresse', price: 11000, image: '/assets/img/empanadas/caprese.jpg', description: 'Queso mozzarella, tomate, albahaca.', category: findCatId('Empanadas') },
      { name: '4 Quesos', price: 11000, image: '/assets/img/empanadas/cuatroq.jpg', description: 'Mozzarella, Roquefort, Parmesano y Fontina.', category: findCatId('Empanadas') },
      { name: 'Jamón y Queso', price: 11000, image: '/assets/img/empanadas/jamonyqueso.jpg', description: 'Masa casera, jamón y queso derretido.', category: findCatId('Empanadas') },
      { name: 'Carne', price: 11000, image: '/assets/img/empanadas/images.jpg', description: 'Carne jugosa y bien condimentada.', category: findCatId('Empanadas') },
      { name: 'Papas fritas chicas (300g )', price: 4500, image: '/assets/img/fritas/fritas_chicas.jfif', description: '300g de papas crujientes.', category: findCatId('Papas Fritas') },
      { name: 'Papas grandes (600g)', price: 7500, image: '/assets/img/empanadas/cuatroq.jpg', description: '600g de papas para compartir.', category: findCatId('Papas Fritas') },
      { name: 'Coca Cola', price: 2000, image: '/assets/img/bebidas/coca.jpg', description: 'Clásica, sin azúcar y light.', category: findCatId('Bebidas') },
      { name: 'Jugo Citric', price: 2500, image: '/assets/img/bebidas/jugo.jpg', description: 'Naranja, Pomelo y más.', category: findCatId('Bebidas') },
      { name: 'Cerveza Quilmes', price: 3000, image: '/assets/img/bebidas/quilmes.jpg', description: 'Lata Heineken, Corona, Imperial.', category: findCatId('Bebidas') },
      { name: 'Cerveza Andes', price: 3000, image: '/assets/img/bebidas/andes.jpg', description: 'Lata Heineken, Corona, Imperial.', category: findCatId('Bebidas') }
    ];

    for (const p of products) {
      await Product.create({ ...p, stock: 100 });
    }
    console.log('Productos creados.');
    console.log('Seed exitoso.');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};
seedDB();
