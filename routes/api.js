import express from 'express';
import { initialData } from '../seed/seedData.js';
import User from '../models/User.js';
import Transaction from '../models/Transaction.js';
import ScheduledTransfer from '../models/ScheduledTransfer.js';
import Notification from '../models/Notification.js';
import AgentLog from '../models/AgentLog.js';
import ApiService from '../models/ApiService.js';
import Beneficiary from '../models/Beneficiary.js';
import { getBestTimeRecommendation } from '../services/timingService.js';
import { validateTransferRisk } from '../services/riskService.js';
import { getCountryInsights, getAllCountries } from '../services/countryService.js';

const router = express.Router();

// Helper state for in-memory fallback
let memoryState = JSON.parse(JSON.stringify(initialData));

// Health Check
router.get('/health', (req, res) => {
  res.json({ status: 'ok', phase: 'Phase 2 Core Product Features', timestamp: new Date().toISOString() });
});

// GET /api/user
router.get('/user', async (req, res) => {
  try {
    const user = await User.findOne();
    if (user) return res.json(user);
  } catch (e) {}
  res.json(memoryState.user);
});

// POST /api/kyc/verify-aadhaar (Mock Aadhaar Verification)
router.post('/kyc/verify-aadhaar', async (req, res) => {
  const { aadhaarNumber } = req.body;
  if (!aadhaarNumber || aadhaarNumber.replace(/\D/g, '').length < 12) {
    return res.status(400).json({ error: 'Please enter a valid 12-digit Aadhaar number for mock verification.' });
  }

  const masked = `XXXX-XXXX-${aadhaarNumber.slice(-4)}`;
  try {
    const updated = await User.findOneAndUpdate({}, { kycStatus: 'verified', maskedAadhaar: masked }, { new: true });
    if (updated) return res.json(updated);
  } catch (e) {}

  memoryState.user.kycStatus = 'verified';
  memoryState.user.maskedAadhaar = masked;
  res.json(memoryState.user);
});

// GET /api/beneficiaries
router.get('/beneficiaries', async (req, res) => {
  try {
    const list = await Beneficiary.find();
    if (list && list.length > 0) return res.json(list);
  } catch (e) {}
  res.json(memoryState.beneficiaries);
});

// POST /api/beneficiaries
router.post('/beneficiaries', async (req, res) => {
  const { name, identifier, country, flag, currency } = req.body;
  if (!name || !identifier) {
    return res.status(400).json({ error: 'Beneficiary name and identifier/UPI ID are required.' });
  }

  const newBen = {
    beneficiaryId: 'BEN' + Date.now(),
    name,
    identifier,
    country: country || 'United States',
    flag: flag || '🇺🇸',
    currency: currency || 'USD',
    isSaved: true,
    recent: true,
    kycStatus: 'verified'
  };

  try {
    const created = await Beneficiary.create(newBen);
    return res.status(201).json(created);
  } catch (e) {
    memoryState.beneficiaries.unshift(newBen);
    return res.status(201).json(newBen);
  }
});

// GET /api/timing/best-time
router.get('/timing/best-time', (req, res) => {
  const amount = Number(req.query.amount) || 50000;
  const recommendation = getBestTimeRecommendation(amount);
  res.json(recommendation);
});

// GET /api/countries
router.get('/countries', (req, res) => {
  res.json(getAllCountries());
});

// GET /api/countries/:code/insights
router.get('/countries/:code/insights', (req, res) => {
  const insights = getCountryInsights(req.params.code);
  res.json(insights);
});

// GET /api/transactions
router.get('/transactions', async (req, res) => {
  try {
    const txs = await Transaction.find().sort({ createdAt: -1 });
    if (txs && txs.length > 0) return res.json(txs);
  } catch (e) {}
  res.json(memoryState.transactions);
});

