import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';

export interface Album {
  id: string;
  title: string;
  artist_id: string;
  cover_image_url: string | null;
  release_date: string | null;
  created_at: string;
  artist_name?: string; // To be populated via join
}

export const useAlbums = () => {
  const [albums, setAlbums] = useState<Album[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAlbums = async () => {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from('albums')
          .select(`
            *,
            artists ( name )
          `);

        if (error) {
          throw error;
        }

        const formattedAlbums: Album[] = data.map((album: { artists: { name: string } } & Album) => ({
          ...album,
          artist_name: album.artists?.name || 'Unknown Artist',
        }));

        setAlbums(formattedAlbums);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchAlbums();
  }, []);

  return { albums, loading, error };
};
