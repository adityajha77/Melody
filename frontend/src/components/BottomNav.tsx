import { Home, Search, Library, Settings as SettingsIcon } from 'lucide-react'; // Renamed Crown to SettingsIcon
import { NavLink } from '@/components/NavLink';
import { useAuth } from '@/hooks/useAuth'; // Import useAuth hook
export const BottomNav = () => {
  const { user } = useAuth(); // Get user state from AuthContext
  // Removed useNavigate and handleNavigation as ProtectedRoute handles this now.

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-border/50 bg-background/80 backdrop-blur-xl pb-safe">
      <div className="flex items-center justify-around h-16 px-4">
        <NavLink
          to="/"
          end
          className="flex flex-col items-center gap-1 text-muted-foreground transition-colors"
          activeClassName="text-primary"
        >
          <Home className="h-6 w-6" />
          <span className="text-xs">Home</span>
        </NavLink>
        
        <NavLink
          to="/search"
          className="flex flex-col items-center gap-1 text-muted-foreground transition-colors"
          activeClassName="text-primary"
        >
          <Search className="h-6 w-6" />
          <span className="text-xs">Search</span>
        </NavLink>
        
        {/* Library link */}
        <NavLink
          to="/library"
          className="flex flex-col items-center gap-1 text-muted-foreground transition-colors"
          activeClassName="text-primary"
        >
          <Library className="h-6 w-6" />
          <span className="text-xs">Library</span>
        </NavLink>
        
        {/* Settings link */}
        <NavLink
          to="/settings"
          className="flex flex-col items-center gap-1 text-muted-foreground transition-colors"
          activeClassName="text-primary"
        >
          <SettingsIcon className="h-6 w-6" />
          <span className="text-xs">Settings</span>
        </NavLink>
      </div>
    </nav>
  );
};