// POST /api/transfers (With Strict Risk & ₹5,00,000 Validation)
router.post('/transfers', async (req, res) => {
  const { recipient, country, sendAmount, purpose, timing, scheduledTime } = req.body;

  let currentUser = memoryState.user;
  try {
    const u = await User.findOne();
    if (u) currentUser = u;
  } catch (e) {}

  // Risk Check
  const riskCheck = validateTransferRisk({
    amount: sendAmount,
    user: currentUser,
    recipient,
    currency: country ? country.currency : 'USD'
  });

  if (!riskCheck.valid) {
    return res.status(400).json({ error: riskCheck.error });
  }

  const currentRate = memoryState.currentRate;
  const receiveAmount = (sendAmount / currentRate).toFixed(2);
  const fee = 75;

  const newTxn = {
    txnId: 'TXN' + Date.now(),
    recipient: typeof recipient === 'object' ? recipient.name : (recipient || 'John Doe'),
    country: country ? country.name : 'USA',
    flag: country ? country.flag : '🇺🇸',
    sendAmount: Number(sendAmount),
    receiveAmount: Number(receiveAmount),
    currency: country ? country.currency : 'USD',
    rate: currentRate,
    fee,
    purpose: purpose || 'Family support',
    timingUsed: timing === 'smart' || timing === 'suggested',
    status: timing === 'schedule' ? 'pending' : 'completed',
    date: new Date().toISOString().split('T')[0],
    type: 'international'
  };

  try {
    const created = await Transaction.create(newTxn);
    await User.updateOne({}, { 
      $inc: { balance: -newTxn.sendAmount, transferUsed: newTxn.sendAmount, totalSent: newTxn.sendAmount } 
    });
    return res.status(201).json(created);
  } catch (e) {
    memoryState.transactions.unshift(newTxn);
    memoryState.user.balance -= newTxn.sendAmount;
    memoryState.user.transferUsed += newTxn.sendAmount;
    memoryState.user.totalSent += newTxn.sendAmount;
    return res.status(201).json(newTxn);
  }
});

// GET /api/scheduled-transfers
router.get('/scheduled-transfers', async (req, res) => {
  try {
    const list = await ScheduledTransfer.find();
    if (list && list.length > 0) return res.json(list);
  } catch (e) {}
  res.json(memoryState.scheduledTransfers);
});

// POST /api/scheduled-transfers
router.post('/scheduled-transfers', async (req, res) => {
  const { recipient, country, amount, targetRate, condition, expiry, scheduledTime } = req.body;

  let currentUser = memoryState.user;
  try {
    const u = await User.findOne();
    if (u) currentUser = u;
  } catch (e) {}

  const riskCheck = validateTransferRisk({
    amount,
    user: currentUser,
    recipient: recipient ? (typeof recipient === 'object' ? recipient.name : recipient) : 'Scheduled Transfer',
    currency: country ? country.currency : 'USD'
  });

  if (!riskCheck.valid) {
    return res.status(400).json({ error: riskCheck.error });
  }

  const newItem = {
    schId: 'SCH' + Date.now(),
    recipient: typeof recipient === 'object' ? recipient.name : (recipient || 'John Doe'),
    country: country ? (typeof country === 'object' ? country.name : country) : 'USA',
    flag: country ? (typeof country === 'object' ? country.flag : '🇺🇸') : '🇺🇸',
    amount: Number(amount) || 50000,
    targetRate: Number(targetRate) || 84.00,
    currentRate: memoryState.currentRate,
    status: 'monitoring',
    condition: condition || 'rate',
    expiry: expiry ? `${expiry} days` : '7 days',
    scheduledTime: scheduledTime || 'Today, 7:00 PM – 9:00 PM',
    created: new Date().toISOString().split('T')[0],
    currency: country ? (typeof country === 'object' ? country.currency : 'USD') : 'USD'
  };

  try {
    const created = await ScheduledTransfer.create(newItem);
    return res.status(201).json(created);
  } catch (e) {
    memoryState.scheduledTransfers.push(newItem);
    return res.status(201).json(newItem);
  }
});

// PATCH /api/scheduled-transfers/:id
router.patch('/scheduled-transfers/:id', async (req, res) => {
  const { id } = req.params;
  const updates = req.body;
  try {
    await ScheduledTransfer.updateOne({ schId: id }, updates);
  } catch (e) {}
  const target = memoryState.scheduledTransfers.find(s => s.schId === id);
  if (target) Object.assign(target, updates);
  res.json({ message: 'Scheduled transfer updated successfully' });
});

// DELETE /api/scheduled-transfers/:id
router.delete('/scheduled-transfers/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await ScheduledTransfer.deleteOne({ schId: id });
  } catch (e) {}
  memoryState.scheduledTransfers = memoryState.scheduledTransfers.filter(s => s.schId !== id);
  res.json({ message: 'Deleted successfully' });
});

