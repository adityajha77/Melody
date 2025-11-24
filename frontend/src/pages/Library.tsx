import React, { useState, useEffect } from 'react';
import { SongCard } from '@/components/SongCard';
import { supabase } from '@/lib/supabaseClient';
import { useAuth } from '@/hooks/useAuth'; // Assuming AuthContext provides user

const Library = () => {
  const { user } = useAuth();
  const [recentlyPlayed, setRecentlyPlayed] = useState([]);
  const [likedSongs, setLikedSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLibraryData = async () => {
      if (!user) {
        setLoading(false);
        return;
      }

      setLoading(true);
      try {
        // Fetch Recently Played (from streams table)
        const { data: streamsData, error: streamsError } = await supabase
          .from('streams')
          .select('song_id, songs(*)') // Select the song_id and then join with songs table
          .eq('user_id', user.id)
          .order('played_at', { ascending: false })
          .limit(6);
        
        if (streamsError) throw streamsError;
        // Extract unique songs from streams, as a user might play the same song multiple times
        const uniqueRecentlyPlayed = Array.from(new Map(streamsData.map(stream => [stream.songs.id, stream.songs])).values());
        setRecentlyPlayed(uniqueRecentlyPlayed);

        // Fetch Liked Songs (from favorites table)
        const { data: favoritesData, error: favoritesError } = await supabase
          .from('favorites')
          .select('song_id, songs(*)') // Select the song_id and then join with songs table
          .eq('user_id', user.id)
          .order('created_at', { ascending: false })
          .limit(6);

        if (favoritesError) throw favoritesError;
        setLikedSongs(favoritesData.map(favorite => favorite.songs));

      } catch (err) {
        console.error('Error fetching library data:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchLibraryData();
  }, [user]);

  if (!user) {
    return (
      <div className="min-h-screen pb-32 pt-6 flex justify-center items-center">
        <h1 className="text-xl font-bold">Please log in to view your library.</h1>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen pb-32 pt-6 flex justify-center items-center text-lg">
        Loading your library...
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen pb-32 pt-6 flex justify-center items-center text-red-500">
        Error: {error}
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-32 pt-6">
      <div className="px-6">
        <h1 className="text-3xl font-bold mb-6">Your Library</h1>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-4">Recently Played</h2>
          {recentlyPlayed.length > 0 ? (
            <div className="grid grid-cols-2 gap-4">
              {recentlyPlayed.map((song) => (
                <SongCard key={song.id} song={song} />
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground">No recently played songs.</p>
          )}
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4">Liked Songs</h2>
          {likedSongs.length > 0 ? (
            <div className="grid grid-cols-2 gap-4">
              {likedSongs.map((song) => (
                <SongCard key={song.id} song={song} />
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground">No liked songs.</p>
          )}
        </section>
      </div>
    </div>
  );
};

export default Library;
