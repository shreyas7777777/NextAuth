import mongoose from 'mongoose';

export async function connect() {
  if (mongoose.connections[0].readyState) {
    console.log('Already connected to MongoDB.');
    return;
  }

  try {
    await mongoose.connect(process.env.MONGO_URI!);

    mongoose.connection.on('connected', () => {
      console.log('MongoDB connected successfully');
    });

    mongoose.connection.on('error', (err) => {
      console.error('MongoDB connection error:', err);
      process.exit(1);
    });

  } catch (error) {
    console.error('Initial connection error:', error);
    process.exit(1);
  }
}
