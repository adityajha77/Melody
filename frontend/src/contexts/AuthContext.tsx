import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { User as SupabaseUser, Session, AuthError, Subscription } from '@supabase/supabase-js'; // Import Subscription

// Define a Profile interface that mirrors your public.users table structure
interface Profile {
  id: string; // This will be auth.user.id
  username: string | null;
  email: string;
  avatar_url: string | null;
  is_premium: boolean; // From public.users table
}

export interface AuthContextType { // Export this interface
  session: Session | null;
  user: Profile | null; // Our custom profile type
  login: (email: string, password: string) => Promise<{ user: SupabaseUser | null; error: AuthError | null }>;
  signup: (email: string, password: string, username: string) => Promise<{ user: SupabaseUser | null; error: AuthError | null }>;
  signInWithGoogle: () => Promise<{ user: SupabaseUser | null; error: AuthError | null }>;
  logout: () => Promise<{ error: AuthError | null }>;
  loading: boolean;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined); // Export AuthContext

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<Profile | null>(null); // Our custom profile
  const [loading, setLoading] = useState(true);

  // Function to fetch and set user profile from public.users table,
  // and create one if it doesn't exist after successful auth.
  const getProfile = async (id: string, email: string, usernameFromAuth?: string) => {
    console.log(`[AuthContext] getProfile called for ID: ${id}, Email: ${email}, Auth Username: ${usernameFromAuth}`);
    try {
      console.log(`[AuthContext] Attempting to fetch public profile for ${id}...`);
      console.log(`[AuthContext] Before Supabase select for profile...`);
      const selectPromise = supabase
        .from('users')
        .select('username, email, avatar_url, is_premium')
        .eq('id', id)
        .single();
      
      const timeoutPromise = new Promise((resolve) =>
        setTimeout(() => resolve({ data: null, error: { message: 'Supabase select timeout', code: 'TIMEOUT' } }), 5000) // 5 second timeout
      );

      const { data: profileData, error: fetchError } = await Promise.race([selectPromise, timeoutPromise]);
      console.log(`[AuthContext] After Supabase select for profile. Data:`, profileData, `Error:`, fetchError);

      console.log(`[AuthContext] Fetch profile result: data=`, profileData, `error=`, fetchError);

      let profile = profileData;

      if (fetchError && fetchError.code === 'PGRST116') { // PGRST116 is 'no rows found'
        console.log(`[AuthContext] No public profile found for ${id}. Creating one.`);
        const newUsername = usernameFromAuth || email.split('@')[0] || `user_${id.substring(0, 8)}`;
        console.log(`[AuthContext] Before Supabase insert for new profile...`);
        const insertPromise = supabase
          .from('users')
          .insert([
            { id: id, username: newUsername, email: email, avatar_url: null, is_premium: false },
          ])
          .select('username, email, avatar_url, is_premium') // Select newly created data
          .single();
        
        const insertTimeoutPromise = new Promise((resolve) =>
          setTimeout(() => resolve({ data: null, error: { message: 'Supabase insert timeout', code: 'TIMEOUT' } }), 5000) // 5 second timeout
        );

        const { data: newProfileData, error: createError } = await Promise.race([insertPromise, insertTimeoutPromise]);
        console.log(`[AuthContext] After Supabase insert for new profile. Data:`, newProfileData, `Error:`, createError);

        console.log(`[AuthContext] Create profile result: data=`, newProfileData, `error=`, createError);

        if (createError) throw createError;
        profile = newProfileData; // Use the newly created profile data
        console.log(`[AuthContext] Public profile created:`, profile);
      } else if (fetchError) {
        throw fetchError;
      }
      
      if (profile) {
        setUser({ id, ...profile });
        console.log(`[AuthContext] User profile set:`, { id, ...profile });
      } else {
        console.log(`[AuthContext] No profile data after fetch/create for ${id}. Setting user to null.`);
        setUser(null);
      }
    } catch (error) {
      console.error('[AuthContext] Error managing user profile:', error);
      setUser(null);
    }
  };

  useEffect(() => {
    const handleAuthStateChange = async (event: string, currentSession: Session | null) => {
      console.log(`[AuthContext] Auth state changed: ${event}`, currentSession);
      setSession(currentSession);
      setLoading(true);

      if (currentSession?.user) {
        const userEmail = currentSession.user.email || '';
        const usernameFromAuth = (currentSession.user.user_metadata?.username || currentSession.user.email?.split('@')[0]) || undefined;
        try {
          await getProfile(currentSession.user.id, userEmail, usernameFromAuth);
        } catch (profileError) {
          console.error('[AuthContext] Error in getProfile during auth state change:', profileError);
          setUser(null); // Ensure user is null if profile fetching fails
        }
      } else {
        console.log('[AuthContext] No current session user. Setting user to null.');
        setUser(null);
      }
      setLoading(false);
      console.log('[AuthContext] Loading set to false.');
    };

    const { data: { subscription: authListener } } = supabase.auth.onAuthStateChange(handleAuthStateChange); // Correctly destructure and type

    const fetchInitialSession = async () => {
      console.log('[AuthContext] Fetching initial session...');
      setLoading(true);
      const { data: { session: initialSession }, error } = await supabase.auth.getSession();
      if (error) {
        console.error('[AuthContext] Error fetching initial session:', error);
      }
      await handleAuthStateChange('INITIAL_SESSION', initialSession);
    };

    fetchInitialSession();

    return () => {
      console.log('[AuthContext] Auth listener unsubscribed.');
      authListener?.unsubscribe(); // Corrected type, no 'any' needed now
    };
  }, []);

  const login = async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      console.error('Login error:', error.message);
      return { user: null, error };
    }
    // Auth state change listener will handle setting session and user and creating public profile
    return { user: data.user, error: null };
  };

  const signup = async (email: string, password: string, username: string) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { username: username, avatar_url: null }, // Pass username as metadata for the auth.users table
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (error) {
      console.error('Signup error:', error.message);
      return { user: null, error };
    }
    // The public.users profile will now be created by the getProfile function via onAuthStateChange
    return { user: data.user, error: null };
  };

  const signInWithGoogle = async () => {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/auth/callback`, // Redirect back to your app
      },
    });

    if (error) {
      console.error('Google sign-in error:', error.message);
      return { user: null, error };
    }
    // Auth state change listener will handle setting session and user
    return { user: data.user, error: null };
  };

  const logout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error('Logout error:', error.message);
      return { error };
    }
    setSession(null);
    setUser(null);
    return { error: null };
  };

  const contextValue = {
    session,
    user,
    login,
    signup,
    signInWithGoogle,
    logout,
    loading,
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
};
