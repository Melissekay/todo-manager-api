import mongoose from 'mongoose';

const connectDB = async () => {
    try {
        await mongoose.connect('mongodb+srv://kaymelisse_db_user:xZM4aOijxYwPNW9D@cluster0.73rysgf.mongodb.net/');
        console.log('MongoDB connected');

    } catch (error) {
        console.error('Error connection error:', error);
        process.exit(1);
    }
}

export default connectDB;
