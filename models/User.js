import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, default: 'Ridhi' },
  email: { type: String, default: 'ridhi@autoupi.io' },
  balance: { type: Number, default: 184250 },
  kycStatus: { type: String, enum: ['not_started', 'pending', 'verified', 'failed'], default: 'verified' },
  maskedAadhaar: { type: String, default: 'XXXX-XXXX-4892' },
  riskProfile: { type: String, default: 'low' },
  transferLimit: { type: Number, default: 500000 },
  transferUsed: { type: Number, default: 50000 },
  totalSent: { type: Number, default: 87500 }
}, { timestamps: true });

export default mongoose.models.User || mongoose.model('User', userSchema);
