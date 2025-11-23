import { Home, Search, Library, Crown } from 'lucide-react';
import { NavLink } from '@/components/NavLink';

export const BottomNav = () => {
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
        
        <NavLink
          to="/library"
          className="flex flex-col items-center gap-1 text-muted-foreground transition-colors"
          activeClassName="text-primary"
        >
          <Library className="h-6 w-6" />
          <span className="text-xs">Library</span>
        </NavLink>
        
        <NavLink
          to="/premium"
          className="flex flex-col items-center gap-1 text-muted-foreground transition-colors"
          activeClassName="text-primary"
        >
          <Crown className="h-6 w-6" />
          <span className="text-xs">Premium</span>
        </NavLink>
      </div>
    </nav>
  );
};
