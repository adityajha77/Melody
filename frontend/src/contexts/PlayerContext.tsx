import React, { createContext, useContext, useState, useRef, useEffect, useCallback } from 'react';
import { Song } from '../hooks/useSongs'; // Import Song interface from useSongs
import { useAuth } from '../hooks/useAuth'; // Import useAuth
import { useNavigate } from 'react-router-dom'; // Import useNavigate

interface PlayerContextType {
  currentSong: Song | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  isShuffling: boolean;
  isLooping: boolean;
  playSong: (song: Song, queue?: Song[]) => void;
  togglePlay: () => void;
  playNext: () => void;
  playPrevious: () => void;
  toggleShuffle: () => void;
  toggleLoop: () => void;
  seek: (time: number) => void;
  setIsPlayerExpanded: (expanded: boolean) => void;
  isPlayerExpanded: boolean;
  stopPlayback: () => void;
  queue: Song[];
  queueIndex: number;
}

const PlayerContext = createContext<PlayerContextType | undefined>(undefined);

export const PlayerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Lazily initialize Audio object only once
  const audioRef = useRef<HTMLAudioElement>(new Audio());
  const [currentSong, setCurrentSong] = useState<Song | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isShuffling, setIsShuffling] = useState(false);
  const [isLooping, setIsLooping] = useState(false);
  const [isPlayerExpanded, setIsPlayerExpanded] = useState(false);
  const [queue, setQueue] = useState<Song[]>([]);
  const [queueIndex, setQueueIndex] = useState(-1);
  const { user } = useAuth(); // Access user from AuthContext
  const navigate = useNavigate(); // For redirection

  const playSong = useCallback((song: Song, newQueue?: Song[]) => {
    // Debug log to inspect the song object being played
    console.log("PlayerContext: Playing song ID:", song.id, "Title:", song.title, "Lyrics:", song.lyrics);

    const audio = audioRef.current;
    if (!audio) return;

    // Premium content guarding
    if (song.is_premium && (!user || !user.is_premium)) {
      navigate('/premium'); // Redirect to premium page if not premium
      return;
    }
    audio.pause();
    audio.src = '';
    setCurrentTime(0); // Reset current time

    setCurrentSong(song);
    
    // --- DEBUGGING STEP ---
    console.log("Attempting to play audio with URL:", song.audio_url);
    // ----------------------

    audio.src = song.audio_url;
    audio.load(); // Load the new audio source

    // Wait for the audio to be ready before attempting to play
    audio.addEventListener('loadeddata', () => {
      setIsPlaying(true);
      audio.play().catch(e => {
          console.error("Error playing audio immediately after loadeddata:", e);
          // If autoplay blocked, ensure isPlaying is false to reflect reality
          setIsPlaying(false);
      });
    }, { once: true }); // Ensure this listener only runs once per song load


    if (newQueue) {
      setQueue(newQueue);
      setQueueIndex(newQueue.findIndex(qSong => qSong.id === song.id));
    } else if (queue.length === 0 || !queue.some(qSong => qSong.id === song.id)) {
      // If no new queue is provided, and current song is not in queue, add it.
      setQueue([song]);
      setQueueIndex(0);
    } else {
      setQueueIndex(queue.findIndex(qSong => qSong.id === song.id));
    }
  }, [queue, user, navigate, setCurrentSong, setIsPlaying, setQueue, setQueueIndex]);

  const playNext = useCallback(() => {
    if (queue.length === 0 || queueIndex === -1) return;

    if (isLooping) {
      if (currentSong) playSong(currentSong); // Loop current song
      return;
    }

    let nextIndex = queueIndex + 1;
    if (isShuffling) {
      nextIndex = Math.floor(Math.random() * queue.length);
    } else if (nextIndex >= queue.length) {
      nextIndex = 0; // Loop back to the start of the queue
    }

    const nextSong = queue[nextIndex];
    if (nextSong) {
      playSong(nextSong);
      setQueueIndex(nextIndex);
    }
  }, [queue, queueIndex, isLooping, isShuffling, currentSong, playSong]); // Added playSong to dependencies

  const playPrevious = useCallback(() => {
    if (queue.length === 0 || queueIndex === -1) return;

    if (isLooping) {
      if (currentSong) playSong(currentSong); // Loop current song
      return;
    }

    let prevIndex = queueIndex - 1;
    if (isShuffling) {
      prevIndex = Math.floor(Math.random() * queue.length);
    } else if (prevIndex < 0) {
      prevIndex = queue.length - 1; // Loop back to the end of the queue
    }

    const prevSong = queue[prevIndex];
    if (prevSong) {
      playSong(prevSong);
      setQueueIndex(prevIndex);
    }
  }, [queue, queueIndex, isLooping, isShuffling, currentSong, playSong]); // Added playSong to dependencies


  const setAudioData = useCallback(() => {
    setDuration(audioRef.current?.duration || 0);
    setCurrentTime(audioRef.current?.currentTime || 0);
  }, []);

  const setAudioTime = useCallback(() => setCurrentTime(audioRef.current?.currentTime || 0), []);

  const setAudioEnd = useCallback(() => {
    setIsPlaying(false);
    setCurrentTime(0);
    playNext(); // Automatically play the next song
  }, [playNext]);

  useEffect(() => {
    const audio = audioRef.current; // Correctly access the audio element from the ref
    if (!audio) return; // Should not happen with direct initialization

    audio.addEventListener('loadeddata', setAudioData);
    audio.addEventListener('timeupdate', setAudioTime);
    audio.addEventListener('ended', setAudioEnd);

    return () => {
      audio.removeEventListener('loadeddata', setAudioData);
      audio.removeEventListener('timeupdate', setAudioTime);
      audio.removeEventListener('ended', setAudioEnd);
      audio.pause();
      audio.src = ''; // Clear source on unmount
    };
  }, [setAudioData, setAudioTime, setAudioEnd]);

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !currentSong) {
      console.warn("TogglePlay called but no audio element or current song.");
      return;
    }

    // --- DEBUGGING STEP ---
    console.log("TogglePlay - isPlaying:", isPlaying, "audio.src:", audio.src, "currentSong.audio_url:", currentSong.audio_url);
    // ----------------------

    if (isPlaying) {
      audio.pause();
    } else {
      if (audio.src && audio.src !== window.location.href + '/') { // Only attempt play if a valid src is set and not default empty
        audio.play().catch(e => console.error("Error playing audio during toggle:", e));
      } else {
        console.warn("Cannot play: audio.src is empty or invalid during toggle. Current Song:", currentSong);
      }
    }
    setIsPlaying(prev => !prev);
  }, [currentSong, isPlaying]);

  const stopPlayback = useCallback(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.src = '';
    }
    setCurrentSong(null);
    setIsPlaying(false);
    setIsPlayerExpanded(false);
    setQueue([]);
    setQueueIndex(-1);
  }, []);


  const toggleShuffle = useCallback(() => {
    setIsShuffling(prev => !prev);
  }, []);

  const toggleLoop = useCallback(() => {
    setIsLooping(prev => !prev);
  }, []);

  const seek = useCallback((time: number) => {
    const audio = audioRef.current;
    if (audio) {
      audio.currentTime = time;
      setCurrentTime(time);
    }
  }, []);

  // Update current time as audio plays
  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      const handleTimeUpdate = () => setCurrentTime(audio.currentTime);
      audio.addEventListener('timeupdate', handleTimeUpdate);
      return () => audio.removeEventListener('timeupdate', handleTimeUpdate);
    }
  }, []);


  return (
    <PlayerContext.Provider
      value={{
        currentSong,
        isPlaying,
        currentTime,
        duration,
        isShuffling,
        isLooping,
        playSong,
        togglePlay,
        playNext,
        playPrevious,
        toggleShuffle,
        toggleLoop,
        seek,
        setIsPlayerExpanded,
        isPlayerExpanded,
        stopPlayback,
        queue,
        queueIndex,
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const usePlayer = () => {
  const context = useContext(PlayerContext);
  if (context === undefined) {
    throw new Error('usePlayer must be used within a PlayerProvider');
  }
  return context;
};
