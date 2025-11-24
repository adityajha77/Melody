import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';

export interface LyricLine {
  time: number;
  text: string;
}

export interface Song {
  id: string;
  title: string;
  artist_id: string;
  album_id: string | null;
  audio_url: string;
  cover_image_url: string;
  duration: number;
  genre_id: string | null;
  release_date: string | null;
  flatLyrics: LyricLine[] | null; // Flattened for time-syncing, if available
  lyrics: LyricsJsonObject | null; // Original structured lyrics object from DB
  is_premium: boolean;
  created_at: string;
  artist_name?: string; // To be populated via join
  album_title?: string; // To be populated via join
  genre_name?: string; // To be populated via join
}

// Define the interface for the new array-based lyrics JSON object structure from the database
interface LyricsJsonObject {
  title?: string; // Optional title in the lyrics JSON
  artist?: string; // Optional artist in the lyrics JSON
  sections: {
    type: string;
    lyrics: string[];
  }[];
}

// Define an interface for the raw data received from Supabase join
interface SupabaseSongData extends Song {
  artists: { name: string } | null;
  albums: { title: string } | null;
  genres: { name: string } | null;
}

export const useSongs = () => {
  const [songs, setSongs] = useState<Song[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSongs = async () => {
      try {
        setLoading(true);
        // Fetch songs and join with artists and albums to get their names/titles
        const { data, error } = await supabase
          .from('songs')
          .select(`
            *,
            artists ( name ),
            albums ( title ),
            genres ( name )
          `);

        if (error) {
          throw error;
        }

        const formattedSongs: Song[] = data.map((song: SupabaseSongData) => {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          let rawLyricsContent: any = song.lyrics;
          let structuredLyricsToAssign: LyricsJsonObject | null = null;
          let flatLyricsToAssign: LyricLine[] | null = null;

          // Step 1: Attempt to parse if it's a JSON string
          if (typeof rawLyricsContent === 'string') {
            try {
              const parsed = JSON.parse(rawLyricsContent);
              rawLyricsContent = parsed; // Update rawLyricsContent to the parsed object/array
            } catch (e) {
              // Not a valid JSON string, keep as plain text string
              console.warn("useSongs: Lyrics content is a string but not valid JSON:", e);
              // In this case, rawLyricsContent remains the original string
            }
          }

          // Handle the new "object-of-sections" format from user's latest example
          if (rawLyricsContent && typeof rawLyricsContent === 'object' && 'lyrics' in rawLyricsContent && typeof rawLyricsContent.lyrics === 'object' && !Array.isArray(rawLyricsContent.lyrics)) {
              const objectSections = rawLyricsContent.lyrics as { [key: string]: string[] | string };
              const convertedSections = Object.entries(objectSections).map(([type, content]) => ({
                  type: type.replace(/_/g, ' '), // Format type to be more readable
                  lyrics: Array.isArray(content) ? content : (typeof content === 'string' ? content.split('\n') : [])
              }));
              structuredLyricsToAssign = {
                  title: rawLyricsContent.title || song.title,
                  artist: rawLyricsContent.artist || song.artist_name,
                  sections: convertedSections
              };
          }
          // Step 2: Attempt to assign structured lyrics (original array of sections format)
          else if (rawLyricsContent && typeof rawLyricsContent === 'object' && !Array.isArray(rawLyricsContent) && 'sections' in rawLyricsContent && Array.isArray((rawLyricsContent as LyricsJsonObject).sections)) {
            structuredLyricsToAssign = rawLyricsContent as LyricsJsonObject;
          }
          // Fallback: If rawLyricsContent is a simple string (plain text)
          else if (typeof rawLyricsContent === 'string' && rawLyricsContent.trim() !== '') {
            structuredLyricsToAssign = {
                sections: [{
                    type: "Verse",
                    lyrics: rawLyricsContent.split('\n').filter(line => line.trim() !== '')
                }]
            };
          }
          // Fallback: If rawLyricsContent is already a LyricLine[] array
          else if (Array.isArray(rawLyricsContent) && rawLyricsContent.length > 0 && 'text' in rawLyricsContent[0]) { // Check for text property to ensure it's LyricLine[]
            // Convert flat lyrics to a simple structured form
            structuredLyricsToAssign = {
                sections: [{
                    type: "Lyrics",
                    lyrics: rawLyricsContent.map((line: LyricLine) => line.text) // Ensure line is LyricLine
                }]
            };
          }
          // --- Generate Flat Lyrics from structuredLyricsToAssign if it was successfully created ---
          if (structuredLyricsToAssign) {
            const allLyricTexts: string[] = [];
            structuredLyricsToAssign.sections.forEach(section => {
                allLyricTexts.push(...section.lyrics);
            });
            flatLyricsToAssign = allLyricTexts.map((text, index) => ({
              time: index * 5, // Placeholder: 5 seconds per line
              text: text,
            }));
          }


          return {
            ...song,
            artist_name: song.artists?.name || 'Unknown Artist',
            album_title: song.albums?.title || 'Unknown Album',
            genre_name: song.genres?.name || 'Unknown Genre',
            flatLyrics: flatLyricsToAssign,
            lyrics: structuredLyricsToAssign,
          };
        });

        setSongs(formattedSongs);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchSongs();
  }, []);

  return { songs, loading, error };
};
