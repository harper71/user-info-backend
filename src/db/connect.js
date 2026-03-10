import mongoose from 'mongoose';

const connectDB = async (DATABASE_URL) => {
    try {
        await mongoose.connect(DATABASE_URL);
        console.log('connected....');
    } catch (error) {
        console.error(error);
    }
};

export default connectDB;