// GET /api/notifications
router.get('/notifications', async (req, res) => {
  try {
    const notifs = await Notification.find().sort({ createdAt: -1 });
    if (notifs && notifs.length > 0) return res.json(notifs);
  } catch (e) {}
  res.json(memoryState.notifications);
});

// PATCH /api/notifications/read-all
router.patch('/notifications/read-all', async (req, res) => {
  try {
    await Notification.updateMany({}, { read: true });
  } catch (e) {}
  memoryState.notifications.forEach(n => n.read = true);
  res.json({ message: 'All marked as read' });
});

// PATCH /api/notifications/:id/read
router.patch('/notifications/:id/read', async (req, res) => {
  const { id } = req.params;
  try {
    await Notification.updateOne({ notifId: id }, { read: true });
  } catch (e) {}
  const target = memoryState.notifications.find(n => n.notifId === id);
  if (target) target.read = true;
  res.json({ message: 'Marked as read' });
});

// GET /api/rates
router.get('/rates', (req, res) => {
  res.json({
    currentRate: memoryState.currentRate,
    targetRate: memoryState.targetRate,
    sevenDayRates: memoryState.sevenDayRates,
    sevenDayLabels: memoryState.sevenDayLabels,
    countries: memoryState.countries
  });
});

// GET /api/agent
router.get('/agent', async (req, res) => {
  let activity = memoryState.agentActivity;
  let marketplace = memoryState.apiMarketplace;

  try {
    const logs = await AgentLog.find();
    if (logs && logs.length > 0) activity = logs;
    const apis = await ApiService.find();
    if (apis && apis.length > 0) marketplace = apis;
  } catch (e) {}

  res.json({
    wallet: memoryState.agentWallet,
    payments: memoryState.agentPayments,
    activity,
    marketplace
  });
});

// POST /api/chat/support (AI FAQ Support Assistant)
router.post('/chat/support', (req, res) => {
  const { message } = req.body;
  const lower = (message || '').toLowerCase();
  let response = 'I am AutoUPI Payment Support Assistant. How can I help you with your transfers, limits, or timing today?';

  if (lower.includes('limit') || lower.includes('max')) {
    response = memoryState.chatResponses['limit'];
  } else if (lower.includes('kyc') || lower.includes('aadhaar') || lower.includes('verify')) {
    response = memoryState.chatResponses['kyc'];
  } else if (lower.includes('how much') || lower.includes('receive')) {
    response = memoryState.chatResponses['how much'];
  } else if (lower.includes('fx rate') || lower.includes('rate')) {
    response = memoryState.chatResponses['fx rate'];
  } else if (lower.includes('good time') || lower.includes('best time') || lower.includes('window')) {
    response = memoryState.chatResponses['good time'];
  } else if (lower.includes('scheduled') || lower.includes('pending')) {
    response = memoryState.chatResponses['scheduled'];
  } else if (lower.includes('cancel')) {
    response = memoryState.chatResponses['cancel'];
  }

  res.json({
    role: 'bot',
    text: response,
    disclaimer: 'Informational support assistant — not financial advice.'
  });
});

// POST /api/chat (Legacy route compatibility)
router.post('/chat', (req, res) => {
  const { message } = req.body;
  const lower = (message || '').toLowerCase();
  let response = 'I can help with payment-related questions. Try asking about FX rates, transfer timing, or your scheduled payments.';
  if (lower.includes('limit')) response = memoryState.chatResponses['limit'];
  else if (lower.includes('how much')) response = memoryState.chatResponses['how much'];
  else if (lower.includes('fx rate')) response = memoryState.chatResponses['fx rate'];
  else if (lower.includes('good time')) response = memoryState.chatResponses['good time'];
  res.json({ role: 'bot', text: response });
});

// POST /api/demo/run
router.post('/demo/run', (req, res) => {
  const now = new Date().toLocaleTimeString('en-GB');
  const newLog = { time: now, action: 'Autonomous Transfer Simulation', detail: 'Executed 10-step x402 payment lifecycle', status: 'done' };
  memoryState.agentActivity.unshift(newLog);
  res.json({ success: true, log: newLog });
});

export default router;
