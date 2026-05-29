import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide your name'],
  },
  email: {
    type: String,
    required: [true, 'Please provide your email'],
    unique: true,
  },
  password: {
    type: String,
    // Password is not required if they sign up via Google
  },
  image: {
    type: String,
  },
  role: {
    type: String,
    enum: ['Buyer', 'Owner', 'Agent'],
    default: 'Buyer',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.User || mongoose.model('User', UserSchema);
