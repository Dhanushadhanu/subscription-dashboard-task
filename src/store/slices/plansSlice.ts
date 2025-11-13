import { createSlice } from '@reduxjs/toolkit';

export interface Plan {
  id: string;
  name: string;
  price: number;
  features: string[];
  duration: number; // in days
  popular?: boolean;
}

interface PlansState {
  plans: Plan[];
}

const initialPlans: Plan[] = [
  {
    id: '1',
    name: 'Basic',
    price: 9.99,
    duration: 30,
    features: [
      'Access to basic features',
      'Email support',
      '5 GB storage',
      'Single user account',
    ],
  },
  {
    id: '2',
    name: 'Pro',
    price: 29.99,
    duration: 30,
    popular: true,
    features: [
      'All Basic features',
      'Priority email support',
      '50 GB storage',
      'Up to 5 user accounts',
      'Advanced analytics',
      'Custom branding',
    ],
  },
  {
    id: '3',
    name: 'Enterprise',
    price: 99.99,
    duration: 30,
    features: [
      'All Pro features',
      '24/7 phone support',
      'Unlimited storage',
      'Unlimited user accounts',
      'Advanced security features',
      'Dedicated account manager',
      'Custom integrations',
      'SLA guarantee',
    ],
  },
];

const initialState: PlansState = {
  plans: initialPlans,
};

const plansSlice = createSlice({
  name: 'plans',
  initialState,
  reducers: {},
});

export default plansSlice.reducer;
