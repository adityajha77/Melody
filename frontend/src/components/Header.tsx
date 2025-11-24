import { Settings, Bell, LogOut } from 'lucide-react'; // Import LogOut icon
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import logo from '@/assets/logo.png';
import { Button } from '@/components/ui/button'; // Assuming you have a Button component

export const Header = () => {
  const navigate = useNavigate();
  const { user, logout, loading } = useAuth(); // Destructure logout and loading from useAuth

  const handleLogout = async () => {
    await logout();
    navigate('/auth'); // Redirect to auth page after logout
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <img src={logo} alt="AI Music" className="h-8 w-8" />
          <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            AI Music
          </h1>
        </div>
        
        {user ? (
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-accent/10 rounded-full transition-colors">
              <Bell className="h-5 w-5" />
            </button>
            <button
              onClick={() => navigate('/settings')}
              className="p-2 hover:bg-accent/10 rounded-full transition-colors"
            >
              <Settings className="h-5 w-5" />
            </button>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleLogout}
              disabled={loading}
              className="hover:bg-accent/10 rounded-full transition-colors"
            >
              <LogOut className="h-5 w-5" />
            </Button>
          </div>
        ) : (
          <Button onClick={() => navigate('/auth')} disabled={loading}>
            Sign In
          </Button>
        )}
      </div>
    </header>
  );
};
