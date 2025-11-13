import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Transaction {
  id: string;
  userId: string;
  planId: string;
  amount: number;
  status: 'success' | 'failed' | 'pending';
  paymentMethod: 'razorpay';
  razorpayPaymentId?: string;
  razorpayOrderId?: string;
  timestamp: string;
  type: 'subscription' | 'upgrade' | 'downgrade';
}

interface TransactionsState {
  transactions: Transaction[];
}

const loadState = (): TransactionsState => {
  try {
    const serializedState = localStorage.getItem('transactions');
    if (serializedState === null) {
      return { transactions: [] };
    }
    return JSON.parse(serializedState);
  } catch (err) {
    return { transactions: [] };
  }
};

const saveState = (state: TransactionsState) => {
  try {
    const serializedState = JSON.stringify(state);
    localStorage.setItem('transactions', serializedState);
  } catch (err) {
    // Ignore write errors
  }
};

const initialState: TransactionsState = loadState();

const transactionsSlice = createSlice({
  name: 'transactions',
  initialState,
  reducers: {
    addTransaction: (state, action: PayloadAction<Transaction>) => {
      state.transactions.push(action.payload);
      saveState(state);
    },
    updateTransactionStatus: (
      state,
      action: PayloadAction<{ id: string; status: 'success' | 'failed'; razorpayPaymentId?: string }>
    ) => {
      const transaction = state.transactions.find(t => t.id === action.payload.id);
      if (transaction) {
        transaction.status = action.payload.status;
        if (action.payload.razorpayPaymentId) {
          transaction.razorpayPaymentId = action.payload.razorpayPaymentId;
        }
        saveState(state);
      }
    },
  },
});

export const { addTransaction, updateTransactionStatus } = transactionsSlice.actions;
export default transactionsSlice.reducer;
