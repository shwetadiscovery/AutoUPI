import mongoose from 'mongoose';

const transactionSchema = new mongoose.Schema({
  txnId: { type: String, required: true },
  recipient: { type: String, required: true },
  country: { type: String, required: true },
  flag: { type: String, default: '🇺🇸' },
  sendAmount: { type: Number, required: true },
  receiveAmount: { type: Number, required: true },
  currency: { type: String, default: 'USD' },
  rate: { type: Number, default: 83.42 },
  fee: { type: Number, default: 75 },
  purpose: { type: String, default: 'Family support' },
  timingUsed: { type: Boolean, default: false },
  status: { type: String, enum: ['completed', 'pending', 'failed', 'cancelled'], default: 'completed' },
  date: { type: String, default: () => new Date().toISOString().split('T')[0] },
  type: { type: String, enum: ['international', 'received'], default: 'international' }
}, { timestamps: true });

export default mongoose.models.Transaction || mongoose.model('Transaction', transactionSchema);
