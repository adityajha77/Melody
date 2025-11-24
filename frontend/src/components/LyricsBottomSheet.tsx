import React from 'react';
import { Song } from '../hooks/useSongs';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from './ui/sheet';
import { ScrollArea } from './ui/scroll-area';
import { motion } from 'framer-motion';

interface LyricsBottomSheetProps {
  song: Song | null;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export const LyricsBottomSheet: React.FC<LyricsBottomSheetProps> = ({ song, isOpen, onOpenChange }) => {
  if (!song || !song.lyrics || song.lyrics.sections.length === 0) { // Changed condition for array of sections
    return (
      <Sheet open={isOpen} onOpenChange={onOpenChange}>
        <SheetContent side="bottom" className="h-[80vh] flex flex-col bg-black/80 backdrop-blur-md text-white">
          <SheetHeader>
            <SheetTitle className="text-white">Lyrics for "{song?.title || 'Unknown'}"</SheetTitle>
            <SheetDescription className="text-gray-400">No lyrics available for this song.</SheetDescription>
          </SheetHeader>
          <div className="flex-grow flex items-center justify-center text-gray-400">
            <p>Lyrics will appear here if available.</p>
          </div>
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent side="bottom" className="h-[80vh] flex flex-col bg-black/80 backdrop-blur-md text-white">
        <SheetHeader>
          <SheetTitle className="text-white">Lyrics for "{song.title}"</SheetTitle>
          <SheetDescription className="text-gray-400">{song.artist_name}</SheetDescription>
        </SheetHeader>
        <ScrollArea className="flex-grow overflow-hidden pr-4">
          <div className="text-center py-8">
            {song.lyrics.sections.map((section, sectionIndex) => (
              <div key={sectionIndex} className="mb-6">
                <motion.h3
                  className="text-primary font-bold text-xl mb-2 capitalize"
                  initial={{ opacity: 0.7 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.1 }}
                >
                  {section.type}
                </motion.h3>
                {section.lyrics.map((line, lineIndex) => (
                  <motion.p
                    key={`${sectionIndex}-${lineIndex}`}
                    className="text-lg text-gray-200 mb-1"
                    initial={{ opacity: 0.7 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.1 }}
                  >
                    {line}
                  </motion.p>
                ))}
              </div>
            ))}
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
};
