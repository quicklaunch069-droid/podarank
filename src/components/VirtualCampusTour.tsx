import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Compass, 
  Eye, 
  Volume2, 
  VolumeX, 
  RotateCw, 
  Sparkles, 
  CheckCircle2, 
  Maximize2, 
  X, 
  Info,
  Building2,
  Microscope,
  BookOpen,
  Trophy,
  Theater,
  Cpu,
  Baby,
  Bus,
  HeartPulse,
  Layers
} from 'lucide-react';
import { CAMPUS_FACILITIES } from '../data/schoolData';
import { CampusFacility } from '../types';

export const VirtualCampusTour: React.FC = () => {
  const [selectedFacility, setSelectedFacility] = useState<CampusFacility>(CAMPUS_FACILITIES[0]);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [panAngle, setPanAngle] = useState<number>(0);
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  const [isFullScreen, setIsFullScreen] = useState<boolean>(false);
  const [selectedHotspot, setSelectedHotspot] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: 'All Zones' },
    { id: 'tech', label: 'STEM & Robotics' },
    { id: 'academic', label: 'Academics & Library' },
    { id: 'sports', label: 'Sports Complex' },
    { id: 'early-years', label: 'Jumbo Kids (Pre-K)' },
    { id: 'safety', label: 'Safety & Transit' },
  ];

  const filteredFacilities = activeCategory === 'all'
    ? CAMPUS_FACILITIES
    : CAMPUS_FACILITIES.filter(f => f.category === activeCategory);

  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case 'Building2': return <Building2 className="w-5 h-5" />;
      case 'Microscope': return <Microscope className="w-5 h-5" />;
      case 'BookOpen': return <BookOpen className="w-5 h-5" />;
      case 'Trophy': return <Trophy className="w-5 h-5" />;
      case 'Theater': return <Theater className="w-5 h-5" />;
      case 'Cpu': return <Cpu className="w-5 h-5" />;
      case 'Baby': return <Baby className="w-5 h-5" />;
      case 'Bus': return <Bus className="w-5 h-5" />;
      case 'HeartPulse': return <HeartPulse className="w-5 h-5" />;
      default: return <Compass className="w-5 h-5" />;
    }
  };

  const handleRotate = () => {
    setPanAngle((prev) => (prev + 45) % 360);
  };

  return (
    <section id="tour" className="py-20 bg-gradient-to-b from-blue-950 via-slate-900 to-blue-950 text-white relative overflow-hidden">
      {/* Golden Accents */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
            <Compass className="w-4 h-4 text-amber-400" />
            <span>Interactive Virtual Experience</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white tracking-tight">
            360° Virtual Campus <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-200">Walkthrough</span>
          </h2>
          <p className="mt-4 text-base text-blue-100/80 leading-relaxed">
            Step inside Podar World School Ankleshwar from the comfort of your home. Explore our advanced 3D STEM labs, Olympic-grade sports arena, central digital library, and sensory kindergarten suites.
          </p>
        </div>

        {/* Category Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                activeCategory === cat.id
                  ? 'bg-amber-400 text-blue-950 font-bold border-amber-300 shadow-md shadow-amber-500/20 scale-105'
                  : 'bg-blue-900/40 text-blue-200 hover:text-white hover:bg-blue-900/80 border-blue-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Interactive 360° Stage & Hotspot Viewer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          
          {/* Main Panoramic View Area */}
          <div className="lg:col-span-8 space-y-4">
            <div className="relative rounded-3xl overflow-hidden border-2 border-amber-400/60 shadow-2xl bg-slate-950 h-[380px] sm:h-[480px] group">
              
              {/* Simulated 360° Pan Image Layer */}
              <div 
                className="w-full h-full transition-transform duration-700 ease-out"
                style={{
                  transform: `scale(1.12) rotate(${panAngle * 0.05}deg) translateX(${Math.sin(panAngle * (Math.PI / 180)) * 20}px)`
                }}
              >
                <img
                  src={selectedFacility.image}
                  alt={selectedFacility.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Gradient Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950 via-transparent to-black/40 pointer-events-none" />

              {/* Floating Pan & Audio Controls */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-auto">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-950/80 backdrop-blur-md border border-amber-400/40 text-amber-300 text-xs font-bold shadow-lg">
                  <RotateCw className="w-3.5 h-3.5 text-amber-400 animate-spin" style={{ animationDuration: '8s' }} />
                  <span>360° Panoramic Mode • Angle {panAngle}°</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsPlayingAudio(!isPlayingAudio)}
                    className={`p-2.5 rounded-full backdrop-blur-md border transition-all cursor-pointer ${
                      isPlayingAudio
                        ? 'bg-amber-400 text-blue-950 border-amber-300 shadow-md'
                        : 'bg-blue-950/80 text-blue-200 border-blue-700 hover:text-white'
                    }`}
                    title={isPlayingAudio ? 'Mute Audio Guide' : 'Play Virtual Audio Guide'}
                  >
                    {isPlayingAudio ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={handleRotate}
                    className="p-2.5 rounded-full bg-blue-950/80 hover:bg-amber-400 hover:text-blue-950 text-amber-300 border border-amber-400/40 backdrop-blur-md transition-all cursor-pointer"
                    title="Rotate Camera 45°"
                  >
                    <RotateCw className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Interactive Virtual Hotspots */}
              <div className="absolute inset-0 pointer-events-auto flex items-center justify-around px-8">
                {selectedFacility.highlights.slice(0, 3).map((highlight, idx) => (
                  <motion.button
                    key={idx}
                    onClick={() => setSelectedHotspot(highlight)}
                    whileHover={{ scale: 1.15 }}
                    className="relative group/spot"
                  >
                    <div className="w-8 h-8 rounded-full bg-amber-400 text-blue-950 flex items-center justify-center font-bold text-xs shadow-xl animate-pulse">
                      +
                    </div>
                    <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-blue-950/95 text-amber-300 text-[11px] font-bold px-2.5 py-1 rounded-md border border-amber-400/40 shadow-lg whitespace-nowrap opacity-0 group-hover/spot:opacity-100 transition-opacity">
                      {highlight}
                    </div>
                  </motion.button>
                ))}
              </div>

              {/* Bottom Facility Card Bar */}
              <div className="absolute bottom-4 left-4 right-4 bg-blue-950/90 backdrop-blur-md border border-amber-400/40 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-2xl">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-amber-400">{getIconComponent(selectedFacility.iconName)}</span>
                    <h3 className="font-serif font-bold text-base sm:text-lg text-white">
                      {selectedFacility.name}
                    </h3>
                  </div>
                  <p className="text-xs text-blue-200 line-clamp-1 mt-0.5">
                    {selectedFacility.shortDesc}
                  </p>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-auto">
                  <button
                    onClick={() => setSelectedHotspot(selectedFacility.fullDesc)}
                    className="px-3.5 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-blue-950 font-bold text-xs transition-colors flex items-center gap-1.5"
                  >
                    <Info className="w-3.5 h-3.5" />
                    <span>View Specifications</span>
                  </button>
                </div>
              </div>

            </div>

            {/* Audio Guide Narration Script Banner */}
            {isPlayingAudio && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-blue-900/60 border border-amber-400/40 rounded-2xl p-4 text-xs text-blue-100 flex items-start gap-3 shadow-md"
              >
                <Volume2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5 animate-pulse" />
                <div>
                  <span className="font-bold text-amber-300">Audio Guide Narrator: </span>
                  <span>"{selectedFacility.fullDesc}"</span>
                </div>
              </motion.div>
            )}
          </div>

          {/* Right Column: Interactive Zone Selector Grid */}
          <div className="lg:col-span-4 space-y-3">
            <div className="text-xs font-bold text-amber-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-amber-400" />
              <span>Campus Zones & Facilities ({filteredFacilities.length})</span>
            </div>

            <div className="space-y-2.5 max-h-[520px] overflow-y-auto pr-1">
              {filteredFacilities.map((facility) => {
                const isSelected = selectedFacility.id === facility.id;
                return (
                  <button
                    key={facility.id}
                    onClick={() => {
                      setSelectedFacility(facility);
                      setPanAngle(0);
                    }}
                    className={`w-full text-left p-3.5 rounded-2xl border transition-all duration-300 flex items-center gap-3 cursor-pointer ${
                      isSelected
                        ? 'bg-gradient-to-r from-blue-900 to-blue-950 border-amber-400 shadow-lg shadow-amber-500/10 scale-[1.02]'
                        : 'bg-blue-950/60 hover:bg-blue-900/60 border-blue-800/80 text-blue-200'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold shrink-0 ${
                      isSelected
                        ? 'bg-amber-400 text-blue-950 shadow-md'
                        : 'bg-blue-900 text-amber-400 border border-blue-700'
                    }`}>
                      {getIconComponent(facility.iconName)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className={`text-xs sm:text-sm font-bold truncate ${isSelected ? 'text-amber-300' : 'text-white'}`}>
                        {facility.name}
                      </h4>
                      <p className="text-[11px] text-blue-300/80 truncate mt-0.5">
                        {facility.shortDesc}
                      </p>
                    </div>
                    {isSelected && (
                      <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

        </div>

        {/* Selected Facility Detailed Tech & Equipment Specs */}
        <div className="bg-gradient-to-r from-blue-900/80 via-blue-950/90 to-blue-900/80 border-2 border-amber-400/40 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl backdrop-blur-md">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-6 border-b border-blue-800">
            <div>
              <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                Zone Deep-Dive & Equipment Specifications
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white mt-1">
                {selectedFacility.name}
              </h3>
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300 bg-emerald-950/60 border border-emerald-500/40 px-3 py-1.5 rounded-full">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>NBC & CBSE Safety Certified</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-sm text-blue-100/90 leading-relaxed">
                {selectedFacility.fullDesc}
              </p>

              <div className="space-y-2 pt-2">
                <div className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                  Key Pedagogical Features:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedFacility.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-blue-200">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {selectedFacility.equipment && (
              <div className="lg:col-span-5 bg-blue-950/80 border border-amber-400/30 rounded-2xl p-5 shadow-inner">
                <div className="text-xs font-bold text-amber-300 uppercase tracking-wider mb-3">
                  Installed Apparatus & Technology:
                </div>
                <div className="space-y-2">
                  {selectedFacility.equipment.map((eq, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 text-xs text-blue-100 bg-blue-900/40 p-2 rounded-lg border border-blue-800/60">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                      <span>{eq}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Hotspot Specification Modal */}
      <AnimatePresence>
        {selectedHotspot && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-gradient-to-b from-blue-900 to-blue-950 border-2 border-amber-400 rounded-3xl max-w-lg w-full p-6 text-white shadow-2xl relative"
            >
              <button
                onClick={() => setSelectedHotspot(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-blue-950 text-blue-200 hover:text-white hover:bg-rose-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 rounded-xl bg-amber-400 text-blue-950 font-bold">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                    Facility Highlight
                  </span>
                  <h4 className="text-lg font-serif font-bold text-white">
                    {selectedFacility.name}
                  </h4>
                </div>
              </div>

              <div className="bg-blue-950/80 border border-amber-400/30 rounded-xl p-4 text-xs sm:text-sm text-blue-100/90 leading-relaxed mb-6">
                {selectedHotspot}
              </div>

              <button
                onClick={() => setSelectedHotspot(null)}
                className="w-full py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-blue-950 font-bold text-xs transition-colors shadow-md"
              >
                Continue Virtual Tour
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
