export interface Artist {
  id: string;
  name: string;
  persona: string;
  theme: string;
  avatar: string;
  description: string;
}

export interface Song {
  id: string;
  title: string;
  artistId: string;
  artistName: string;
  albumArt: string;
  duration: number;
  audioUrl: string;
  lyrics?: string[];
}

export const artists: Artist[] = [
  {
    id: '1',
    name: 'Aria',
    persona: 'The Pop Star',
    theme: 'vibrant-pink',
    avatar: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=400&h=400&fit=crop',
    description: 'Energetic pop anthems with infectious melodies'
  },
  {
    id: '2',
    name: 'Leo',
    persona: 'The Romantic',
    theme: 'deep-red',
    avatar: 'https://images.unsplash.com/photo-1511367461989-f85a21fda167?w=400&h=400&fit=crop',
    description: 'Soulful ballads and heartfelt serenades'
  },
  {
    id: '3',
    name: 'Cyber',
    persona: 'Lo-fi Electronic',
    theme: 'neon-cyan',
    avatar: 'https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=400&h=400&fit=crop',
    description: 'Chill beats and atmospheric electronic sounds'
  },
  {
    id: '4',
    name: 'Nova',
    persona: 'The Rebel',
    theme: 'electric-purple',
    avatar: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
    description: 'Bold rock anthems with attitude'
  },
  {
    id: '5',
    name: 'Echo',
    persona: 'The Dreamer',
    theme: 'soft-blue',
    avatar: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&h=400&fit=crop',
    description: 'Ambient soundscapes and ethereal vocals'
  }
];

export const songs: Song[] = [
  {
    id: '1',
    title: 'Neon Nights',
    artistId: '1',
    artistName: 'Aria',
    albumArt: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&h=600&fit=crop',
    duration: 213,
    audioUrl: '/audio/placeholder.mp3',
    lyrics: [
      'Dancing under neon lights',
      'The city comes alive tonight',
      'We\'re electric, we\'re on fire',
      'Taking us higher and higher',
      '',
      'Feel the rhythm, feel the beat',
      'Moving bodies to the heat',
      'We\'re unstoppable tonight',
      'Shining like stars so bright'
    ]
  },
  {
    id: '2',
    title: 'Midnight Dreams',
    artistId: '2',
    artistName: 'Leo',
    albumArt: 'https://images.unsplash.com/photo-1415886541506-6efc5e4b1786?w=600&h=600&fit=crop',
    duration: 245,
    audioUrl: '/audio/placeholder.mp3',
    lyrics: [
      'In the stillness of the night',
      'I dream of you by candlelight',
      'Your touch, your gentle voice',
      'With you I have no choice',
      '',
      'Lost in midnight dreams of you',
      'Every moment feels so true',
      'Forever in my heart you\'ll stay',
      'Even when you\'re far away'
    ]
  },
  {
    id: '3',
    title: 'Digital Waves',
    artistId: '3',
    artistName: 'Cyber',
    albumArt: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=600&h=600&fit=crop',
    duration: 189,
    audioUrl: '/audio/placeholder.mp3'
  },
  {
    id: '4',
    title: 'Heart on Fire',
    artistId: '1',
    artistName: 'Aria',
    albumArt: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=600&fit=crop',
    duration: 198,
    audioUrl: '/audio/placeholder.mp3'
  },
  {
    id: '5',
    title: 'Velvet Rose',
    artistId: '2',
    artistName: 'Leo',
    albumArt: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=600&h=600&fit=crop',
    duration: 267,
    audioUrl: '/audio/placeholder.mp3'
  },
  {
    id: '6',
    title: 'Lo-fi Sunset',
    artistId: '3',
    artistName: 'Cyber',
    albumArt: 'https://images.unsplash.com/photo-1446057032654-9d8885db76c6?w=600&h=600&fit=crop',
    duration: 203,
    audioUrl: '/audio/placeholder.mp3'
  },
  {
    id: '7',
    title: 'Electric Soul',
    artistId: '4',
    artistName: 'Nova',
    albumArt: 'https://images.unsplash.com/photo-1501612780327-45045538702b?w=600&h=600&fit=crop',
    duration: 221,
    audioUrl: '/audio/placeholder.mp3'
  },
  {
    id: '8',
    title: 'Stardust',
    artistId: '5',
    artistName: 'Echo',
    albumArt: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=600&h=600&fit=crop',
    duration: 234,
    audioUrl: '/audio/placeholder.mp3'
  },
  {
    id: '9',
    title: 'Thunder & Lightning',
    artistId: '4',
    artistName: 'Nova',
    albumArt: 'https://images.unsplash.com/photo-1464375117522-1311d6a5b81f?w=600&h=600&fit=crop',
    duration: 195,
    audioUrl: '/audio/placeholder.mp3'
  },
  {
    id: '10',
    title: 'Cosmic Journey',
    artistId: '5',
    artistName: 'Echo',
    albumArt: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=600&h=600&fit=crop',
    duration: 278,
    audioUrl: '/audio/placeholder.mp3'
  }
];
