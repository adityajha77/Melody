import { Crown, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { useToast } from '@/hooks/use-toast';

const Premium = () => {
  const { toast } = useToast();

  const benefits = [
    'Ad-free listening',
    'High quality audio (320kbps)',
    'Unlimited skips',
    'Download songs',
    'Early access to new releases',
    'Exclusive AI-generated content'
  ];

  const handleUpgrade = () => {
    toast({
      title: 'Premium Upgrade',
      description: 'Payment integration coming soon!'
    });
  };

  return (
    <div className="min-h-screen pb-32 pt-6">
      <div className="px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="inline-flex p-4 bg-primary/20 rounded-full mb-4">
            <Crown className="h-12 w-12 text-primary" />
          </div>
          <h1 className="text-3xl font-bold mb-2">Go Premium</h1>
          <p className="text-muted-foreground">
            Unlock the full AI music experience
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-card border border-border rounded-2xl p-6 mb-6"
        >
          <div className="text-center mb-6">
            <div className="text-4xl font-bold mb-2">
              $29
              <span className="text-lg text-muted-foreground">/month</span>
            </div>
            <p className="text-sm text-muted-foreground">Cancel anytime</p>
          </div>

          <div className="space-y-4 mb-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + index * 0.05 }}
                className="flex items-center gap-3"
              >
                <div className="flex-shrink-0 w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center">
                  <Check className="h-4 w-4 text-primary" />
                </div>
                <p className="text-foreground">{benefit}</p>
              </motion.div>
            ))}
          </div>

          <Button onClick={handleUpgrade} size="lg" className="w-full">
            Upgrade Now
          </Button>
        </motion.div>

        <p className="text-center text-xs text-muted-foreground">
          Terms and conditions apply. Subscription automatically renews.
        </p>
      </div>
    </div>
  );
};

export default Premium;
