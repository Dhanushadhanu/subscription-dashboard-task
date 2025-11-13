import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppSelector } from '@/store/hooks';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check } from 'lucide-react';
import Layout from '@/components/Layout';
import PaymentModal from '@/components/PaymentModal';
import PlanComparisonModal from '@/components/PlanComparisonModal';
import { calculateProratedAmount, isUpgrade } from '@/utils/subscriptionUtils';

const Plans = () => {
  const navigate = useNavigate();
  const { plans } = useAppSelector((state) => state.plans);
  const { user } = useAppSelector((state) => state.auth);
  const { subscriptions } = useAppSelector((state) => state.subscriptions);

  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [comparisonModalOpen, setComparisonModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<any>(null);
  const [planChangeType, setPlanChangeType] = useState<'subscription' | 'upgrade' | 'downgrade'>('subscription');
  const [proratedAmount, setProratedAmount] = useState<number>(0);

  const activeSubscription = subscriptions.find(
    (sub) => sub.userId === user?.id && sub.status === 'active'
  );

  const currentPlan = activeSubscription
    ? plans.find((p) => p.id === activeSubscription.planId)
    : null;

  const handlePlanAction = (plan: any) => {
    if (!user) {
      navigate('/login');
      return;
    }

    setSelectedPlan(plan);

    // If no active subscription, proceed to payment
    if (!activeSubscription || !currentPlan) {
      setPlanChangeType('subscription');
      setProratedAmount(plan.price);
      setPaymentModalOpen(true);
      return;
    }

    // Calculate prorated amount
    const prorated = calculateProratedAmount(currentPlan, plan, activeSubscription);
    setProratedAmount(prorated);

    // Determine if upgrade or downgrade
    const changeType = isUpgrade(currentPlan, plan) ? 'upgrade' : 'downgrade';
    setPlanChangeType(changeType);

    // Show comparison modal
    setComparisonModalOpen(true);
  };

  const handleConfirmChange = () => {
    setComparisonModalOpen(false);
    setPaymentModalOpen(true);
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            Choose Your Plan
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Select the perfect plan for your needs. All plans include a 30-day money-back guarantee.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan) => {
            const isCurrentPlan = activeSubscription?.planId === plan.id;

            return (
              <Card
                key={plan.id}
                className={`relative transition-all duration-300 hover:shadow-xl ${
                  plan.popular
                    ? 'border-primary shadow-xl scale-105'
                    : 'hover:border-primary/50'
                }`}
              >
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-primary text-primary-foreground">
                    Most Popular
                  </Badge>
                )}

                <CardHeader className="text-center pb-8">
                  <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                  <CardDescription className="text-sm">
                    Perfect for {plan.name.toLowerCase()} users
                  </CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">₹{plan.price}</span>
                    <span className="text-muted-foreground">/month</span>
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  <ul className="space-y-3">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="mt-0.5 rounded-full bg-success/10 p-1">
                          <Check className="h-4 w-4 text-success" />
                        </div>
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    className="w-full"
                    variant={plan.popular ? 'default' : 'outline'}
                    onClick={() => handlePlanAction(plan)}
                    disabled={isCurrentPlan}
                  >
                    {isCurrentPlan
                      ? 'Current Plan'
                      : activeSubscription
                      ? currentPlan && isUpgrade(currentPlan, plan)
                        ? 'Upgrade'
                        : 'Downgrade'
                      : 'Subscribe Now'}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Payment Modal */}
      {selectedPlan && (
        <PaymentModal
          open={paymentModalOpen}
          onOpenChange={setPaymentModalOpen}
          plan={selectedPlan}
          type={planChangeType}
          proratedAmount={proratedAmount}
        />
      )}

      {/* Plan Comparison Modal */}
      {selectedPlan && currentPlan && (
        <PlanComparisonModal
          open={comparisonModalOpen}
          onOpenChange={setComparisonModalOpen}
          currentPlan={currentPlan}
          newPlan={selectedPlan}
          onConfirm={handleConfirmChange}
          proratedAmount={proratedAmount}
        />
      )}
    </Layout>
  );
};

export default Plans;
