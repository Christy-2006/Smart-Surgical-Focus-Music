/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  Pause, 
  Volume2, 
  Activity, 
  Brain, 
  Heart, 
  Bone, 
  Stethoscope, 
  AlertCircle,
  ChevronDown,
  Music,
  Clock,
  Zap
} from 'lucide-react';

// --- Types ---

type SurgeryType = 'Neurosurgery' | 'Cardiac Surgery' | 'Orthopedic Surgery' | 'General Surgery' | 'Emergency Trauma';

interface SurgeryData {
  genre: string;
  bpm: string;
  mood: string;
  reason: string;
  icon: React.ReactNode;
  color: string;
}

interface Track {
  id: number;
  name: string;
  description: string;
  url: string;
}

// --- Constants ---

const SURGERY_OPTIONS: Record<SurgeryType, SurgeryData> = {
  'Neurosurgery': {
    genre: 'Ambient / Minimalist Classical',
    bpm: '60 - 80 BPM',
    mood: 'Deep Focus & Calm',
    reason: 'Low-tempo, non-lyrical music minimizes cognitive load during high-precision micro-movements.',
    icon: <Brain className="w-6 h-6" />,
    color: 'from-teal-500 to-emerald-600'
  },
  'Cardiac Surgery': {
    genre: 'Baroque / Steady Rhythms',
    bpm: '70 - 90 BPM',
    mood: 'Rhythmic Precision',
    reason: 'Steady, predictable rhythms synchronize with the team\'s pace during complex valve or bypass procedures.',
    icon: <Heart className="w-6 h-6" />,
    color: 'from-blue-500 to-indigo-600'
  },
  'Orthopedic Surgery': {
    genre: 'Classic Rock / Upbeat Instrumental',
    bpm: '110 - 130 BPM',
    mood: 'High Energy & Stamina',
    reason: 'Higher energy levels support the physical demands of bone work and prosthetic fitting.',
    icon: <Bone className="w-6 h-6" />,
    color: 'from-slate-400 to-slate-600'
  },
  'General Surgery': {
    genre: 'Modern Lo-Fi / Chillhop',
    bpm: '80 - 100 BPM',
    mood: 'Steady Flow',
    reason: 'Provides a consistent background "hum" that masks operating room noise without being distracting.',
    icon: <Stethoscope className="w-6 h-6" />,
    color: 'from-cyan-500 to-blue-600'
  },
  'Emergency Trauma': {
    genre: 'Fast-paced Electronic / Synthwave',
    bpm: '120 - 140 BPM',
    mood: 'Urgency & Alertness',
    reason: 'Drives rapid decision-making and maintains high adrenaline levels during critical interventions.',
    icon: <AlertCircle className="w-6 h-6" />,
    color: 'from-red-500 to-orange-600'
  }
};

const TRACKS: Track[] = [
  {
    id: 1,
    name: "Surgical Precision Alpha",
    description: "Deep atmospheric textures designed for long-duration concentration.",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
  },
  {
    id: 2,
    name: "Cardiac Rhythm Beta",
    description: "Steady percussive elements to maintain a consistent operating pace.",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
  },
  {
    id: 3,
    name: "Neural Flow Gamma",
    description: "Minimalist harmonic shifts to enhance spatial awareness and focus.",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
  }
];

// --- Components ---

interface MusicCardProps {
  track: Track;
  key?: React.Key;
}

const MusicCard = ({ track }: MusicCardProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        // Pause all other audios if we had a global state, but for this demo 
        // we'll just handle this one.
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  };

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel p-6 flex flex-col gap-4 hover:border-teal-500/50 transition-colors group"
    >
      <div className="flex justify-between items-start">
        <div className="bg-teal-500/10 p-3 rounded-xl group-hover:bg-teal-500/20 transition-colors">
          <Music className="w-6 h-6 text-teal-400" />
        </div>
        <div className="text-[10px] font-mono uppercase tracking-widest text-slate-500 bg-slate-800/50 px-2 py-1 rounded">
          HQ Audio
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-white mb-1">{track.name}</h3>
        <p className="text-sm text-slate-400 leading-relaxed">{track.description}</p>
      </div>

      <div className="mt-auto pt-4 flex flex-col gap-4">
        <div className="flex items-center gap-4">
          <button 
            onClick={togglePlay}
            className="w-12 h-12 rounded-full bg-teal-500 hover:bg-teal-400 flex items-center justify-center text-white shadow-lg shadow-teal-500/20 transition-all active:scale-95"
          >
            {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-1" />}
          </button>
          
          <div className="flex-1 flex items-center gap-3 bg-slate-800/50 p-2 rounded-lg">
            <Volume2 className="w-4 h-4 text-slate-400" />
            <input 
              type="range" 
              min="0" 
              max="1" 
              step="0.01" 
              value={volume}
              onChange={handleVolumeChange}
              className="flex-1 h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-teal-500"
            />
          </div>
        </div>
        
        <audio 
          ref={audioRef} 
          src={track.url} 
          onEnded={() => setIsPlaying(false)}
        />
      </div>
    </motion.div>
  );
};

