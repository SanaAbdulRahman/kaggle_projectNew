/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { Snowflake, RefreshCw, BarChart3, Activity, Settings2, Trash2, Shield, Calendar, Clock } from 'lucide-react';
import ParticleCanvas from './components/ParticleCanvas';
import { Particle, SimulationType } from './types';

// Sophisticated corporate premium metallic colors suited for a formal design
const BALLOON_COLORS = [
  '#c5a059', // Champagne Gold
  '#8e6e3d', // Bronze Gold
  '#b45309', // Warm Amber
  '#475569', // Slate Gray
  '#be123c', // Deep Rose
  '#0e7490', // Ocean Cyan
  '#4338ca', // Velvet Indigo
];

type DensityLevel = 'delicate' | 'balanced' | 'dense';

export default function App() {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [totalSpawned, setTotalSpawned] = useState<number>(0);
  
  // Track active simulation progress and counts
  const [activeSimulation, setActiveSimulation] = useState<SimulationType | null>(null);
  const [simulationSecondsLeft, setSimulationSecondsLeft] = useState<number>(0);
  const [density, setDensity] = useState<DensityLevel>('balanced');
  
  // Refs for tracking simulation intervals
  const spawnIntervalRef = useRef<any>(null);
  const countdownIntervalRef = useRef<any>(null);
  
  // Clean up all timers on unmount
  useEffect(() => {
    return () => {
      if (spawnIntervalRef.current) clearInterval(spawnIntervalRef.current);
      if (countdownIntervalRef.current) clearInterval(countdownIntervalRef.current);
    };
  }, []);

  // Format helper for display
  const [currentTime, setCurrentTime] = useState<string>('');
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString('en-US', { hour12: false }));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  // Helper function to spawn a single particle
  const spawnSingleParticle = (type: SimulationType) => {
    const id = Math.random().toString(36).substring(2, 11);
    
    // Medium sizes:
    // Snowflakes range from 18px to 28px
    // Balloons range from 38px to 48px
    const size = type === 'snowflake'
      ? 18 + Math.random() * 10 
      : 38 + Math.random() * 10;

    // Speeds/durations for falling or rising
    const duration = type === 'snowflake'
      ? 4.0 + Math.random() * 2.5  // 4.0s - 6.5s travel time
      : 5.0 + Math.random() * 2.5; // 5.0s - 7.5s travel time

    const left = 3 + Math.random() * 94; // Keep inside viewport boundary

    const newParticle: Particle = {
      id,
      type,
      left,
      size,
      duration,
      color: type === 'balloon' ? BALLOON_COLORS[Math.floor(Math.random() * BALLOON_COLORS.length)] : undefined,
      wiggle: 15 + Math.random() * 25, // Side-to-side drift amplitude (px)
      rotationSpeed: 0.5 + Math.random() * 1.5,
      spinDirection: Math.random() > 0.5 ? 1 : -1,
    };

    setParticles((prev) => [...prev, newParticle]);
    setTotalSpawned((prev) => prev + 1);

    // Filter out after completed animation
    setTimeout(() => {
      setParticles((prev) => prev.filter((p) => p.id !== id));
    }, (duration + 0.5) * 1000);
  };

  // Main simulation trigger logic
  const triggerSimulation = (type: SimulationType) => {
    // Stop any currently active spawning intervals immediately 
    if (spawnIntervalRef.current) clearInterval(spawnIntervalRef.current);
    if (countdownIntervalRef.current) clearInterval(countdownIntervalRef.current);

    setActiveSimulation(type);
    setSimulationSecondsLeft(5.0);

    // Map density to ms interval rates
    const densityRates = {
      delicate: { snowflake: 250, balloon: 350 },
      balanced: { snowflake: 130, balloon: 220 },
      dense:    { snowflake: 70,  balloon: 120 }
    };

    const rate = densityRates[density][type];

    // Instantly spawn an initial batch of particles for immediate reactivity
    const initialCount = density === 'dense' ? 10 : density === 'balanced' ? 6 : 3;
    for (let i = 0; i < initialCount; i++) {
      spawnSingleParticle(type);
    }

    // Set high precision generator interval
    spawnIntervalRef.current = setInterval(() => {
      spawnSingleParticle(type);
    }, rate);

    // Standard 5 second countdown control
    const startTime = Date.now();
    countdownIntervalRef.current = setInterval(() => {
      const elapsed = (Date.now() - startTime) / 1000;
      const remaining = Math.max(5.0 - elapsed, 0);
      const roundedRemaining = Math.max(0, Math.floor(remaining * 10) / 10);
      
      setSimulationSecondsLeft(roundedRemaining);

      if (elapsed >= 5.0) {
        if (spawnIntervalRef.current) clearInterval(spawnIntervalRef.current);
        if (countdownIntervalRef.current) clearInterval(countdownIntervalRef.current);
        setActiveSimulation(null);
        setSimulationSecondsLeft(0);
      }
    }, 100);
  };

  const clearCanvas = () => {
    setParticles([]);
  };

  return (
    <div className="relative min-h-screen bg-[#0a0a0b] text-[#e0e0e0] flex flex-col font-sans antialiased overflow-hidden select-none">
      
      {/* Background elegant grid texture for a highly formal blueprint look */}
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.25] pointer-events-none" />
      
      {/* Absolute floating particle rendering canvas */}
      <ParticleCanvas particles={particles} />

      {/* Top Formal Corporate Header Bar from Lumina Systems Design HTML */}
      <header className="w-full h-20 border-b border-[#1f1f23] bg-[#0f0f12] flex items-center justify-between px-6 sm:px-10 shrink-0 z-30 relative shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-sm bg-gradient-to-br from-[#c5a059] to-[#8e6e3d] flex items-center justify-center">
            <div className="w-4 h-4 border border-black/20"></div>
          </div>
          <div>
            <span className="text-xs tracking-[0.4em] uppercase font-semibold text-[#c5a059] block sm:inline">Lumina Systems</span>
            <span className="text-[9px] text-white/35 tracking-wider uppercase font-mono block sm:inline sm:ml-3">Environment Suite</span>
          </div>
        </div>
        
        <nav className="hidden md:flex gap-8 text-[11px] uppercase tracking-widest text-white/40">
          <span className="text-[#c5a059] border-b border-[#c5a059]/30 pb-1 font-medium">Atmospherics</span>
          <span className="hover:text-[#c5a059] cursor-help transition-colors">Simulation</span>
          <span className="hover:text-[#c5a059] cursor-help transition-colors">Diagnostics</span>
        </nav>

        {/* Status system metadata */}
        <div className="flex items-center space-x-4 font-mono text-[10px] text-white/20 uppercase tracking-tighter">
          <div className="hidden sm:flex items-center space-x-1 border border-[#1f1f23] px-2 py-0.5 rounded bg-black/20">
            <Clock className="w-3 h-3 text-[#c5a059]" />
            <span className="text-white/40">{currentTime || '08:45:00'} UTC</span>
          </div>
          <span className="text-white/40">v4.0.2 // SECURE</span>
        </div>
      </header>

      {/* Main Content Area containing the centered console deck */}
      <main className="flex-grow flex-1 max-w-4xl w-full mx-auto p-4 sm:p-6 flex flex-col justify-center items-center z-20 relative">
        
        {/* Intro explanatory message styled like the Georgia serif from design */}
        <div className="text-center max-w-xl mb-8">
          <span className="px-3 py-1 rounded text-[10px] font-semibold font-mono tracking-widest text-[#c5a059] bg-[#c5a059]/10 border border-[#c5a059]/20 uppercase">
            Trajectorial Simulator
          </span>
          <h1 style={{ fontFamily: 'Georgia, serif' }} className="text-4xl italic text-[#c5a059] mt-3.5 mb-3 leading-tight">
            Visual Environment Suite
          </h1>
          <p className="text-sm text-white/50 leading-relaxed font-light px-8">
            Select a particle simulation to initialize the atmospheric layer. Each environment is rendered in real-time for exactly five seconds.
          </p>
        </div>

        {/* Central Console Card Deck with High-End Dark Glass Style */}
        <div className="w-full bg-[#0f0f12]/80 backdrop-blur-md border border-[#1f1f23] rounded shadow-2xl overflow-hidden max-w-2xl">
          
          {/* Card upper visual rail */}
          <div className="bg-[#0f0f12] border-b border-[#1f1f23] p-4 flex justify-between items-center px-6">
            <div className="flex items-center space-x-2">
              <Settings2 className="w-3.5 h-3.5 text-[#c5a059]" />
              <span className="text-[11px] font-medium text-white/60 tracking-[0.2em] uppercase font-mono">
                Control Console
              </span>
            </div>
            <div className="flex items-center space-x-1.5 text-[10px] font-mono text-white/30">
              <span className="w-2 h-2 rounded-full bg-emerald-500/80 animate-pulse" />
              <span>STABLE FEED</span>
            </div>
          </div>

          <div className="p-6 sm:p-10">
            
            {/* The primary button pairs styled beautifully in outline gold */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              
              {/* Button A: Snowflakes trigger */}
              <button
                id="btn-snowflakes"
                onClick={() => triggerSimulation('snowflake')}
                className={`group relative overflow-hidden flex flex-col items-center justify-center py-6 px-4 border text-center transition-all duration-300 ${
                  activeSimulation === 'snowflake'
                    ? 'border-[#c5a059] bg-[#c5a059]/15 text-[#c5a059]'
                    : 'border-[#1f1f23] bg-[#0c0c0e] text-[#e0e0e0] hover:border-[#c5a059]/60 hover:bg-[#c5a059]/5'
                }`}
              >
                <div className={`p-3 rounded-full mb-3 transition-colors duration-300 ${
                  activeSimulation === 'snowflake' ? 'bg-[#c5a059]/20 text-[#c5a059] animate-spin-slow' : 'bg-white/5 text-[#c5a059]/80 group-hover:bg-white/10'
                }`}>
                  <Snowflake className="w-6 h-6" />
                </div>
                <span className="text-xs uppercase tracking-[0.3em] font-medium">Snowflakes</span>
                <span className="text-[10px] text-white/30 font-mono mt-1 uppercase tracking-wider">
                  Top-to-Bottom Fall
                </span>
                
                {/* Visual live timer overlay for Snowflake Button */}
                {activeSimulation === 'snowflake' && (
                  <div className="absolute top-2 right-2 bg-[#c5a059] text-black text-[9px] font-bold font-mono px-2 py-0.5 rounded shadow-sm animate-pulse">
                    RUNNING {simulationSecondsLeft}s
                  </div>
                )}
                <div className="absolute inset-0 bg-white/5 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              </button>

              {/* Button B: Balloons trigger */}
              <button
                id="btn-balloons"
                onClick={() => triggerSimulation('balloon')}
                className={`group relative overflow-hidden flex flex-col items-center justify-center py-6 px-4 border text-center transition-all duration-300 ${
                  activeSimulation === 'balloon'
                    ? 'border-[#c5a059] bg-[#c5a059]/15 text-[#c5a059]'
                    : 'border-[#1f1f23] bg-[#0c0c0e] text-[#e0e0e0] hover:border-[#c5a059]/60 hover:bg-[#c5a059]/5'
                }`}
              >
                <div className={`p-3 rounded-full mb-3 transition-colors duration-300 ${
                  activeSimulation === 'balloon' ? 'bg-[#c5a059]/20 text-[#c5a059] animate-bounce' : 'bg-white/5 text-[#c5a059]/80 group-hover:bg-white/10'
                }`}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 21a2 2 0 0 0 2-2H10a2 2 0 0 0 2 2z" />
                    <path d="M12 19V11" />
                    <ellipse cx="12" cy="7" rx="5" ry="6" />
                  </svg>
                </div>
                <span className="text-xs uppercase tracking-[0.3em] font-medium">Balloons</span>
                <span className="text-[10px] text-white/30 font-mono mt-1 uppercase tracking-wider">
                  Bottom-to-Top Float
                </span>

                {/* Visual live timer overlay for Balloon Button */}
                {activeSimulation === 'balloon' && (
                  <div className="absolute top-2 right-2 bg-[#c5a059] text-black text-[9px] font-bold font-mono px-2 py-0.5 rounded shadow-sm animate-pulse">
                    RUNNING {simulationSecondsLeft}s
                  </div>
                )}
                <div className="absolute inset-0 bg-white/5 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              </button>

            </div>

            {/* Dynamic Interactive Progress Bar Block (Visible when any spawn is actively running) */}
            {activeSimulation && (
              <div className="mt-6 p-4 bg-[#0a0a0b] border border-[#1f1f23] animate-fade-in rounded">
                <div className="flex justify-between items-center mb-2.5 text-[10px] font-mono">
                  <span className="text-white/60 font-medium flex items-center">
                    <Activity className="w-3 h-3 text-[#c5a059] animate-pulse mr-1.5" />
                    <span>COORDINATE GENERATION</span>
                    <strong className="capitalize text-[#c5a059] ml-1.5 font-bold">({activeSimulation})</strong>
                  </span>
                  <span className="text-[#c5a059] font-bold">{((simulationSecondsLeft / 5) * 100).toFixed(0)}% REMAINING</span>
                </div>
                <div className="w-full bg-[#1f1f23] h-1.5 rounded overflow-hidden">
                  <div 
                    className="h-full transition-all duration-100 bg-[#c5a059]"
                    style={{ width: `${(simulationSecondsLeft / 5) * 100}%` }}
                  />
                </div>
                <p className="text-[11px] text-white/40 mt-2 font-mono uppercase tracking-tight">
                  Status: Executing high precision dynamic drift parameters.
                </p>
              </div>
            )}

            {/* Control Config & Options Subsections */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8 pt-6 border-t border-[#1f1f23]">
              
              {/* Parameter Settings */}
              <div>
                <label className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#c5a059] font-mono block mb-2">
                  Simulation Parameters
                </label>
                <div className="space-y-2">
                  <div className="text-[11px] text-white/45 leading-relaxed font-light">
                    Adjust flow volume & coordinate spawning density. Realtime rendering adjustments:
                  </div>
                  <div className="flex rounded bg-[#0a0a0b] p-0.5 border border-[#1f1f23]">
                    {(['delicate', 'balanced', 'dense'] as DensityLevel[]).map((level) => (
                      <button
                        key={level}
                        onClick={() => setDensity(level)}
                        className={`flex-1 text-center capitalize text-[10px] py-1.5 rounded font-mono transition-all duration-200 ${
                          density === level 
                            ? 'bg-[#1f1f23] text-[#c5a059] font-bold' 
                            : 'text-white/45 hover:text-white'
                        }`}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Analytics Feedback Panel */}
              <div>
                <label className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#c5a059] font-mono block mb-2">
                  Real-Time Analytics
                </label>
                <div className="bg-[#0a0a0b] p-3 border border-[#1f1f23] text-[10px] font-mono space-y-1.5 text-white/50 rounded">
                  <div className="flex justify-between">
                    <span>Active Vectors:</span>
                    <span className="font-bold text-white">{particles.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Cumulative Spawns:</span>
                    <span className="font-bold text-white">{totalSpawned}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Fluid Mechanics:</span>
                    <span className="font-semibold text-[#c5a059]">Active Float</span>
                  </div>
                  
                  {particles.length > 0 && (
                    <button
                      onClick={clearCanvas}
                      className="mt-2.5 w-full flex items-center justify-center space-x-1.5 px-3 py-1 bg-red-950/40 hover:bg-red-950/60 text-red-400 border border-red-900/50 rounded font-bold uppercase tracking-widest text-[9px] transition-colors duration-200"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>Purge Active Vectors</span>
                    </button>
                  )}
                </div>
              </div>

            </div>

          </div>

          {/* Institutional Quality Assurance Panel */}
          <div className="bg-[#0a0a0b] px-6 py-3 border-t border-[#1f1f23] flex flex-col sm:flex-row justify-between items-center text-[10px] text-white/20 uppercase tracking-[0.2em] font-mono">
            <span>Precision Control Status: Ready</span>
            <span className="mt-1 sm:mt-0">Formal protocol // secured</span>
          </div>

        </div>

        {/* Feature validation notices - No tech larping, clean utility overview */}
        <div className="mt-6 flex items-center space-x-2 text-white/30 text-[10px] font-mono bg-black/30 px-4 py-1.5 rounded-full border border-[#1f1f23]/60 shadow-sm">
          <Shield className="w-3.5 h-3.5 text-[#c5a059]" />
          <span>Vector atmosphere runs server-side compiled & client accelerated.</span>
        </div>

      </main>

      {/* Footer copyright */}
      <footer className="w-full text-center py-4 text-[10px] text-white/20 uppercase tracking-[0.2em] mt-auto border-t border-[#1f1f23] bg-[#0a0a0b]">
        &copy; {new Date().getFullYear()} Lumina Systems Atmospheric Division. All Rights Reserved.
      </footer>
      
    </div>
  );
}
