import { Play, Pause, SkipForward, X } from 'lucide-react';
import { usePlayer } from '@/contexts/PlayerContext';
import { motion } from 'framer-motion';

export const MiniPlayer = () => {
  const { currentSong, isPlaying, togglePlay, setIsPlayerExpanded, stopPlayback } = usePlayer();

  if (!currentSong) return null;

  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="fixed bottom-16 left-0 right-0 z-30 border-t border-border/50 bg-card/90 backdrop-blur-xl"
      onClick={() => setIsPlayerExpanded(true)}
    >
      <div className="flex items-center justify-between p-3 pr-4"> {/* Added justify-between and pr-4 */}
        <div className="flex items-center gap-3"> {/* Group image and text */}
          <img
            src={currentSong.cover_image_url || '/placeholder.svg'}
            alt={currentSong.title}
            className="w-12 h-12 rounded-lg object-cover"
          />
          
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-foreground truncate">
              {currentSong.title}
            </p>
            <p className="text-xs text-muted-foreground truncate">
              {currentSong.artist_name}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1"> {/* Group play/skip/cancel buttons */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              togglePlay();
            }}
            className="p-2 hover:bg-accent/10 rounded-full transition-colors"
          >
            {isPlaying ? (
              <Pause className="h-6 w-6 fill-primary text-primary" />
            ) : (
              <Play className="h-6 w-6 fill-primary text-primary" />
            )}
          </button>

          <button className="p-2 hover:bg-accent/10 rounded-full transition-colors">
            <SkipForward className="h-5 w-5 text-foreground" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              stopPlayback();
            }}
            className="p-2 hover:bg-accent/10 rounded-full transition-colors"
          >
            <X className="h-5 w-5 text-foreground" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};
