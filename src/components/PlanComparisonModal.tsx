import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plan } from '@/store/slices/plansSlice';
import { Check, ArrowRight } from 'lucide-react';

interface PlanComparisonModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentPlan: Plan;
  newPlan: Plan;
  onConfirm: () => void;
  proratedAmount: number;
}

const PlanComparisonModal = ({
  open,
  onOpenChange,
  currentPlan,
  newPlan,
  onConfirm,
  proratedAmount,
}: PlanComparisonModalProps) => {
  const isUpgrade = newPlan.price > currentPlan.price;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            {isUpgrade ? 'Upgrade' : 'Downgrade'} Your Plan
          </DialogTitle>
          <DialogDescription>
            Compare your current plan with the new plan
          </DialogDescription>
        </DialogHeader>

        <div className="grid md:grid-cols-2 gap-4">
          {/* Current Plan */}
          <div className="border rounded-lg p-4 space-y-4">
            <div>
              <Badge variant="outline">Current Plan</Badge>
              <h3 className="text-xl font-bold mt-2">{currentPlan.name}</h3>
              <div className="text-2xl font-bold mt-1">
                ₹{currentPlan.price}
                <span className="text-sm font-normal text-muted-foreground">/month</span>
              </div>
            </div>
            <ul className="space-y-2">
              {currentPlan.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-2 text-sm">
                  <Check className="h-4 w-4 text-muted-foreground mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Arrow */}
          <div className="hidden md:flex items-center justify-center">
            <ArrowRight className="h-8 w-8 text-muted-foreground" />
          </div>

          {/* New Plan */}
          <div className="border rounded-lg p-4 space-y-4 bg-primary/5">
            <div>
              <Badge>{isUpgrade ? 'Upgrade To' : 'Downgrade To'}</Badge>
              <h3 className="text-xl font-bold mt-2">{newPlan.name}</h3>
              <div className="text-2xl font-bold mt-1">
                ₹{newPlan.price}
                <span className="text-sm font-normal text-muted-foreground">/month</span>
              </div>
            </div>
            <ul className="space-y-2">
              {newPlan.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-2 text-sm">
                  <Check className="h-4 w-4 text-primary mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Proration Info */}
        <div className="bg-secondary/50 p-4 rounded-lg space-y-2">
          <h4 className="font-semibold">Payment Summary</h4>
          <div className="space-y-1 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">New Plan Price</span>
              <span>₹{newPlan.price}</span>
            </div>
            {proratedAmount !== newPlan.price && (
              <>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Prorated Credit</span>
                  <span className="text-green-600">
                    -₹{(newPlan.price - proratedAmount).toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between font-semibold pt-2 border-t">
                  <span>Amount Due Today</span>
                  <span>₹{proratedAmount.toFixed(2)}</span>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="flex gap-3">
          <Button variant="outline" onClick={() => onOpenChange(false)} className="flex-1">
            Cancel
          </Button>
          <Button onClick={onConfirm} className="flex-1">
            {isUpgrade ? 'Upgrade Now' : 'Downgrade Now'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PlanComparisonModal;
