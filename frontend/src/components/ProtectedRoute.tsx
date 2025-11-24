import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';

interface ProtectedRouteProps {
  children?: React.ReactNode;
  publicOnly?: boolean; // If true, only accessible to unauthenticated users
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, publicOnly }) => {
  const { session, loading } = useAuth();

  if (loading) {
    // Optionally render a loading spinner or placeholder here
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (publicOnly) {
    // If route is public only, redirect authenticated users away
    if (session) {
      return <Navigate to="/" replace />;
    }
  } else {
    // If route is protected, redirect unauthenticated users to login
    if (!session) {
      return <Navigate to="/auth" replace />;
    }
  }

  return children ? <>{children}</> : <Outlet />;
};

export default ProtectedRoute;
