import mongoose from 'mongoose';

export const connectDB = async () => {
    try {
        const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/ordens_servico';
        await mongoose.connect(uri);
        console.log('MongoDB conectado com sucesso');
    } catch (error) {
        console.error('Erro na conexão MongoDB:', error);
        process.exit(1);
    }
};