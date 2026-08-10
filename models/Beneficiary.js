import mongoose from 'mongoose';

const beneficiarySchema = new mongoose.Schema({
  beneficiaryId: { type: String, required: true },
  name: { type: String, required: true },
  identifier: { type: String, required: true }, // e.g. "rahul@upi" or "**** 4829"
  country: { type: String, required: true },
  flag: { type: String, default: '🇮🇳' },
  currency: { type: String, default: 'INR' },
  isSaved: { type: Boolean, default: true },
  recent: { type: Boolean, default: false },
  kycStatus: { type: String, default: 'verified' }
}, { timestamps: true });

export default mongoose.models.Beneficiary || mongoose.model('Beneficiary', beneficiarySchema);
