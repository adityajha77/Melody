import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { PlayerProvider } from "@/contexts/PlayerContext";
import { BottomNav } from "@/components/BottomNav";
import { MiniPlayer } from "@/components/MiniPlayer";
import { FullPlayer } from "@/components/FullPlayer";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import Search from "./pages/Search";
import Library from "./pages/Library";
import Premium from "./pages/Premium";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./components/ProtectedRoute";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <PlayerProvider> {/* Moved PlayerProvider here */}
              <Routes>
                <Route path="/" element={<Index />} />
                {/* Public only routes */}
                <Route element={<ProtectedRoute publicOnly />}>
                  <Route path="/auth" element={<Auth />} />
                  <Route path="/auth/signup" element={<Auth />} /> {/* New route for signup */}
                  <Route path="/auth/callback" element={<Auth />} /> {/* Supabase authentication callback */}
                </Route>
                {/* Protected routes */}
                <Route element={<ProtectedRoute />}>
                  <Route path="/search" element={<Search />} />
                  <Route path="/library" element={<Library />} />
                  <Route path="/premium" element={<Premium />} />
                  <Route path="/settings" element={<Settings />} />
                </Route>
                <Route path="*" element={<NotFound />} />
              </Routes>
              {/* The MiniPlayer, FullPlayer, and BottomNav should be outside <Routes> to be persistent */}
              <MiniPlayer />
              <FullPlayer />
              <BottomNav />
            </PlayerProvider> {/* Closed PlayerProvider here */}
          </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
