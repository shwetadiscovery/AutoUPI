import mongoose from 'mongoose';

const apiServiceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  responseTime: { type: String, default: '45ms' },
  reliability: { type: String, default: '99.9%' },
  category: { type: String, default: 'Market Data' },
  x402: { type: Boolean, default: true },
  calls: { type: Number, default: 0 }
}, { timestamps: true });

export default mongoose.models.ApiService || mongoose.model('ApiService', apiServiceSchema);
