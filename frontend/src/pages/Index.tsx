import { songs, artists } from '@/data/mockData';
import { SongCard } from '@/components/SongCard';
import { QuickPlayCard } from '@/components/QuickPlayCard';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { TrendingUp, Sparkles, Clock } from 'lucide-react';

const Index = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
          >
            AI Music Streaming
          </motion.h1>
          <p className="text-muted-foreground mb-8">Discover music created by AI artists</p>
          <div className="flex gap-4 justify-center">
            <Button onClick={() => navigate('/auth')} size="lg">
              Sign In
            </Button>
            <Button onClick={() => navigate('/auth')} variant="outline" size="lg">
              Sign Up
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const recentlyPlayed = songs.slice(0, 6);
  const weeklyDrops = songs.slice(0, 5);
  const trending = songs.slice(2, 7);
  const newReleases = songs.slice(5, 10);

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

          {/* Quick Play Grid */}
          <section className="mb-8">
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

          {/* Weekly Drops */}
          <section className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-bold">Weekly Drops</h2>
            </div>
            <div className="flex gap-4 overflow-x-auto pb-4 -mx-6 px-6 scrollbar-hide">
              {weeklyDrops.map((song, index) => (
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

          {/* Trending Now */}
          <section className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-bold">Trending Now</h2>
            </div>
            <div className="flex gap-4 overflow-x-auto pb-4 -mx-6 px-6 scrollbar-hide">
              {trending.map((song, index) => (
                <motion.div
                  key={song.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <SongCard song={song} />
                </motion.div>
              ))}
            </div>
          </section>

          {/* Meet the Artists */}
          <section className="mb-8">
            <h2 className="text-xl font-bold mb-4">Meet the Artists</h2>
            <div className="grid grid-cols-2 gap-4">
              {artists.map((artist, index) => (
                <motion.div
                  key={artist.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="relative rounded-xl overflow-hidden aspect-square cursor-pointer shadow-lg"
                >
                  <img
                    src={artist.avatar}
                    alt={artist.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-4">
                    <h3 className="text-lg font-bold mb-1">{artist.name}</h3>
                    <p className="text-xs text-muted-foreground">{artist.persona}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* New Releases */}
          <section className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Clock className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-bold">New Releases</h2>
            </div>
            <div className="flex gap-4 overflow-x-auto pb-4 -mx-6 px-6 scrollbar-hide">
              {newReleases.map((song, index) => (
                <motion.div
                  key={song.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <SongCard song={song} />
                </motion.div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

export default Index;
