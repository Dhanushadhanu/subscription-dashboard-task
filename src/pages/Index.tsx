import { useNavigate } from 'react-router-dom';
import { useAppSelector } from '@/store/hooks';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Check, ArrowRight, Zap, Shield, Globe } from 'lucide-react';
import { useEffect } from 'react';

const Index = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);

  useEffect(() => {
    if (isAuthenticated) {
      if (user?.role === 'admin') {
        navigate('/admin/subscriptions');
      } else {
        navigate('/dashboard');
      }
    }
  }, [isAuthenticated, user, navigate]);

  const features = [
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Experience blazing fast performance with our optimized platform',
    },
    {
      icon: Shield,
      title: 'Secure & Reliable',
      description: 'Your data is protected with enterprise-grade security',
    },
    {
      icon: Globe,
      title: 'Global Access',
      description: 'Access your subscription from anywhere in the world',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      {/* Hero Section */}
      <section className="container px-4 pt-20 pb-16">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm font-medium text-primary mb-4">
            <Zap className="h-4 w-4" />
            <span>Simple. Powerful. Affordable.</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            Manage Your{' '}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Subscriptions
            </span>
            <br />
            With Ease
          </h1>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            The complete subscription management platform that helps you track, manage, and optimize
            your subscriptions all in one place.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button size="lg" onClick={() => navigate('/register')} className="gap-2 text-lg">
              Get Started Free
              <ArrowRight className="h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => navigate('/login')}
              className="text-lg"
            >
              Sign In
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="border-2 hover:border-primary/50 transition-all duration-300">
                <CardContent className="pt-6 space-y-4">
                  <div className="h-12 w-12 rounded-xl bg-gradient-primary flex items-center justify-center">
                    <feature.icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-bold">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Teaser */}
      <section className="container px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-gradient-primary border-0 text-primary-foreground">
            <CardContent className="py-12 px-8 text-center space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold">
                Ready to Take Control of Your Subscriptions?
              </h2>
              <p className="text-lg opacity-90 max-w-2xl mx-auto">
                Join thousands of users who have simplified their subscription management with our
                platform.
              </p>
              <ul className="inline-flex flex-col items-start gap-3 text-left max-w-md mx-auto">
                {['No credit card required', '30-day money-back guarantee', 'Cancel anytime'].map(
                  (item, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <Check className="h-5 w-5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  )
                )}
              </ul>
              <Button
                size="lg"
                variant="secondary"
                onClick={() => navigate('/register')}
                className="mt-4"
              >
                Start Your Free Trial
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Index;
