/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Eye, Terminal, Activity, Zap } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-cyan-400 font-mono relative overflow-hidden crt-flicker selection:bg-pink-500 selection:text-white">
      {/* Visual Infrastructure */}
      <div className="scanlines" />
      
      {/* Background Distortions */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-[10%] w-px h-full bg-cyan-500/20" />
        <div className="absolute top-0 right-[15%] w-px h-full bg-pink-500/20" />
        <div className="absolute top-[20%] left-0 w-full h-px bg-cyan-500/10" />
        <div className="absolute bottom-[30%] left-0 w-full h-px bg-pink-500/10" />
      </div>

      <main className="relative z-10 container mx-auto px-4 py-12 flex flex-col items-center">
        {/* Header Unit */}
        <header className="mb-16 w-full max-w-4xl border-l-4 border-cyan-500 pl-8 py-4 relative screen-tear">
          <div className="absolute -left-1 top-0 w-1 h-full bg-pink-500 animate-pulse" />
          
          <div className="flex items-center gap-4 mb-2">
            <Terminal size={18} className="text-cyan-400" />
            <span className="text-xs tracking-[0.4em] uppercase text-pink-500 glitch-magenta">
              System.Initialize() // Access Granted
            </span>
          </div>
          
          <h1 className="text-8xl md:text-9xl font-black uppercase tracking-tighter leading-[0.8] mb-4 glitch-cyan">
            NEON<br />
            <span className="text-pink-500 glitch-magenta">RHYTHM</span><br />
            SNAKE
          </h1>

          <div className="flex items-center gap-6 mt-6">
            <div className="flex items-center gap-2">
              <Activity size={14} />
              <span className="text-[10px] tracking-widest uppercase opacity-60">Status: Oscillating</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap size={14} className="text-yellow-400" />
              <span className="text-[10px] tracking-widest uppercase opacity-60">Core: Overclocked</span>
            </div>
          </div>
        </header>

        {/* Tactical Grid */}
        <div className="w-full max-w-7xl grid grid-cols-1 xl:grid-cols-12 gap-12 items-start px-4">
          
          {/* Unit 01: Machine Intelligence */}
          <div className="xl:col-span-3 flex flex-col gap-8">
            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="p-6 bg-black border-2 border-cyan-500/40 relative group"
            >
              <div className="absolute -top-3 -left-3 px-2 bg-black border border-cyan-500 text-[10px] font-bold uppercase tracking-widest text-cyan-400">
                Data_Log.01
              </div>
              <div className="flex items-center gap-3 mb-6">
                <Eye size={20} className="text-pink-500 group-hover:animate-ping" />
                <h4 className="font-bold uppercase tracking-tighter text-xl">The Neural Link</h4>
              </div>
              <p className="text-cyan-400/80 text-lg leading-tight mb-6">
                SYNCHRONIZE HAND-EYE COORDINATION WITH THE AUDITORY FLOW. THE SNAKE IS A FRAGMENT OF YOUR OWN WILL. DO NOT LET THE GRID WIN.
              </p>
              <div className="h-px w-full bg-cyan-500/20 mb-4" />
              <div className="flex flex-col gap-2">
                {[1, 2, 3].map(i => (
                  <div key={i} className="flex items-center justify-between opacity-40 hover:opacity-100 transition-opacity cursor-crosshair">
                    <span className="text-[10px]">RECOVERY_PT_{i}00</span>
                    <span className="text-[10px]">[ENABLED]</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="p-6 bg-pink-500/10 border-2 border-pink-500/40 relative"
            >
              <div className="absolute -top-3 -left-3 px-2 bg-black border border-pink-500 text-[10px] font-bold uppercase tracking-widest text-pink-400">
                Audio_Flux.v2
              </div>
              <p className="text-pink-400 text-xl font-bold italic leading-none mb-4 screen-tear">
                FEEDBACK LOOP DETECTED.
              </p>
              <div className="grid grid-cols-4 gap-1 h-12">
                {[...Array(12)].map((_, i) => (
                  <div key={i} className={`bg-pink-500/30 ${i % 3 === 0 ? 'animate-pulse' : ''}`} />
                ))}
              </div>
            </motion.div>
          </div>

          {/* Unit 02: Simulation Buffer */}
          <div className="xl:col-span-5 flex justify-center">
            <div className="relative p-2 border-2 border-cyan-400/20 shadow-[0_0_100px_rgba(34,211,238,0.1)]">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 bg-black border-x border-t border-cyan-400 text-[10px] uppercase tracking-[0.5em] text-cyan-400">
                Active_Simulation
              </div>
              <SnakeGame />
            </div>
          </div>

          {/* Unit 03: Sonic Extraction */}
          <div className="xl:col-span-4 flex flex-col gap-6 items-center">
             <div className="w-full p-2 border-2 border-cyan-400/20">
               <MusicPlayer />
             </div>
             
             <div className="w-full p-6 border border-pink-500/20 bg-pink-500/5 text-center">
               <span className="text-[10px] uppercase tracking-[0.6em] text-pink-500/60 block mb-2">Protocol 77-B</span>
               <p className="text-xs opacity-40 font-mono">
                 CONTINUOUS MONITORING OF BIOMETRIC DATA THROUGH SYNTHETIC WAVELENGTHS.
               </p>
             </div>
          </div>
        </div>

        {/* Global Footer System */}
        <footer className="mt-24 w-full max-w-4xl border-t border-cyan-500/20 pt-8 flex flex-col items-center gap-4">
          <div className="flex gap-12 text-[10px] tracking-[0.3em] uppercase text-cyan-400/40">
            <span>Uptime: 0x442A</span>
            <span>Memory: 1.2TB</span>
            <span>Protocol: GLITCH_ART</span>
          </div>
          <div className="text-[10px] opacity-20 uppercase font-mono italic">
            "We are but noise in the machine"
          </div>
        </footer>
      </main>

      {/* Decorative Glitch Overlays */}
      <div className="fixed top-20 right-[5%] w-12 h-64 bg-cyan-500/5 blur-2xl pointer-events-none" />
      <div className="fixed bottom-40 left-[2%] w-32 h-1 bg-pink-500/20 blur-xl pointer-events-none animate-pulse" />
    </div>
  );
}

