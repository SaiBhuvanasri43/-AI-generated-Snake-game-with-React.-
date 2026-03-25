/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Cpu, Zap, Activity } from 'lucide-react';

export default function App() {
  const [booting, setBooting] = useState(true);
  const [bootText, setBootText] = useState<string[]>([]);

  useEffect(() => {
    const lines = [
      "INITIALIZING_CORE_SYSTEM...",
      "LOADING_NEURAL_NETWORKS...",
      "ESTABLISHING_DATA_LINK...",
      "BYPASSING_FIREWALLS...",
      "GLITCH_PROTOCOL_ACTIVE.",
      "SYSTEM_READY."
    ];

    let currentLine = 0;
    const interval = setInterval(() => {
      if (currentLine < lines.length) {
        setBootText(prev => [...prev, lines[currentLine]]);
        currentLine++;
      } else {
        setTimeout(() => setBooting(false), 1000);
        clearInterval(interval);
      }
    }, 400);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen w-full relative overflow-hidden flex flex-col items-center justify-center bg-glitch-bg">
      {/* CRT Scanline Overlay */}
      <div className="scanline" />
      <div className="absolute inset-0 pointer-events-none z-50 opacity-10 bg-[radial-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_100%),linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]" />

      <AnimatePresence>
        {booting ? (
          <motion.div 
            key="boot"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            className="z-[100] fixed inset-0 bg-black flex flex-col items-center justify-center p-8"
          >
            <div className="w-full max-w-md font-terminal text-neon-cyan">
              <div className="mb-8 flex items-center gap-4">
                <Cpu className="animate-pulse" size={32} />
                <h1 className="text-2xl font-pixel glitch-text">NEON_OS_v4.2.0</h1>
              </div>
              <div className="space-y-2">
                {bootText.map((text, i) => (
                  <motion.p 
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-2"
                  >
                    <span className="text-neon-magenta opacity-50">{">"}</span>
                    {text}
                  </motion.p>
                ))}
              </div>
              <motion.div 
                animate={{ width: ["0%", "100%"] }}
                transition={{ duration: 2.4, ease: "linear" }}
                className="h-1 bg-neon-cyan mt-8 shadow-[0_0_10px_var(--color-neon-cyan)]"
              />
            </div>
          </motion.div>
        ) : (
          <motion.main 
            key="main"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-6xl p-4 grid grid-cols-1 lg:grid-cols-12 gap-8 z-10"
          >
            {/* Left Sidebar - System Info */}
            <div className="lg:col-span-3 space-y-6 hidden lg:block">
              <div className="glitch-border p-4 bg-black/40">
                <div className="flex items-center gap-2 mb-4 text-neon-magenta">
                  <Terminal size={16} />
                  <span className="font-pixel text-[8px]">SYSTEM_LOGS</span>
                </div>
                <div className="text-[10px] font-terminal space-y-1 opacity-60">
                  <p>CPU_LOAD: 42%</p>
                  <p>MEM_USAGE: 1.2GB</p>
                  <p>NET_STATUS: ENCRYPTED</p>
                  <p>UPTIME: 00:42:13</p>
                </div>
              </div>

              <div className="glitch-border p-4 bg-black/40">
                <div className="flex items-center gap-2 mb-4 text-neon-yellow">
                  <Activity size={16} />
                  <span className="font-pixel text-[8px]">NEURAL_FEED</span>
                </div>
                <div className="h-24 flex items-end gap-1">
                  {[...Array(10)].map((_, i) => (
                    <motion.div 
                      key={i}
                      animate={{ height: [10, Math.random() * 60 + 10, 10] }}
                      transition={{ repeat: Infinity, duration: 1, delay: i * 0.1 }}
                      className="flex-1 bg-neon-yellow opacity-30"
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Center - Snake Game */}
            <div className="lg:col-span-6 flex flex-col items-center">
              <div className="mb-6 text-center">
                <h1 className="text-4xl font-pixel text-neon-cyan glitch-text mb-2 tracking-tighter">
                  SNAKE_PROTOCOL
                </h1>
                <p className="text-neon-magenta font-terminal text-sm opacity-70 tracking-widest">
                  CONSUME_DATA_BLOCKS_TO_EXPAND
                </p>
              </div>
              
              <SnakeGame />
              
              <div className="mt-8 flex gap-4">
                <div className="flex items-center gap-2 px-3 py-1 bg-neon-cyan/10 border border-neon-cyan/30 text-[10px] text-neon-cyan">
                  <Zap size={12} />
                  TURBO_MODE: OFF
                </div>
                <div className="flex items-center gap-2 px-3 py-1 bg-neon-magenta/10 border border-neon-magenta/30 text-[10px] text-neon-magenta">
                  <Cpu size={12} />
                  CORE_SYNC: ACTIVE
                </div>
              </div>
            </div>

            {/* Right Sidebar - Music Player */}
            <div className="lg:col-span-3 flex flex-col items-center lg:items-end gap-6">
              <div className="w-full">
                <div className="flex items-center gap-2 mb-4 text-neon-cyan justify-center lg:justify-end">
                  <span className="font-pixel text-[8px]">AUDIO_STREAM</span>
                </div>
                <MusicPlayer />
              </div>

              <div className="w-full glitch-border p-4 bg-black/40 hidden lg:block">
                <h4 className="font-pixel text-[8px] text-neon-magenta mb-4">PLAYLIST_QUEUE</h4>
                <div className="space-y-3">
                   {["CYBER_PULSE_01", "MAGENTA_VOID", "GLITCH_DREAM"].map((track, i) => (
                     <div key={i} className="flex items-center justify-between text-[10px] opacity-60 hover:opacity-100 cursor-pointer transition-opacity">
                       <span>{i+1}. {track}</span>
                       <span className="text-neon-cyan">03:42</span>
                     </div>
                   ))}
                </div>
              </div>
            </div>
          </motion.main>
        )}
      </AnimatePresence>

      {/* Footer Decoration */}
      <div className="fixed bottom-4 left-4 font-terminal text-[10px] opacity-30 pointer-events-none">
        LOC_ID: 0x42_SNAKE_PLAYER
      </div>
      <div className="fixed bottom-4 right-4 font-terminal text-[10px] opacity-30 pointer-events-none">
        © 2026 NEON_CORP // ALL_RIGHTS_RESERVED
      </div>
    </div>
  );
}
