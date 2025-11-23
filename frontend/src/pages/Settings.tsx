import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useNavigate } from 'react-router-dom';
import { LogOut, User } from 'lucide-react';

const Settings = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/auth');
  };

  return (
    <div className="min-h-screen pb-32 pt-6">
      <div className="px-6">
        <h1 className="text-3xl font-bold mb-6">Settings</h1>

        <div className="space-y-6">
          <div className="bg-card border border-border rounded-xl p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">
                <User className="h-8 w-8 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-lg">{user?.email}</p>
                <p className="text-sm text-muted-foreground">
                  {user?.isPremium ? 'Premium Member' : 'Free Account'}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-xl p-6">
            <Label className="text-base mb-4 block">Theme</Label>
            <div className="grid grid-cols-3 gap-3">
              <button className="p-4 bg-[hsl(240,6%,10%)] rounded-lg border-2 border-primary">
                <div className="text-sm font-medium">Deep Black</div>
              </button>
              <button className="p-4 bg-[hsl(220,26%,14%)] rounded-lg border-2 border-transparent hover:border-border">
                <div className="text-sm font-medium">Midnight Blue</div>
              </button>
              <button className="p-4 bg-gradient-to-br from-orange-900 to-purple-900 rounded-lg border-2 border-transparent hover:border-border">
                <div className="text-sm font-medium">Sunset</div>
              </button>
            </div>
          </div>

          <Button
            onClick={handleLogout}
            variant="destructive"
            className="w-full"
            size="lg"
          >
            <LogOut className="h-5 w-5 mr-2" />
            Sign Out
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
