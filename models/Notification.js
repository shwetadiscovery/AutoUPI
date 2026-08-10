import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema({
  notifId: { type: String, required: true },
  type: { type: String, default: 'rate-alert' },
  title: { type: String, required: true },
  message: { type: String, required: true },
  time: { type: String, default: 'Just now' },
  read: { type: Boolean, default: false },
  action: { type: String, default: null },
  transferId: { type: String, default: null }
}, { timestamps: true });

export default mongoose.models.Notification || mongoose.model('Notification', notificationSchema);
