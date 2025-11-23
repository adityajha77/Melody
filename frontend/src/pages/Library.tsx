import { songs } from '@/data/mockData';
import { SongCard } from '@/components/SongCard';

const Library = () => {
  return (
    <div className="min-h-screen pb-32 pt-6">
      <div className="px-6">
        <h1 className="text-3xl font-bold mb-6">Your Library</h1>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-4">Recently Played</h2>
          <div className="grid grid-cols-2 gap-4">
            {songs.slice(0, 6).map((song) => (
              <SongCard key={song.id} song={song} />
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4">Liked Songs</h2>
          <div className="grid grid-cols-2 gap-4">
            {songs.slice(3, 7).map((song) => (
              <SongCard key={song.id} song={song} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Library;
