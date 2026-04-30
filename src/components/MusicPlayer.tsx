import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipForward, SkipBack, Zap, Activity } from 'lucide-react';
import { TRACKS } from '../constants';

const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  const currentTrack = TRACKS[currentTrackIndex];

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(console.error);
    }
    setIsPlaying(!isPlaying);
  };

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
    setProgress(0);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
    setProgress(0);
  };

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(console.error);
    }
  }, [currentTrackIndex, isPlaying]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => {
      setProgress((audio.currentTime / audio.duration) * 100);
    };

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', nextTrack);
    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
      audio.removeEventListener('ended', nextTrack);
    };
  }, []);

  const formatTime = (seconds: number) => {
    if (isNaN(seconds)) return '0:00';
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div id="music-player" className="w-[380px] p-8 bg-black border-2 border-pink-500/30 relative overflow-hidden">
      <div className="absolute top-0 right-0 p-1 bg-pink-500 text-black text-[8px] font-bold uppercase tracking-widest">
        Extraction_Active
      </div>

      <audio
        ref={audioRef}
        src={currentTrack.audioUrl}
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
      />

      <div className="flex flex-col items-center gap-8">
        {/* Album Art (CRT Style) */}
        <div className="relative w-full aspect-square bg-white shadow-[0_0_20px_rgba(255,255,255,0.1)] p-0.5 overflow-hidden border border-white/20">
          <motion.div
            animate={{ 
              scale: isPlaying ? [1, 1.02, 1] : 1,
              opacity: isPlaying ? [0.8, 1, 0.9] : 1
            }}
            transition={{ duration: 0.1, repeat: Infinity }}
            className="w-full h-full relative"
          >
            <img
              src={currentTrack.coverUrl}
              alt={currentTrack.title}
              className="w-full h-full object-cover grayscale brightness-125 contrast-150"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-cyan-500/20 mix-blend-color" />
            <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]" />
          </motion.div>
          {isPlaying && (
            <div className="absolute top-4 left-4 flex items-center gap-2">
                <div className="w-2 h-2 bg-red-600 animate-pulse rounded-full" />
                <span className="text-[10px] font-bold text-white uppercase tracking-tighter drop-shadow-md">REC</span>
            </div>
          )}
        </div>

        {/* Track Info */}
        <div className="w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTrack.id}
              initial={{ x: 30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -30, opacity: 0 }}
              className="flex flex-col gap-1 border-l-2 border-cyan-400 pl-4 py-2"
            >
              <h3 className="text-3xl font-black text-white italic tracking-tighter uppercase leading-none glitch-cyan">
                {currentTrack.title}
              </h3>
              <p className="text-pink-500 font-bold text-[10px] uppercase tracking-[0.4em]">
                {currentTrack.artist}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Binary Progress */}
        <div className="w-full space-y-4">
          <div className="w-full flex flex-col gap-2">
            <div className="w-full h-4 bg-white/5 border border-white/10 relative overflow-hidden">
               <motion.div 
                 animate={{ left: ["-100%", "100%"] }}
                 transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                 className="absolute top-0 w-24 h-full bg-cyan-400/20 skew-x-[45deg]"
               />
               <motion.div
                 initial={{ width: 0 }}
                 animate={{ width: `${progress}%` }}
                 className="h-full bg-cyan-400 relative z-10"
               />
            </div>
            <div className="flex justify-between text-[10px] text-cyan-400/60 font-bold uppercase tracking-widest">
              <span>{formatTime(audioRef.current?.currentTime || 0)}</span>
              <span>{formatTime(currentTrack.duration)}</span>
            </div>
          </div>

          {/* Machine Controls */}
          <div className="flex items-center justify-between w-full">
            <button
                onClick={prevTrack}
                className="w-12 h-12 border border-white/20 text-white/40 hover:text-cyan-400 hover:border-cyan-400 transition-all flex items-center justify-center"
            >
                <SkipBack size={20} />
            </button>
            
            <button
                onClick={togglePlay}
                className={`w-28 h-14 font-black uppercase tracking-widest transition-all skew-x-[-12deg] flex items-center justify-center gap-2 ${isPlaying ? 'bg-pink-500 text-black shadow-[4px_4px_0_white]' : 'bg-white text-black shadow-[4px_4px_0_#ff00ff]'}`}
            >
                {isPlaying ? <Pause size={24} /> : <Play size={24} />}
                <span className="text-xs">{isPlaying ? 'HALT' : 'LINK'}</span>
            </button>

            <button
                onClick={nextTrack}
                className="w-12 h-12 border border-white/20 text-white/40 hover:text-cyan-400 hover:border-cyan-400 transition-all flex items-center justify-center"
            >
                <SkipForward size={20} />
            </button>
          </div>
        </div>

        <div className="w-full flex items-center justify-between opacity-20 hover:opacity-100 transition-opacity">
            <div className="flex items-center gap-2">
                <Activity size={12} />
                <span className="text-[10px] uppercase font-bold tracking-widest">Bitrate: 320kbps</span>
            </div>
            <div className="flex items-center gap-2">
                <Zap size={12} />
                <span className="text-[10px] uppercase font-bold tracking-widest">WAVE_EXTERN</span>
            </div>
        </div>
      </div>
    </div>
  );
};

export default MusicPlayer;
