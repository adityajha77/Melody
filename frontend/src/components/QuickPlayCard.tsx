import { Song } from '@/hooks/useSongs'; // Import the new Song interface
import { Play } from 'lucide-react';
import { usePlayer } from '@/contexts/PlayerContext';
import { motion } from 'framer-motion';

interface QuickPlayCardProps {
  song: Song;
}

export const QuickPlayCard = ({ song }: QuickPlayCardProps) => {
  const { playSong } = usePlayer();

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      onClick={() => playSong(song)}
      className="flex items-center gap-3 bg-card/50 backdrop-blur-sm rounded-lg overflow-hidden cursor-pointer group hover:bg-card/80 transition-colors"
    >
      <img
        src={song.cover_image_url || '/placeholder.svg'}
        alt={song.title}
        className="w-16 h-16 object-cover"
      />
      <p className="font-semibold text-sm flex-1 truncate pr-2">{song.title}</p>
      <div className="pr-3 opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="p-2 bg-primary rounded-full">
          <Play className="h-4 w-4 fill-primary-foreground text-primary-foreground ml-0.5" />
        </div>
      </div>
    </motion.div>
  );
};
