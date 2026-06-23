import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  passwordHash: {
    type: String,
    required: false 
  },
  fullName: {
    type: String,
    required: true,
    trim: true
  },
  role: {
    type: String,
    enum: ['buyer', 'seller'],
    required: true
  },
  status: {
    type: String,
    enum: ['active', 'suspended', 'pending'],
    default: 'active'
  },
  
  authProvider: {
    type: String,
    enum: ['local', 'google'],
    default: 'local'
  },
  googleId: {
    type: String,
    default: null
  },
  avatarUrl: {
    type: String,
    default: null
  },

  profile: {
    phone: { type: String, default: '' },
    companyName: { type: String, default: '' },
    eik: { type: String, default: '' },
    investorType: { 
      type: String, 
      enum: ['individual', 'corporate', ''], 
      default: '' 
    }
  },

  kyc: {
    isVerified: { type: Boolean, default: false },
    verifiedAt: { type: Date, default: null }
  }
}, {
  timestamps: true 
});

export default mongoose.model('User', UserSchema);
