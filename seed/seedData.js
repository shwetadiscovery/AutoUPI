import User from '../models/User.js';
import Transaction from '../models/Transaction.js';
import ScheduledTransfer from '../models/ScheduledTransfer.js';
import Notification from '../models/Notification.js';
import AgentLog from '../models/AgentLog.js';
import ApiService from '../models/ApiService.js';
import Beneficiary from '../models/Beneficiary.js';

export const initialData = {
  user: {
    name: 'Ridhi',
    email: 'ridhi@autoupi.io',
    balance: 184250,
    kycStatus: 'verified',
    maskedAadhaar: 'XXXX-XXXX-4892',
    riskProfile: 'low',
    transferLimit: 500000,
    transferUsed: 50000,
    totalSent: 87500
  },
  currentRate: 83.42,
  targetRate: 84.00,
  sevenDayRates: [82.80, 82.95, 83.10, 83.25, 83.05, 83.38, 83.42],
  sevenDayLabels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Today'],
  beneficiaries: [
    { beneficiaryId: 'BEN001', name: 'Rahul Sharma', identifier: 'rahul@upi', country: 'United States', flag: '🇺🇸', currency: 'USD', isSaved: true, recent: true, kycStatus: 'verified' },
    { beneficiaryId: 'BEN002', name: 'Priya Sharma', identifier: 'priya@upi', country: 'India', flag: '🇮🇳', currency: 'INR', isSaved: true, recent: true, kycStatus: 'verified' },
    { beneficiaryId: 'BEN003', name: 'ABC Services Ltd', identifier: 'abc@bizupi', country: 'United Kingdom', flag: '🇬🇧', currency: 'GBP', isSaved: true, recent: true, kycStatus: 'verified' },
    { beneficiaryId: 'BEN004', name: 'John Doe', identifier: 'john.doe@bankus', country: 'United States', flag: '🇺🇸', currency: 'USD', isSaved: true, recent: false, kycStatus: 'verified' },
    { beneficiaryId: 'BEN005', name: 'Sarah Smith', identifier: 'sarah@ukbank', country: 'United Kingdom', flag: '🇬🇧', currency: 'GBP', isSaved: true, recent: false, kycStatus: 'verified' }
  ],
  transactions: [
    { txnId: 'TXN001', recipient: 'John Doe', country: 'USA', flag: '🇺🇸', sendAmount: 50000, receiveAmount: 599.80, currency: 'USD', rate: 83.38, fee: 75, purpose: 'Family support', timingUsed: true, status: 'completed', date: '2025-01-15', type: 'international' },
    { txnId: 'TXN002', recipient: 'Sarah Smith', country: 'UK', flag: '🇬🇧', sendAmount: 12500, receiveAmount: 115.20, currency: 'GBP', rate: 108.50, fee: 50, purpose: 'Education', timingUsed: false, status: 'completed', date: '2025-01-12', type: 'international' },
    { txnId: 'TXN003', recipient: 'Wei Chen', country: 'Singapore', flag: '🇸🇬', sendAmount: 8200, receiveAmount: 133, currency: 'SGD', rate: 61.65, fee: 40, purpose: 'Business', timingUsed: false, status: 'pending', date: '2025-01-18', type: 'international' },
    { txnId: 'TXN004', recipient: 'Priya Sharma', country: 'India', flag: '🇮🇳', sendAmount: 5000, receiveAmount: 5000, currency: 'INR', rate: 1, fee: 0, purpose: 'Personal', timingUsed: false, status: 'completed', date: '2025-01-17', type: 'received' },
    { txnId: 'TXN005', recipient: 'Mike Johnson', country: 'USA', flag: '🇺🇸', sendAmount: 25000, receiveAmount: 298.50, currency: 'USD', rate: 83.75, fee: 60, purpose: 'Freelance', timingUsed: true, status: 'completed', date: '2025-01-10', type: 'international' }
  ],
  scheduledTransfers: [
    { schId: 'SCH001', recipient: 'John Doe', country: 'USA', flag: '🇺🇸', amount: 50000, targetRate: 84.00, currentRate: 83.42, status: 'monitoring', condition: 'rate', expiry: '2025-01-25', created: '2025-01-18', currency: 'USD' },
    { schId: 'SCH002', recipient: 'Sarah Smith', country: 'UK', flag: '🇬🇧', amount: 20000, targetRate: 107.50, currentRate: 108.50, status: 'scheduled', condition: 'time', scheduledTime: '2025-01-20T10:00:00', created: '2025-01-18', currency: 'GBP' }
  ],
  notifications: [
    { notifId: 'N1', type: 'rate-alert', title: 'Favourable transfer window', message: 'USD/INR has moved into your preferred range. Suggested action: Review your ₹50,000 USA transfer.', time: '2 min ago', read: false, action: 'transfer-opportunity', transferId: 'SCH001' },
    { notifId: 'N2', type: 'rate-target', title: 'Rate target reached', message: 'Your target of ₹84.00/USD has been reached for your scheduled transfer.', time: '5 min ago', read: false, action: 'transfer-opportunity', transferId: 'SCH001' },
    { notifId: 'N3', type: 'scheduled', title: 'Scheduled transfer ready', message: 'Your scheduled USA transfer is ready for confirmation.', time: '1 hour ago', read: false, action: null },
    { notifId: 'N4', type: 'agent', title: 'Agent payment completed', message: 'FX API payment of $0.002 USDC was settled successfully.', time: '2 hours ago', read: true, action: null },
    { notifId: 'N5', type: 'x402', title: 'x402 payment confirmed', message: 'Your autonomous API payment was successfully settled on Algorand.', time: '2 hours ago', read: true, action: null },
    { notifId: 'N6', type: 'expiry', title: 'Rate alert expiring soon', message: 'Your transfer timing alert expires tomorrow. Extend or execute your transfer.', time: '5 hours ago', read: true, action: null }
  ],
  agentActivity: [
    { time: '14:42:04', action: 'API response received', detail: 'FX rate data processed', status: 'done' },
    { time: '14:42:03', action: 'Algorand transaction confirmed', detail: 'USDC ASA settlement complete', status: 'done' },
    { time: '14:42:02', action: '$0.002 USDC authorized', detail: 'x402 payment initiated', status: 'done' },
    { time: '14:42:01', action: 'HTTP 402 received', detail: 'Payment required for FX API', status: 'done' },
    { time: '14:42:01', action: 'FX API requested', detail: 'Current USD/INR rate needed', status: 'done' },
    { time: '14:42:00', action: 'Monitoring USD/INR', detail: 'Checking rate conditions', status: 'done' },
    { time: '14:41:55', action: 'Rate target reached', detail: '₹84.00 threshold met', status: 'done' },
    { time: '14:41:50', action: 'Transfer recommendation generated', detail: 'Suggested favourable window', status: 'done' }
  ],
  agentWallet: {
    balance: 248.42,
    network: 'Algorand Testnet',
    asset: 'USDC ASA',
    address: 'ALGO7XK...R8F2A',
    dailyLimit: 10,
    dailySpent: 0.084
  },
  agentPayments: [
    { api: 'FX Rates API', amount: -0.002, time: '14:42:03', txHash: '0xf3a2...8b1c' },
    { api: 'Risk Assessment API', amount: -0.005, time: '14:42:05', txHash: '0x7c1d...4e2a' },
    { api: 'Tax & Fee API', amount: -0.003, time: '14:42:06', txHash: '0xa9b3...1f7d' },
    { api: 'Compliance Screening API', amount: -0.004, time: '14:42:08', txHash: '0xd2e8...6c3f' }
  ],
  apiMarketplace: [
    { name: 'FX Rates API', price: 0.002, responseTime: '45ms', reliability: '99.9%', category: 'Market Data', x402: true, calls: 847 },
    { name: 'Risk Assessment API', price: 0.005, responseTime: '120ms', reliability: '99.7%', category: 'Compliance', x402: true, calls: 423 },
    { name: 'Tax & Fee API', price: 0.003, responseTime: '80ms', reliability: '99.8%', category: 'Calculation', x402: true, calls: 651 },
    { name: 'Currency Conversion API', price: 0.001, responseTime: '30ms', reliability: '99.9%', category: 'Market Data', x402: true, calls: 1204 },
    { name: 'Compliance Screening API', price: 0.004, responseTime: '200ms', reliability: '99.5%', category: 'Compliance', x402: true, calls: 312 }
  ],
  chatResponses: {
    'how much': 'For a ₹50,000 transfer to the USA at the current rate of ₹83.42/USD, the estimated recipient amount is $599.80 after a ₹75 fee.',
    'fx rate': 'The current USD/INR rate is ₹83.42. The 7-day average is ₹83.21.',
    'good time': 'Your current estimated USD/INR rate is ₹83.42. Your recent monitored range is ₹82.90–₹84.00. You can either send now or ask AutoUPI to monitor for a more favourable rate.',
    'rate alert': "Done. I'll monitor the selected rate condition for your ₹50,000 USA transfer for the next 7 days.",
    'scheduled': 'You have 2 scheduled transfers:\n\n1. USA — ₹50,000 (Monitoring for ₹84.00/USD)\n2. UK — ₹20,000 (Scheduled for Jan 20, 10:00 AM)',
    'pending': 'Your Singapore transfer of ₹8,200 is pending settlement. This typically completes within 1-2 business hours. The transfer is currently undergoing compliance review.',
    'cancel': 'Which scheduled transfer would you like to cancel?\n\n1. USA — ₹50,000 (Monitoring)\n2. UK — ₹20,000 (Scheduled for Jan 20)',
    'limit': 'The single transaction limit is ₹5,00,000. Your daily available limit is ₹5,00,000.',
    'kyc': 'Identity verification (KYC) requires validating your masked Aadhaar & bank details. Once verified, instant international transfers are enabled.'
  }
};

export const seedDatabase = async (isMongoConnected) => {
  if (!isMongoConnected) return;

  try {
    const userCount = await User.countDocuments();
    if (userCount === 0) {
      await User.create(initialData.user);
      await Transaction.insertMany(initialData.transactions);
      await ScheduledTransfer.insertMany(initialData.scheduledTransfers);
      await Notification.insertMany(initialData.notifications);
      await AgentLog.insertMany(initialData.agentActivity);
      await ApiService.insertMany(initialData.apiMarketplace);
      await Beneficiary.insertMany(initialData.beneficiaries);
      console.log('[MongoDB Seeded]: Phase 2 initial datasets populated successfully.');
    }
  } catch (err) {
    console.error('[MongoDB Seed Error]:', err.message);
  }
};
