export const validateTransferRisk = ({ amount, user, recipient, currency }) => {
  const MAX_LIMIT = 500000;

  if (!amount || Number(amount) <= 0) {
    return { valid: false, error: 'Transfer amount must be greater than ₹0.' };
  }

  if (Number(amount) > MAX_LIMIT) {
    return { 
      valid: false, 
      error: `Single transaction limit of ₹${MAX_LIMIT.toLocaleString('en-IN')} exceeded. Please reduce transfer amount.` 
    };
  }

  if (user && user.kycStatus !== 'verified') {
    return { 
      valid: false, 
      error: 'KYC identity verification required. Please complete verification before sending money.' 
    };
  }

  if (user && user.balance < Number(amount)) {
    return { 
      valid: false, 
      error: `Insufficient balance. Available balance is ₹${user.balance.toLocaleString('en-IN')}.` 
    };
  }

  if (!recipient) {
    return { valid: false, error: 'Please select a valid beneficiary recipient.' };
  }

  return { valid: true, riskLevel: 'Low', checkTimestamp: new Date().toISOString() };
};
