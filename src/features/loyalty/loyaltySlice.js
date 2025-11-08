import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: {
    id: 'user123',
    name: 'John Doe',
    email: 'john.doe@example.com',
    joinDate: '2024-01-01',
  },
  points: parseInt(localStorage.getItem('loyaltyPoints') || '250'),
  tier: 'Silver', // Bronze, Silver, Gold, Platinum
  totalSpent: parseFloat(localStorage.getItem('totalSpent') || '450.00'),
  referralCode: 'JOHN2024',
  referrals: JSON.parse(localStorage.getItem('referrals') || '[]'),
  transactions: JSON.parse(localStorage.getItem('loyaltyTransactions') || '[]'),
  rewards: [
    {
      id: 1,
      title: '$5 Off Next Purchase',
      description: 'Get $5 off your next order of $25 or more',
      pointsCost: 100,
      type: 'discount',
      value: 5,
      icon: '💰',
    },
    {
      id: 2,
      title: 'Free Shipping',
      description: 'Free shipping on your next order',
      pointsCost: 150,
      type: 'shipping',
      value: 0,
      icon: '🚚',
    },
    {
      id: 3,
      title: '$10 Off Next Purchase',
      description: 'Get $10 off your next order of $50 or more',
      pointsCost: 200,
      type: 'discount',
      value: 10,
      icon: '💸',
    },
    {
      id: 4,
      title: '20% Off Everything',
      description: 'Get 20% off your entire order',
      pointsCost: 500,
      type: 'percentage',
      value: 20,
      icon: '🎉',
    },
    {
      id: 5,
      title: 'VIP Customer Support',
      description: 'Priority customer support for 30 days',
      pointsCost: 300,
      type: 'service',
      value: 30,
      icon: '👑',
    },
  ],
  redeemedRewards: JSON.parse(localStorage.getItem('redeemedRewards') || '[]'),
};

const loyaltySlice = createSlice({
  name: 'loyalty',
  initialState,
  reducers: {
    addPoints(state, action) {
      const { points, reason, orderId } = action.payload;
      state.points += points;
      
      const transaction = {
        id: Date.now(),
        type: 'earned',
        points,
        reason,
        orderId,
        date: new Date().toISOString(),
      };
      
      state.transactions.unshift(transaction);
      
      // Update tier based on total spent
      state.totalSpent += action.payload.amount || 0;
      state.tier = calculateTier(state.totalSpent);
      
      // Save to localStorage
      localStorage.setItem('loyaltyPoints', state.points.toString());
      localStorage.setItem('totalSpent', state.totalSpent.toString());
      localStorage.setItem('loyaltyTransactions', JSON.stringify(state.transactions));
    },
    
    redeemReward(state, action) {
      const { rewardId, pointsCost } = action.payload;
      const reward = state.rewards.find(r => r.id === rewardId);
      
      if (reward && state.points >= pointsCost) {
        state.points -= pointsCost;
        
        const redeemedReward = {
          ...reward,
          redeemedAt: new Date().toISOString(),
          redeemedId: Date.now(),
        };
        
        state.redeemedRewards.unshift(redeemedReward);
        
        const transaction = {
          id: Date.now(),
          type: 'redeemed',
          points: -pointsCost,
          reason: `Redeemed: ${reward.title}`,
          date: new Date().toISOString(),
        };
        
        state.transactions.unshift(transaction);
        
        // Save to localStorage
        localStorage.setItem('loyaltyPoints', state.points.toString());
        localStorage.setItem('redeemedRewards', JSON.stringify(state.redeemedRewards));
        localStorage.setItem('loyaltyTransactions', JSON.stringify(state.transactions));
      }
    },
    
    addReferral(state, action) {
      const { referredEmail, referredName } = action.payload;
      const referral = {
        id: Date.now(),
        email: referredEmail,
        name: referredName,
        date: new Date().toISOString(),
        status: 'pending', // pending, completed
        pointsEarned: 0,
      };
      
      state.referrals.unshift(referral);
      localStorage.setItem('referrals', JSON.stringify(state.referrals));
    },
    
    completeReferral(state, action) {
      const { referralId, pointsEarned } = action.payload;
      const referral = state.referrals.find(r => r.id === referralId);
      
      if (referral) {
        referral.status = 'completed';
        referral.pointsEarned = pointsEarned;
        state.points += pointsEarned;
        
        const transaction = {
          id: Date.now(),
          type: 'earned',
          points: pointsEarned,
          reason: `Referral bonus: ${referral.name}`,
          date: new Date().toISOString(),
        };
        
        state.transactions.unshift(transaction);
        
        localStorage.setItem('referrals', JSON.stringify(state.referrals));
        localStorage.setItem('loyaltyPoints', state.points.toString());
        localStorage.setItem('loyaltyTransactions', JSON.stringify(state.transactions));
      }
    },
    
    updateTier(state) {
      state.tier = calculateTier(state.totalSpent);
    },
  },
});

const calculateTier = (totalSpent) => {
  if (totalSpent >= 1000) return 'Platinum';
  if (totalSpent >= 500) return 'Gold';
  if (totalSpent >= 200) return 'Silver';
  return 'Bronze';
};

export const {
  addPoints,
  redeemReward,
  addReferral,
  completeReferral,
  updateTier,
} = loyaltySlice.actions;

export default loyaltySlice.reducer;

// Selectors
export const selectLoyaltyPoints = (state) => state.loyalty.points;
export const selectLoyaltyTier = (state) => state.loyalty.tier;
export const selectLoyaltyUser = (state) => state.loyalty.user;
export const selectLoyaltyRewards = (state) => state.loyalty.rewards;
export const selectRedeemedRewards = (state) => state.loyalty.redeemedRewards;
export const selectReferrals = (state) => state.loyalty.referrals;
export const selectLoyaltyTransactions = (state) => state.loyalty.transactions;
export const selectTotalSpent = (state) => state.loyalty.totalSpent;
export const selectReferralCode = (state) => state.loyalty.referralCode;