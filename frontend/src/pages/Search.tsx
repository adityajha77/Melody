import React, { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Search as SearchIcon } from 'lucide-react';
import { SongCard } from '@/components/SongCard';
import { supabase } from '@/lib/supabaseClient'; // Import Supabase client

const Search = () => {
  const [query, setQuery] = useState('');
  const [songs, setSongs] = useState([]);
  const [artists, setArtists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAllData = async () => {
      setLoading(true);
      try {
        const { data: songsData, error: songsError } = await supabase
          .from('songs')
          .select('*, artists(name)'); // Select songs and their artist names
        if (songsError) throw songsError;
        setSongs(songsData.map(song => ({ ...song, artistName: song.artists.name }))); // Flatten artist name

        const { data: artistsData, error: artistsError } = await supabase
          .from('artists')
          .select('*');
        if (artistsError) throw artistsError;
        setArtists(artistsData);

      } catch (err) {
        console.error('Error fetching search data:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, []);

  const filteredSongs = songs.filter(
    (song) =>
      song.title.toLowerCase().includes(query.toLowerCase()) ||
      (song.artistName && song.artistName.toLowerCase().includes(query.toLowerCase()))
  );

  if (loading) {
    return (
      <div className="min-h-screen pb-32 pt-6 flex justify-center items-center text-lg">
        Loading search data...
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
            {filteredSongs.length > 0 ? (
              <div className="grid grid-cols-2 gap-4">
                {filteredSongs.map((song) => (
                  <SongCard key={song.id} song={song} />
                ))}
              </div>
            ) : (
              <p className="text-center text-muted-foreground mt-8">No results found</p>
            )}
          </div>
        ) : (
          <div>
            <h2 className="text-xl font-bold mb-4">Browse All Artists</h2>
            {artists.length > 0 ? (
              <div className="grid grid-cols-2 gap-4">
                {artists.map((artist) => (
                  <div
                    key={artist.id}
                    className="relative rounded-lg overflow-hidden aspect-square cursor-pointer shadow-lg"
                  >
                    <img
                      src={artist.image_url}
                      alt={artist.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-4">
                      <h3 className="text-lg font-bold">{artist.name}</h3>
                      <p className="text-xs text-muted-foreground">{artist.bio}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-muted-foreground mt-8">No artists to browse.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Search;
