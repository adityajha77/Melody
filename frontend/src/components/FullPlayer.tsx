import React, { useState } from 'react';
import { ChevronDown, Play, Pause, SkipForward, SkipBack, Shuffle, Repeat, ListMusic } from 'lucide-react';
import { usePlayer } from '@/contexts/PlayerContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Slider } from '@/components/ui/slider';
import { LyricsBottomSheet } from './LyricsBottomSheet'; // Import the new LyricsBottomSheet

export const FullPlayer = () => {
  const {
    currentSong,
    isPlaying,
    currentTime,
    duration,
    isShuffling,
    isLooping,
    togglePlay,
    playNext,
    playPrevious,
    toggleShuffle,
    toggleLoop,
    seek,
    setIsPlayerExpanded,
    isPlayerExpanded,
  } = usePlayer();

  const [showLyrics, setShowLyrics] = useState(false); // State to control LyricsBottomSheet visibility

  if (!currentSong) return null;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <AnimatePresence>
      {isPlayerExpanded && (
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', damping: 30, stiffness: 300 }}
          className="fixed inset-0 z-50 bg-background"
        >
          <div className="flex flex-col h-full p-6 pb-8">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
              <button
                onClick={() => setIsPlayerExpanded(false)}
                className="p-2 hover:bg-accent/10 rounded-full transition-colors"
              >
                <ChevronDown className="h-6 w-6" />
              </button>
              <p className="text-sm font-medium">Now Playing</p>
              <div className="w-10" />
            </div>

            {/* Album Art */}
            <div className="flex-1 flex items-center justify-center mb-8">
              <motion.img
                src={currentSong.cover_image_url || '/placeholder.svg'}
                alt={currentSong.title}
                className="w-full max-w-sm aspect-square rounded-2xl shadow-2xl object-cover"
                layoutId="album-art"
              />
            </div>

            {/* Song Info */}
            <div className="mb-6">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1 min-w-0">
                  <h2 className="text-2xl font-bold text-foreground truncate mb-1">
                    {currentSong.title}
                  </h2>
                  <p className="text-base text-muted-foreground truncate">
                    {currentSong.artist_name}
                  </p>
                </div>
                {/* Lyrics Button */}
                <button
                  onClick={() => setShowLyrics(true)} // Always show and toggle LyricsBottomSheet
                  className="p-2 hover:bg-accent/10 rounded-full transition-colors"
                >
                  <ListMusic className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-6">
              <Slider
                value={[currentTime]}
                max={duration}
                step={1}
                onValueChange={(value) => seek(value[0])}
                className="mb-2"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-between mb-4">
              <button
                onClick={toggleShuffle}
                className={`p-2 rounded-full transition-colors ${
                  isShuffling ? 'text-primary' : 'text-muted-foreground'
                }`}
              >
                <Shuffle className="h-5 w-5" />
              </button>

              <button
                onClick={playPrevious}
                className="p-2 hover:bg-accent/10 rounded-full transition-colors"
              >
                <SkipBack className="h-8 w-8" />
              </button>

              <button
                onClick={togglePlay}
                className="p-4 bg-primary rounded-full hover:scale-105 transition-transform"
              >
                {isPlaying ? (
                  <Pause className="h-8 w-8 fill-primary-foreground text-primary-foreground" />
                ) : (
                  <Play className="h-8 w-8 fill-primary-foreground text-primary-foreground ml-1" />
                )}
              </button>

              <button
                onClick={playNext}
                className="p-2 hover:bg-accent/10 rounded-full transition-colors"
              >
                <SkipForward className="h-8 w-8" />
              </button>

              <button
                onClick={toggleLoop}
                className={`p-2 rounded-full transition-colors ${
                  isLooping ? 'text-primary' : 'text-muted-foreground'
                }`}
              >
                <Repeat className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Lyrics Bottom Sheet */}
          <LyricsBottomSheet
            song={currentSong}
            isOpen={showLyrics}
            onOpenChange={setShowLyrics}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};
