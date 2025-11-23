import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Search as SearchIcon } from 'lucide-react';
import { songs, artists } from '@/data/mockData';
import { SongCard } from '@/components/SongCard';

const Search = () => {
  const [query, setQuery] = useState('');

  const filteredSongs = songs.filter(
    (song) =>
      song.title.toLowerCase().includes(query.toLowerCase()) ||
      song.artistName.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="min-h-screen pb-32 pt-6">
      <div className="px-6">
        <h1 className="text-3xl font-bold mb-6">Search</h1>

        <div className="relative mb-8">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Songs, artists..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {query ? (
          <div>
            <h2 className="text-xl font-bold mb-4">Results</h2>
            <div className="grid grid-cols-2 gap-4">
              {filteredSongs.map((song) => (
                <SongCard key={song.id} song={song} />
              ))}
            </div>
            {filteredSongs.length === 0 && (
              <p className="text-center text-muted-foreground mt-8">No results found</p>
            )}
          </div>
        ) : (
          <div>
            <h2 className="text-xl font-bold mb-4">Browse All</h2>
            <div className="grid grid-cols-2 gap-4">
              {artists.map((artist) => (
                <div
                  key={artist.id}
                  className="relative rounded-lg overflow-hidden aspect-square cursor-pointer"
                >
                  <img
                    src={artist.avatar}
                    alt={artist.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-4">
                    <h3 className="text-lg font-bold">{artist.name}</h3>
                    <p className="text-xs text-muted-foreground">{artist.persona}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Search;
