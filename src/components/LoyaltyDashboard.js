import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  selectLoyaltyPoints,
  selectLoyaltyTier,
  selectLoyaltyUser,
  selectLoyaltyRewards,
  selectRedeemedRewards,
  selectReferrals,
  selectLoyaltyTransactions,
  selectTotalSpent,
  selectReferralCode,
  redeemReward,
  addReferral,
} from '../features/loyalty/loyaltySlice';
import { addNotification } from '../features/notifications/notificationsSlice';

const LoyaltyDashboard = ({ onClose }) => {
  const dispatch = useDispatch();
  const points = useSelector(selectLoyaltyPoints);
  const tier = useSelector(selectLoyaltyTier);
  const user = useSelector(selectLoyaltyUser);
  const rewards = useSelector(selectLoyaltyRewards);
  const redeemedRewards = useSelector(selectRedeemedRewards);
  const referrals = useSelector(selectReferrals);
  const transactions = useSelector(selectLoyaltyTransactions);
  const totalSpent = useSelector(selectTotalSpent);
  const referralCode = useSelector(selectReferralCode);

  const [activeTab, setActiveTab] = useState('overview');
  const [referralEmail, setReferralEmail] = useState('');
  const [referralName, setReferralName] = useState('');

  const getTierColor = (tier) => {
    const colors = {
      Bronze: '#cd7f32',
      Silver: '#c0c0c0',
      Gold: '#ffd700',
      Platinum: '#e5e4e2',
    };
    return colors[tier] || '#6c757d';
  };

  const getTierProgress = () => {
    const thresholds = { Bronze: 0, Silver: 200, Gold: 500, Platinum: 1000 };
    const currentThreshold = thresholds[tier];
    const nextTier = tier === 'Platinum' ? null : 
      tier === 'Gold' ? 'Platinum' : 
      tier === 'Silver' ? 'Gold' : 'Silver';
    
    if (!nextTier) return { progress: 100, nextThreshold: null };
    
    const nextThreshold = thresholds[nextTier];
    const progress = ((totalSpent - currentThreshold) / (nextThreshold - currentThreshold)) * 100;
    
    return { progress: Math.min(progress, 100), nextThreshold, nextTier };
  };

  const handleRedeemReward = (reward) => {
    if (points >= reward.pointsCost) {
      dispatch(redeemReward({
        rewardId: reward.id,
        pointsCost: reward.pointsCost,
      }));
      
      dispatch(addNotification({
        type: 'success',
        message: `Successfully redeemed: ${reward.title}`,
        duration: 3000,
      }));
    } else {
      dispatch(addNotification({
        type: 'error',
        message: 'Insufficient points to redeem this reward',
        duration: 3000,
      }));
    }
  };

  const handleSendReferral = (e) => {
    e.preventDefault();
    if (referralEmail && referralName) {
      dispatch(addReferral({
        referredEmail: referralEmail,
        referredName: referralName,
      }));
      
      dispatch(addNotification({
        type: 'success',
        message: `Referral sent to ${referralName}!`,
        duration: 3000,
      }));
      
      setReferralEmail('');
      setReferralName('');
    }
  };

  const copyReferralCode = () => {
    navigator.clipboard.writeText(referralCode);
    dispatch(addNotification({
      type: 'success',
      message: 'Referral code copied to clipboard!',
      duration: 2000,
    }));
  };

  const { progress, nextThreshold, nextTier } = getTierProgress();

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <div style={styles.header}>
          <h2 style={styles.title}>Loyalty Dashboard</h2>
          <button onClick={onClose} style={styles.closeButton}>×</button>
        </div>

        <div style={styles.content}>
          {/* Tabs */}
          <div style={styles.tabs}>
            {['overview', 'rewards', 'referrals', 'history'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  ...styles.tab,
                  ...(activeTab === tab ? styles.activeTab : {}),
                }}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div style={styles.tabContent}>
              {/* User Stats */}
              <div style={styles.statsGrid}>
                <div style={styles.statCard}>
                  <div style={styles.statIcon}>💎</div>
                  <div style={styles.statInfo}>
                    <h3 style={{color: getTierColor(tier)}}>{tier} Member</h3>
                    <p>Current Tier</p>
                  </div>
                </div>
                
                <div style={styles.statCard}>
                  <div style={styles.statIcon}>⭐</div>
                  <div style={styles.statInfo}>
                    <h3>{points}</h3>
                    <p>Loyalty Points</p>
                  </div>
                </div>
                
                <div style={styles.statCard}>
                  <div style={styles.statIcon}>💰</div>
                  <div style={styles.statInfo}>
                    <h3>${totalSpent.toFixed(2)}</h3>
                    <p>Total Spent</p>
                  </div>
                </div>
                
                <div style={styles.statCard}>
                  <div style={styles.statIcon}>👥</div>
                  <div style={styles.statInfo}>
                    <h3>{referrals.length}</h3>
                    <p>Referrals</p>
                  </div>
                </div>
              </div>

              {/* Tier Progress */}
              {nextTier && (
                <div style={styles.tierProgress}>
                  <h3>Progress to {nextTier}</h3>
                  <div style={styles.progressBar}>
                    <div 
                      style={{
                        ...styles.progressFill,
                        width: `${progress}%`,
                        backgroundColor: getTierColor(nextTier),
                      }}
                    />
                  </div>
                  <p>
                    Spend ${(nextThreshold - totalSpent).toFixed(2)} more to reach {nextTier} tier
                  </p>
                </div>
              )}

              {/* Quick Actions */}
              <div style={styles.quickActions}>
                <h3>Quick Actions</h3>
                <div style={styles.actionButtons}>
                  <button 
                    onClick={() => setActiveTab('rewards')}
                    style={styles.actionButton}
                  >
                    🎁 Browse Rewards
                  </button>
                  <button 
                    onClick={() => setActiveTab('referrals')}
                    style={styles.actionButton}
                  >
                    👥 Refer Friends
                  </button>
                  <button 
                    onClick={() => setActiveTab('history')}
                    style={styles.actionButton}
                  >
                    📊 View History
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Rewards Tab */}
          {activeTab === 'rewards' && (
            <div style={styles.tabContent}>
              <h3>Available Rewards</h3>
              <div style={styles.rewardsGrid}>
                {rewards.map((reward) => (
                  <div key={reward.id} style={styles.rewardCard}>
                    <div style={styles.rewardIcon}>{reward.icon}</div>
                    <h4>{reward.title}</h4>
                    <p>{reward.description}</p>
                    <div style={styles.rewardCost}>
                      {reward.pointsCost} points
                    </div>
                    <button
                      onClick={() => handleRedeemReward(reward)}
                      disabled={points < reward.pointsCost}
                      style={{
                        ...styles.redeemButton,
                        ...(points < reward.pointsCost ? styles.disabledButton : {}),
                      }}
                    >
                      {points >= reward.pointsCost ? 'Redeem' : 'Insufficient Points'}
                    </button>
                  </div>
                ))}
              </div>

              {redeemedRewards.length > 0 && (
                <div style={styles.redeemedSection}>
                  <h3>Recently Redeemed</h3>
                  <div style={styles.redeemedList}>
                    {redeemedRewards.slice(0, 3).map((reward) => (
                      <div key={reward.redeemedId} style={styles.redeemedItem}>
                        <span>{reward.icon} {reward.title}</span>
                        <span>{new Date(reward.redeemedAt).toLocaleDateString()}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Referrals Tab */}
          {activeTab === 'referrals' && (
            <div style={styles.tabContent}>
              <div style={styles.referralSection}>
                <h3>Refer Friends & Earn Points</h3>
                <p>Earn 50 points for each friend who makes their first purchase!</p>
                
                <div style={styles.referralCode}>
                  <h4>Your Referral Code</h4>
                  <div style={styles.codeContainer}>
                    <span style={styles.code}>{referralCode}</span>
                    <button onClick={copyReferralCode} style={styles.copyButton}>
                      📋 Copy
                    </button>
                  </div>
                </div>

                <form onSubmit={handleSendReferral} style={styles.referralForm}>
                  <h4>Send Referral</h4>
                  <input
                    type="text"
                    placeholder="Friend's Name"
                    value={referralName}
                    onChange={(e) => setReferralName(e.target.value)}
                    style={styles.input}
                    required
                  />
                  <input
                    type="email"
                    placeholder="Friend's Email"
                    value={referralEmail}
                    onChange={(e) => setReferralEmail(e.target.value)}
                    style={styles.input}
                    required
                  />
                  <button type="submit" style={styles.sendButton}>
                    Send Referral
                  </button>
                </form>

                <div style={styles.referralsList}>
                  <h4>Your Referrals</h4>
                  {referrals.length === 0 ? (
                    <p>No referrals yet. Start referring friends!</p>
                  ) : (
                    referrals.map((referral) => (
                      <div key={referral.id} style={styles.referralItem}>
                        <div>
                          <strong>{referral.name}</strong>
                          <br />
                          <small>{referral.email}</small>
                        </div>
                        <div style={styles.referralStatus}>
                          <span style={{
                            ...styles.statusBadge,
                            backgroundColor: referral.status === 'completed' ? '#28a745' : '#ffc107',
                          }}>
                            {referral.status}
                          </span>
                          {referral.status === 'completed' && (
                            <span style={styles.pointsEarned}>
                              +{referral.pointsEarned} pts
                            </span>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}

          {/* History Tab */}
          {activeTab === 'history' && (
            <div style={styles.tabContent}>
              <h3>Points History</h3>
              <div style={styles.historyList}>
                {transactions.length === 0 ? (
                  <p>No transactions yet.</p>
                ) : (
                  transactions.map((transaction) => (
                    <div key={transaction.id} style={styles.historyItem}>
                      <div style={styles.transactionInfo}>
                        <strong>{transaction.reason}</strong>
                        <small>{new Date(transaction.date).toLocaleDateString()}</small>
                      </div>
                      <div style={{
                        ...styles.pointsChange,
                        color: transaction.type === 'earned' ? '#28a745' : '#dc3545',
                      }}>
                        {transaction.type === 'earned' ? '+' : ''}{transaction.points} pts
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  },
  modal: {
    backgroundColor: 'white',
    borderRadius: 12,
    width: '95%',
    maxWidth: 900,
    maxHeight: '90vh',
    overflow: 'hidden',
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '20px 25px',
    borderBottom: '1px solid #eee',
    backgroundColor: '#f8f9fa',
  },
  title: {
    margin: 0,
    fontSize: 24,
    color: '#333',
  },
  closeButton: {
    background: 'none',
    border: 'none',
    fontSize: 24,
    cursor: 'pointer',
    color: '#666',
  },
  content: {
    maxHeight: 'calc(90vh - 80px)',
    overflowY: 'auto',
  },
  tabs: {
    display: 'flex',
    borderBottom: '1px solid #eee',
  },
  tab: {
    flex: 1,
    padding: '15px 20px',
    border: 'none',
    backgroundColor: 'transparent',
    cursor: 'pointer',
    fontSize: 14,
    fontWeight: 500,
    color: '#666',
  },
  activeTab: {
    color: '#007bff',
    borderBottom: '2px solid #007bff',
  },
  tabContent: {
    padding: 25,
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: 20,
    marginBottom: 30,
  },
  statCard: {
    display: 'flex',
    alignItems: 'center',
    gap: 15,
    padding: 20,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    border: '1px solid #e9ecef',
  },
  statIcon: {
    fontSize: 32,
  },
  statInfo: {
    flex: 1,
  },
  tierProgress: {
    marginBottom: 30,
    padding: 20,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
  },
  progressBar: {
    width: '100%',
    height: 10,
    backgroundColor: '#e9ecef',
    borderRadius: 5,
    overflow: 'hidden',
    margin: '10px 0',
  },
  progressFill: {
    height: '100%',
    transition: 'width 0.3s ease',
  },
  quickActions: {
    marginBottom: 20,
  },
  actionButtons: {
    display: 'flex',
    gap: 15,
    flexWrap: 'wrap',
  },
  actionButton: {
    padding: '10px 20px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: 6,
    cursor: 'pointer',
    fontSize: 14,
  },
  rewardsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: 20,
    marginBottom: 30,
  },
  rewardCard: {
    padding: 20,
    border: '1px solid #e9ecef',
    borderRadius: 8,
    textAlign: 'center',
  },
  rewardIcon: {
    fontSize: 32,
    marginBottom: 10,
  },
  rewardCost: {
    fontSize: 18,
    fontWeight: 600,
    color: '#007bff',
    margin: '10px 0',
  },
  redeemButton: {
    width: '100%',
    padding: '10px 16px',
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    borderRadius: 6,
    cursor: 'pointer',
    fontSize: 14,
  },
  disabledButton: {
    backgroundColor: '#6c757d',
    cursor: 'not-allowed',
  },
  redeemedSection: {
    marginTop: 30,
    padding: 20,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
  },
  redeemedList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
  },
  redeemedItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
    backgroundColor: 'white',
    borderRadius: 4,
  },
  referralSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: 20,
  },
  referralCode: {
    padding: 20,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
  },
  codeContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    marginTop: 10,
  },
  code: {
    padding: '10px 15px',
    backgroundColor: 'white',
    border: '1px solid #ddd',
    borderRadius: 4,
    fontFamily: 'monospace',
    fontSize: 16,
    fontWeight: 600,
  },
  copyButton: {
    padding: '10px 15px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: 4,
    cursor: 'pointer',
  },
  referralForm: {
    display: 'flex',
    flexDirection: 'column',
    gap: 15,
    padding: 20,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
  },
  input: {
    padding: 12,
    border: '1px solid #ddd',
    borderRadius: 4,
    fontSize: 14,
  },
  sendButton: {
    padding: '12px 20px',
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    borderRadius: 6,
    cursor: 'pointer',
    fontSize: 14,
  },
  referralsList: {
    padding: 20,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
  },
  referralItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    backgroundColor: 'white',
    borderRadius: 4,
    marginBottom: 10,
  },
  referralStatus: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  },
  statusBadge: {
    padding: '4px 8px',
    borderRadius: 12,
    color: 'white',
    fontSize: 12,
    fontWeight: 500,
    textTransform: 'uppercase',
  },
  pointsEarned: {
    color: '#28a745',
    fontWeight: 600,
    fontSize: 14,
  },
  historyList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
  },
  historyItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#f8f9fa',
    borderRadius: 4,
  },
  transactionInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: 5,
  },
  pointsChange: {
    fontSize: 16,
    fontWeight: 600,
  },
};

export default LoyaltyDashboard;