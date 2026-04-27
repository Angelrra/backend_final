// Lógica de Negocio y DB
import User from '../models/userModel.js';
import jwt from 'jsonwebtoken';

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET || 'secret123', {
        expiresIn: '30d'
    });
};

export const registerUser = async (userData) => {
    const { email } = userData;
    const userExists = await User.findOne({ email });

    if (userExists) {
        throw new Error('El usuario ya existe');
    }

    const user = await User.create(userData);
    return {
        _id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        token: generateToken(user._id)
    };
};

export const loginUser = async (email, password) => {
    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
        return {
            _id: user._id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            role: user.role,
            token: generateToken(user._id)
        };
    } else {
        throw new Error('Correo o contraseña incorrectos');
    }
};

export const getUsers = async () => {
    return await User.find({}).select('-password');
};

export const getUserById = async (id) => {
    return await User.findById(id).select('-password');
};

export const updateUser = async (id, userData) => {
    const user = await User.findById(id);
    if (!user) {
        throw new Error('Usuario no encontrado');
    }

    user.name = userData.name || user.name;
    user.email = userData.email || user.email;
    user.phone = userData.phone || user.phone;
    user.role = userData.role || user.role;

    if (userData.password) {
        user.password = userData.password;
    }

    const updatedUser = await user.save();
    return {
        _id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        phone: updatedUser.phone,
        role: updatedUser.role
    };
};

export const deleteUser = async (id) => {
    const user = await User.findById(id);
    if (!user) {
        throw new Error('Usuario no encontrado');
    }
    return await User.findByIdAndDelete(id);
};
