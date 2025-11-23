import React, { createContext, useContext, useState, useRef } from 'react';
import { Song } from '@/data/mockData';

interface PlayerContextType {
  currentSong: Song | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  isShuffling: boolean;
  isLooping: boolean;
  playSong: (song: Song) => void;
  togglePlay: () => void;
  playNext: () => void;
  playPrevious: () => void;
  toggleShuffle: () => void;
  toggleLoop: () => void;
  seek: (time: number) => void;
  setIsPlayerExpanded: (expanded: boolean) => void;
  isPlayerExpanded: boolean;
}

const PlayerContext = createContext<PlayerContextType | undefined>(undefined);

export const PlayerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentSong, setCurrentSong] = useState<Song | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isShuffling, setIsShuffling] = useState(false);
  const [isLooping, setIsLooping] = useState(false);
  const [isPlayerExpanded, setIsPlayerExpanded] = useState(false);

  const playSong = (song: Song) => {
    setCurrentSong(song);
    setIsPlaying(true);
    setDuration(song.duration);
    setCurrentTime(0);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const playNext = () => {
    // Mock implementation
    console.log('Playing next song');
  };

  const playPrevious = () => {
    // Mock implementation
    console.log('Playing previous song');
  };

  const toggleShuffle = () => {
    setIsShuffling(!isShuffling);
  };

  const toggleLoop = () => {
    setIsLooping(!isLooping);
  };

  const seek = (time: number) => {
    setCurrentTime(time);
  };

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
        isPlayerExpanded
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
};

export const usePlayer = () => {
  const context = useContext(PlayerContext);
  if (context === undefined) {
    throw new Error('usePlayer must be used within a PlayerProvider');
  }
  return context;
};
