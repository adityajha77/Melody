import React from 'react';
import { SongCard } from '@/components/SongCard';
import { QuickPlayCard } from '@/components/QuickPlayCard';
import { motion } from 'framer-motion';
import { useAuth } from '@/hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { TrendingUp, Sparkles, Clock } from 'lucide-react';
import { HeroSection } from '@/components/HeroSection';
import { Footer } from '@/components/Footer';
import { useSongs, Song } from '@/hooks/useSongs'; // Import Song interface
import { useArtists } from '@/hooks/useArtists';

interface GroupedSongs {
  [genreName: string]: Song[];
}

const Index = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const { songs, loading: songsLoading, error: songsError } = useSongs();
  const { artists, loading: artistsLoading, error: artistsError } = useArtists();

  const loading = songsLoading || artistsLoading;
  const error = songsError || artistsError;

  // Group songs by genre
  const groupedSongs: GroupedSongs = songs.reduce((acc: GroupedSongs, song) => {
    const genre = song.genre_name || 'Uncategorized'; // Use 'Uncategorized' for songs without a genre
    if (!acc[genre]) {
      acc[genre] = [];
    }
    acc[genre].push(song);
    return acc;
  }, {});


  if (!user) {
    return <HeroSection />;
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen text-lg">
        Loading music...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen text-red-500">
        Error: {error}
      </div>
    );
  }

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  // The previous mock data sections will be replaced by genre-based sections
  // Keeping the `recentlyPlayed` for the Quick Play Grid if desired
  const recentlyPlayed = songs.slice(0, 6);


  return (
    <>
      <Header />
      <div className="min-h-screen pb-32">
        <div className="px-6 pt-6">
          {/* Greeting */}
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold mb-6"
          >
            {getGreeting()}
          </motion.h1>

          {/* Quick Play Grid (can keep this for a mix of recent/popular) */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">Your Quick Mix</h2>
            <div className="grid grid-cols-2 gap-3">
              {recentlyPlayed.map((song, index) => (
                <motion.div
                  key={song.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <QuickPlayCard song={song} />
                </motion.div>
              ))}
            </div>
          </section>

          {/* Dynamically generated genre sections */}
          {Object.keys(groupedSongs).map((genreName) => (
            <section key={genreName} className="mb-8">
              <h2 className="text-2xl font-bold mb-4">{genreName}</h2>
              <div className="flex gap-4 overflow-x-auto pb-4 -mx-6 px-6 scrollbar-hide">
                {groupedSongs[genreName].map((song, index) => (
                  <motion.div
                    key={song.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <SongCard song={song} size="lg" />
                  </motion.div>
                ))}
              </div>
            </section>
          ))}

          {/* Meet the Artists (small and precise) */}
          <section className="mb-8">
            <h2 className="text-xl font-bold mb-4">Meet the Artists</h2>
            <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3"> {/* Smaller grid */}
              {artists.slice(0, 6).map((artist, index) => ( // Limit to 6 artists
                <motion.div
                  key={artist.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="relative rounded-full overflow-hidden aspect-square cursor-pointer shadow-lg w-24 h-24 mx-auto" // Smaller, circular images
                >
                  <img
                    src={artist.image_url || '/placeholder.svg'}
                    alt={artist.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-2 text-center"> {/* Smaller padding */}
                    <h3 className="text-sm font-bold text-white truncate">{artist.name}</h3> {/* Smaller text, no bio */}
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

        </div>
      </div>
      <Footer />
    </>
  );
};

export default Index;
