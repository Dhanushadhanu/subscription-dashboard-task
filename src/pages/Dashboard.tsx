import { useNavigate } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { cancelSubscription } from '@/store/slices/subscriptionsSlice';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { CreditCard, Calendar, TrendingUp, AlertCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Layout from '@/components/Layout';
import { format, differenceInDays } from 'date-fns';

const Dashboard = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { toast } = useToast();
  const { user } = useAppSelector((state) => state.auth);
  const { subscriptions } = useAppSelector((state) => state.subscriptions);
  const { plans } = useAppSelector((state) => state.plans);

  const activeSubscription = subscriptions.find(
    (sub) => sub.userId === user?.id && sub.status === 'active'
  );

  const currentPlan = plans.find((p) => p.id === activeSubscription?.planId);

  const daysRemaining = activeSubscription
    ? differenceInDays(new Date(activeSubscription.endDate), new Date())
    : 0;

  const daysTotal = currentPlan?.duration || 30;
  const progressPercentage = ((daysTotal - daysRemaining) / daysTotal) * 100;

  const handleCancelSubscription = () => {
    if (!activeSubscription) return;

    dispatch(cancelSubscription(activeSubscription.id));
    toast({
      title: 'Subscription cancelled',
      description: 'Your subscription has been cancelled successfully.',
    });
  };

  if (!activeSubscription || !currentPlan) {
    return (
      <Layout>
        <div className="max-w-4xl mx-auto">
          <Card className="text-center py-12">
            <CardContent>
              <div className="mx-auto h-16 w-16 rounded-full bg-muted flex items-center justify-center mb-4">
                <AlertCircle className="h-8 w-8 text-muted-foreground" />
              </div>
              <h2 className="text-2xl font-bold mb-2">No Active Subscription</h2>
              <p className="text-muted-foreground mb-6">
                Subscribe to a plan to access all features
              </p>
              <Button onClick={() => navigate('/plans')}>View Plans</Button>
            </CardContent>
          </Card>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-6xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name}!</h1>
          <p className="text-muted-foreground">Manage your subscription and account settings</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Current Plan</CardTitle>
              <CreditCard className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{currentPlan.name}</div>
              <p className="text-xs text-muted-foreground mt-1">
                ₹{currentPlan.price}/month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Days Remaining</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{daysRemaining}</div>
              <p className="text-xs text-muted-foreground mt-1">
                Until {format(new Date(activeSubscription.endDate), 'MMM dd, yyyy')}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Status</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <Badge className="bg-success text-success-foreground">
                {activeSubscription.status}
              </Badge>
              <p className="text-xs text-muted-foreground mt-2">All systems operational</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Subscription Details</CardTitle>
            <CardDescription>Your current plan information and usage</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">Subscription Progress</span>
                <span className="text-sm text-muted-foreground">
                  {Math.round(progressPercentage)}% complete
                </span>
              </div>
              <Progress value={progressPercentage} className="h-2" />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <p className="text-sm font-medium">Start Date</p>
                <p className="text-sm text-muted-foreground">
                  {format(new Date(activeSubscription.startDate), 'MMMM dd, yyyy')}
                </p>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium">Renewal Date</p>
                <p className="text-sm text-muted-foreground">
                  {format(new Date(activeSubscription.endDate), 'MMMM dd, yyyy')}
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium">Features Included</p>
              <div className="grid md:grid-cols-2 gap-2">
                {currentPlan.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                    {feature}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <Button onClick={() => navigate('/plans')} variant="default">
                Upgrade Plan
              </Button>
              <Button onClick={handleCancelSubscription} variant="outline">
                Cancel Subscription
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
};

export default Dashboard;
