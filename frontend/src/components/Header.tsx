import { Settings, Bell } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import logo from '@/assets/logo.png';

export const Header = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-40 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <img src={logo} alt="AI Music" className="h-8 w-8" />
          <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            AI Music
          </h1>
        </div>
        
        {user && (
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
          </div>
        )}
      </div>
    </header>
  );
};
