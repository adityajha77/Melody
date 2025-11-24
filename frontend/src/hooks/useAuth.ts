import { useContext } from 'react';
import { AuthContext, AuthContextType } from '../contexts/AuthContext'; // Import the type and the context from AuthContext

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const context = useContext(AuthContext); // AuthContext is defined in AuthContext.tsx
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
