import { useState } from 'react';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { addSubscription } from '@/store/slices/subscriptionsSlice';
import { addTransaction, updateTransactionStatus } from '@/store/slices/transactionsSlice'; // Import directly
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { v4 as uuidv4 } from 'uuid';
import { CreditCard, Lock } from 'lucide-react';
import { Plan } from '@/store/slices/plansSlice';

interface PaymentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  plan: Plan;
  type?: 'subscription' | 'upgrade' | 'downgrade';
  proratedAmount?: number;
}

declare global {
  interface Window {
    Razorpay: any;
  }
}

const PaymentModal = ({ open, onOpenChange, plan, type = 'subscription', proratedAmount }: PaymentModalProps) => {
  const dispatch = useAppDispatch();
  const { toast } = useToast();
  const { user } = useAppSelector((state) => state.auth);
  const [loading, setLoading] = useState(false);

  const amount = proratedAmount !== undefined ? proratedAmount : plan.price;

  const handlePayment = () => {
    if (!user) return;

    setLoading(true);

    // Create transaction record
    const transactionId = uuidv4();
    const transaction = {
      id: transactionId,
      userId: user.id,
      planId: plan.id,
      amount,
      status: 'pending' as const,
      paymentMethod: 'razorpay' as const,
      razorpayOrderId: `order_${uuidv4().slice(0, 14)}`,
      timestamp: new Date().toISOString(),
      type,
    };

    dispatch(addTransaction(transaction));

    // Razorpay test mode options
    const options = {
      key: 'rzp_test_1234567890', // Test key
      amount: Math.round(amount * 100), // Convert to paise
      currency: 'INR',
      name: 'SubManager',
      description: `${type === 'subscription' ? 'Subscribe to' : type === 'upgrade' ? 'Upgrade to' : 'Downgrade to'} ${plan.name} Plan`,
      order_id: transaction.razorpayOrderId,
      handler: function (response: any) {
        // Payment successful
        dispatch(updateTransactionStatus({
          id: transactionId,
          status: 'success',
          razorpayPaymentId: response.razorpay_payment_id,
        }));

        // Create/update subscription
        const startDate = new Date();
        const endDate = new Date();
        endDate.setDate(endDate.getDate() + plan.duration);

        const subscription = {
          id: uuidv4(),
          userId: user.id,
          planId: plan.id,
          startDate: startDate.toISOString(),
          endDate: endDate.toISOString(),
          status: 'active' as const,
        };

        dispatch(addSubscription(subscription));

        toast({
          title: 'Payment Successful!',
          description: `You are now subscribed to the ${plan.name} plan.`,
        });

        setLoading(false);
        onOpenChange(false);
      },
      modal: {
        ondismiss: function () {
          // Payment cancelled or failed
          dispatch(updateTransactionStatus({
            id: transactionId,
            status: 'failed',
          }));

          toast({
            title: 'Payment Cancelled',
            description: 'The payment was cancelled or failed.',
            variant: 'destructive',
          });

          setLoading(false);
        },
      },
      prefill: {
        name: user.name,
        email: user.email,
      },
      theme: {
        color: '#3b82f6',
      },
    };

    const razorpay = new window.Razorpay(options);
    razorpay.open();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            Complete Payment
          </DialogTitle>
          <DialogDescription>
            {type === 'subscription' && `Subscribe to ${plan.name} plan`}
            {type === 'upgrade' && `Upgrade to ${plan.name} plan`}
            {type === 'downgrade' && `Downgrade to ${plan.name} plan`}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <div className="bg-secondary/50 p-4 rounded-lg space-y-2">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Plan</span>
              <span className="font-medium">{plan.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Duration</span>
              <span className="font-medium">{plan.duration} days</span>
            </div>
            {proratedAmount !== undefined && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Original Price</span>
                <span className="text-muted-foreground line-through">₹{plan.price}</span>
              </div>
            )}
            <div className="flex justify-between text-lg font-semibold pt-2 border-t">
              <span>Total Amount</span>
              <span>₹{amount.toFixed(2)}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Lock className="h-4 w-4" />
            <span>Secure payment powered by Razorpay (Test Mode)</span>
          </div>

          <Button
            className="w-full"
            size="lg"
            onClick={handlePayment}
            disabled={loading}
          >
            {loading ? 'Processing...' : `Pay ₹${amount.toFixed(2)}`}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PaymentModal;