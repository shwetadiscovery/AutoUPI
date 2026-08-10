import mongoose from 'mongoose';

const agentLogSchema = new mongoose.Schema({
  time: { type: String, required: true },
  action: { type: String, required: true },
  detail: { type: String, required: true },
  status: { type: String, default: 'done' }
}, { timestamps: true });

export default mongoose.models.AgentLog || mongoose.model('AgentLog', agentLogSchema);
