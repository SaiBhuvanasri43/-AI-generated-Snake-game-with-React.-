import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music } from 'lucide-react';
import { motion } from 'motion/react';

interface Track {
  id: number;
  title: string;
  artist: string;
  url: string;
  color: string;
}

const DUMMY_TRACKS: Track[] = [
  {
    id: 1,
    title: "CYBER_PULSE_01",
    artist: "NEURAL_LINK",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    color: "var(--color-neon-cyan)"
  },
  {
    id: 2,
    title: "MAGENTA_VOID",
    artist: "SYNTH_GHOST",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    color: "var(--color-neon-magenta)"
  },
  {
    id: 3,
    title: "GLITCH_DREAM",
    artist: "DATA_STREAM",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    color: "var(--color-neon-yellow)"
  }
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(() => setIsPlaying(false));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setProgress(0);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setProgress(0);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  return (
    <div className="w-full max-w-[400px] glitch-border bg-black/60 p-6 backdrop-blur-sm">
      <audio 
        ref={audioRef} 
        src={currentTrack.url} 
        onTimeUpdate={handleTimeUpdate}
        onEnded={nextTrack}
      />
      
      <div className="flex items-center gap-4 mb-6">
        <motion.div 
          animate={isPlaying ? { rotate: 360 } : {}}
          transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
          className="w-16 h-16 glitch-border flex items-center justify-center bg-black"
          style={{ borderColor: currentTrack.color }}
        >
          <Music size={32} style={{ color: currentTrack.color }} />
        </motion.div>
        
        <div className="flex-1 overflow-hidden">
          <h3 className="font-pixel text-[10px] text-neon-cyan mb-1 truncate glitch-text">
            {currentTrack.title}
          </h3>
          <p className="font-terminal text-neon-magenta text-sm opacity-80">
            {currentTrack.artist}
          </p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="relative h-1 bg-white/10 mb-6 overflow-hidden">
        <motion.div 
          className="absolute top-0 left-0 h-full bg-neon-cyan"
          style={{ width: `${progress}%`, boxShadow: '0 0 10px var(--color-neon-cyan)' }}
        />
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <button onClick={prevTrack} className="text-neon-cyan hover:text-white transition-colors">
          <SkipBack size={24} />
        </button>
        
        <button 
          onClick={togglePlay}
          className="w-12 h-12 rounded-full glitch-border flex items-center justify-center bg-transparent text-neon-cyan hover:bg-neon-cyan hover:text-black transition-all"
        >
          {isPlaying ? <Pause size={24} /> : <Play size={24} className="ml-1" />}
        </button>

        <button onClick={nextTrack} className="text-neon-cyan hover:text-white transition-colors">
          <SkipForward size={24} />
        </button>

        <div className="flex items-center gap-2 text-neon-magenta opacity-50">
          <Volume2 size={16} />
          <div className="w-12 h-1 bg-white/10">
             <div className="w-2/3 h-full bg-neon-magenta" />
          </div>
        </div>
      </div>

      {/* Visualizer Mock */}
      <div className="mt-6 flex items-end justify-between h-8 gap-[2px]">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            animate={isPlaying ? {
              height: [8, Math.random() * 32 + 4, 8]
            } : { height: 4 }}
            transition={{ repeat: Infinity, duration: 0.5, delay: i * 0.05 }}
            className="flex-1 bg-neon-cyan opacity-40"
          />
        ))}
      </div>
    </div>
  );
};
