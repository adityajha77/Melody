import { Song } from '@/hooks/useSongs'; // Import the new Song interface
import { Play } from 'lucide-react';
import { usePlayer } from '@/contexts/PlayerContext';

interface SongCardProps {
  song: Song;
  size?: 'sm' | 'md' | 'lg';
}

export const SongCard = ({ song, size = 'md' }: SongCardProps) => {
  const { playSong } = usePlayer();

  const sizeClasses = {
    sm: 'w-32',
    md: 'w-40',
    lg: 'w-48'
  };

  return (
    <div className={`${sizeClasses[size]} flex-shrink-0 group cursor-pointer`} onClick={() => playSong(song)}>
      <div className="relative mb-3">
        <img
          src={song.cover_image_url || '/placeholder.svg'}
          alt={song.title}
          className="w-full aspect-square rounded-lg object-cover"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-lg">
          <div className="p-3 bg-primary rounded-full shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform">
            <Play className="h-6 w-6 fill-primary-foreground text-primary-foreground ml-0.5" />
          </div>
        </div>
      </div>
      <p className="font-semibold text-sm text-foreground truncate mb-1">{song.title}</p>
      <p className="text-xs text-muted-foreground truncate">{song.artist_name}</p>
      {song.genre_name && <p className="text-xs text-muted-foreground truncate">Genre: {song.genre_name}</p>}
    </div>
  );
};
