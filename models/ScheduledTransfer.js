import mongoose from 'mongoose';

const scheduledTransferSchema = new mongoose.Schema({
  schId: { type: String, required: true },
  recipient: { type: String, default: 'John Doe' },
  country: { type: String, required: true },
  flag: { type: String, default: '🇺🇸' },
  amount: { type: Number, required: true },
  targetRate: { type: Number, required: true },
  currentRate: { type: Number, default: 83.42 },
  status: { type: String, enum: ['monitoring', 'scheduled', 'triggered', 'completed', 'cancelled'], default: 'monitoring' },
  condition: { type: String, enum: ['rate', 'time'], default: 'rate' },
  expiry: { type: String },
  scheduledTime: { type: String },
  created: { type: String, default: () => new Date().toISOString().split('T')[0] },
  currency: { type: String, default: 'USD' }
}, { timestamps: true });

export default mongoose.models.ScheduledTransfer || mongoose.model('ScheduledTransfer', scheduledTransferSchema);
