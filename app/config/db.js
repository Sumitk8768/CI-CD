import mongoose from 'mongoose';

export const connectDB = async () => {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/notes_app';

    try {
        await mongoose.connect(mongoUri);
        console.log(`Database connected: ${mongoUri}`);
    } catch (error) {
        console.error('Database connection failed:', error.message);
        process.exit(1);
    }
};
