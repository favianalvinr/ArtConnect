import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import authRoutes from './src/routes/authRoutes.js';
import userRoutes from './src/routes/userRoutes.js';
import sequelize from './src/config/db.js'; 
import artRoutes from './src/routes/artRoutes.js';
import './src/config/cloudinaryConfig.js';  
import './src/model/index.js';


const app = express();

app.use(cors());
app.use(express.json());

dotenv.config();
const PORT = process.env.PORT || 3000;

// Routes API
app.use('/api/auth', authRoutes);
app.use('/api/arts', artRoutes);
app.use('/api/users', userRoutes); // Menambahkan route untuk user profile

const startServer = async () => {
    try {
        await sequelize.authenticate(); 
        console.log('Database connected successfully.');
        app.listen(PORT, () => {
            console.log(`Listen port at http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('gagal koneksi ke database', error);
    }   
};

startServer();

