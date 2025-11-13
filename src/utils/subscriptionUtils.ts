import { Plan } from '@/store/slices/plansSlice';
import { Subscription } from '@/store/slices/subscriptionsSlice';

/**
 * Calculate prorated amount when changing plans
 * @param currentPlan Current subscription plan
 * @param newPlan New plan to switch to
 * @param currentSubscription Current active subscription
 * @returns Prorated amount to pay
 */
export const calculateProratedAmount = (
  currentPlan: Plan,
  newPlan: Plan,
  currentSubscription: Subscription
): number => {
  const now = new Date();
  const endDate = new Date(currentSubscription.endDate);
  const startDate = new Date(currentSubscription.startDate);
  
  // Calculate remaining days in current subscription
  const totalDays = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
  const remainingDays = Math.ceil((endDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
  
  if (remainingDays <= 0) {
    return newPlan.price;
  }
  
  // Calculate unused credit from current plan
  const dailyRateCurrentPlan = currentPlan.price / totalDays;
  const unusedCredit = dailyRateCurrentPlan * remainingDays;
  
  // Calculate cost for new plan
  const dailyRateNewPlan = newPlan.price / newPlan.duration;
  const costForRemainingDays = dailyRateNewPlan * remainingDays;
  
  // Prorated amount = new plan cost - unused credit
  const proratedAmount = costForRemainingDays - unusedCredit;
  
  // Ensure amount is not negative
  return Math.max(0, proratedAmount);
};

/**
 * Format currency amount
 */
export const formatCurrency = (amount: number): string => {
  return `₹${amount.toFixed(2)}`;
};

/**
 * Check if upgrade or downgrade
 */
export const isUpgrade = (currentPlan: Plan, newPlan: Plan): boolean => {
  return newPlan.price > currentPlan.price;
};
