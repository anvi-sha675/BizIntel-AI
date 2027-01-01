import mongoose from 'mongoose'

export default async function connectDB() {
  if (!process.env.MONGODB_URI) return console.warn('MONGODB_URI not set, skipping database connection')
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('MongoDB connected')
  } catch (error) {
    console.error('MongoDB connection failed:', error.message)
  }
}