export default function App() {
  const [selectedSurgery, setSelectedSurgery] = useState<SurgeryType | null>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const surgeryData = selectedSurgery ? SURGERY_OPTIONS[selectedSurgery] : null;

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 selection:bg-teal-500/30">
      {/* Background Decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-teal-900/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/20 blur-[120px] rounded-full" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 py-12">
        {/* Header */}
        <header className="mb-16 text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-xs font-bold uppercase tracking-widest mb-6"
          >
            <Activity className="w-4 h-4" />
            Medical Grade Audio System
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-4">
            Smart Surgical <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-500">Focus</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Optimizing cognitive performance and surgical outcomes through 
            psychoacoustic-engineered soundscapes.
          </p>
        </header>

        {/* Surgery Selection */}
        <section className="mb-12 relative z-50">
          <div className="max-w-md mx-auto">
            <label className="block text-xs font-mono uppercase tracking-widest text-slate-500 mb-3 ml-1">
              Select Procedure Type
            </label>
            <div className="relative">
              <button 
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="w-full glass-panel px-6 py-4 flex items-center justify-between hover:border-teal-500/40 transition-all text-left"
              >
                <div className="flex items-center gap-3">
                  {selectedSurgery ? (
                    <>
                      <div className={`p-2 rounded-lg bg-gradient-to-br ${SURGERY_OPTIONS[selectedSurgery].color}`}>
                        {React.cloneElement(SURGERY_OPTIONS[selectedSurgery].icon as React.ReactElement, { className: 'w-4 h-4 text-white' })}
                      </div>
                      <span className="font-medium text-white">{selectedSurgery}</span>
                    </>
                  ) : (
                    <span className="text-slate-500">Choose a surgery type...</span>
                  )}
                </div>
                <ChevronDown className={`w-5 h-5 text-slate-500 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {isDropdownOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-0 right-0 mt-2 glass-panel overflow-hidden z-50 shadow-2xl"
                  >
                    {(Object.keys(SURGERY_OPTIONS) as SurgeryType[]).map((type) => (
                      <button
                        key={type}
                        onClick={() => {
                          setSelectedSurgery(type);
                          setIsDropdownOpen(false);
                        }}
                        className="w-full px-6 py-4 text-left hover:bg-white/5 flex items-center gap-4 transition-colors group border-b border-white/5 last:border-0"
                      >
                        <div className={`p-2 rounded-lg bg-slate-800 group-hover:bg-gradient-to-br ${SURGERY_OPTIONS[type].color} transition-all`}>
                          {React.cloneElement(SURGERY_OPTIONS[type].icon as React.ReactElement, { className: 'w-4 h-4 text-slate-400 group-hover:text-white' })}
                        </div>
                        <span className="text-slate-300 group-hover:text-white font-medium">{type}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* Recommendation Display */}
        <AnimatePresence mode="wait">
          {surgeryData && (
            <motion.section 
              key={selectedSurgery}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16"
            >
              {/* Main Recommendation */}
              <div className="lg:col-span-2 glass-panel p-8 relative overflow-hidden">
                <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${surgeryData.color} opacity-10 blur-[80px] -mr-32 -mt-32`} />
                
                <div className="relative z-10">
                  <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                    <Zap className="w-6 h-6 text-teal-400" />
                    Focus Recommendation
                  </h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-6">
                      <div>
                        <h4 className="text-[10px] font-mono uppercase tracking-[0.2em] text-slate-500 mb-2">Recommended Genre</h4>
                        <p className="text-xl font-semibold text-teal-400">{surgeryData.genre}</p>
                      </div>
                      <div>
                        <h4 className="text-[10px] font-mono uppercase tracking-[0.2em] text-slate-500 mb-2">Ideal Tempo</h4>
                        <p className="text-xl font-semibold text-blue-400">{surgeryData.bpm}</p>
                      </div>
                    </div>
                    <div className="space-y-6">
                      <div>
                        <h4 className="text-[10px] font-mono uppercase tracking-[0.2em] text-slate-500 mb-2">Mood Profile</h4>
                        <p className="text-xl font-semibold text-emerald-400">{surgeryData.mood}</p>
                      </div>
                      <div>
                        <h4 className="text-[10px] font-mono uppercase tracking-[0.2em] text-slate-500 mb-2">Clinical Rationale</h4>
                        <p className="text-sm text-slate-400 leading-relaxed italic">
                          "{surgeryData.reason}"
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stats/Metrics Sidebar */}
              <div className="glass-panel p-8 flex flex-col justify-center gap-8">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-teal-500/10 flex items-center justify-center">
                    <Clock className="w-6 h-6 text-teal-400" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-widest text-slate-500">Fatigue Reduction</div>
                    <div className="text-2xl font-bold text-white">24% <span className="text-xs font-normal text-slate-500">Est.</span></div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center">
                    <Activity className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-widest text-slate-500">Focus Score</div>
                    <div className="text-2xl font-bold text-white">98/100</div>
                  </div>
                </div>
                <div className="pt-4 border-t border-white/5">
                  <p className="text-[10px] text-slate-500 leading-tight">
                    * Metrics based on standardized surgical performance studies (2024).
                  </p>
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* Music Section */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-white">Audio Library</h2>
            <div className="h-px flex-1 mx-8 bg-gradient-to-r from-white/10 to-transparent" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TRACKS.map((track) => (
              <MusicCard key={track.id} track={track} />
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-24 pt-8 border-t border-white/5 text-center">
          <p className="text-slate-600 text-xs font-mono uppercase tracking-[0.3em]">
            &copy; 2026 Smart Surgical Systems • Advanced Bio-Acoustic Division
          </p>
        </footer>
      </div>
    </div>
  );
}
