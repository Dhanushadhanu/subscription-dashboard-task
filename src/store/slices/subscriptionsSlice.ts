import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Subscription {
  id: string;
  userId: string;
  planId: string;
  startDate: string;
  endDate: string;
  status: 'active' | 'expired' | 'cancelled';
}

interface SubscriptionsState {
  subscriptions: Subscription[];
}

const loadState = (): SubscriptionsState => {
  try {
    const serializedState = localStorage.getItem('subscriptions');
    if (serializedState === null) {
      return { subscriptions: [] };
    }
    return JSON.parse(serializedState);
  } catch (err) {
    return { subscriptions: [] };
  }
};

const saveState = (state: SubscriptionsState) => {
  try {
    const serializedState = JSON.stringify(state);
    localStorage.setItem('subscriptions', serializedState);
  } catch (err) {
    // Ignore write errors
  }
};

const initialState: SubscriptionsState = loadState();

const subscriptionsSlice = createSlice({
  name: 'subscriptions',
  initialState,
  reducers: {
    addSubscription: (state, action: PayloadAction<Subscription>) => {
      // Cancel any existing active subscription for this user
      state.subscriptions = state.subscriptions.map(sub =>
        sub.userId === action.payload.userId && sub.status === 'active'
          ? { ...sub, status: 'cancelled' as const }
          : sub
      );
      state.subscriptions.push(action.payload);
      saveState(state);
    },
    updateSubscriptionStatus: (
      state,
      action: PayloadAction<{ id: string; status: 'active' | 'expired' | 'cancelled' }>
    ) => {
      const subscription = state.subscriptions.find(sub => sub.id === action.payload.id);
      if (subscription) {
        subscription.status = action.payload.status;
        saveState(state);
      }
    },
    cancelSubscription: (state, action: PayloadAction<string>) => {
      const subscription = state.subscriptions.find(sub => sub.id === action.payload);
      if (subscription) {
        subscription.status = 'cancelled';
        saveState(state);
      }
    },
  },
});

export const { addSubscription, updateSubscriptionStatus, cancelSubscription } =
  subscriptionsSlice.actions;
export default subscriptionsSlice.reducer;
