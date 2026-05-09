import mongoose from 'mongoose';

const connectDatabase = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/luxmall';
  await mongoose.connect(uri);
  console.log('Connected to MongoDB');
};

export default connectDatabase;
