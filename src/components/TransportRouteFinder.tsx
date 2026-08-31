import React, { useState } from 'react';
import { 
  Bus, 
  Search, 
  MapPin, 
  ShieldCheck, 
  Clock, 
  Phone, 
  Navigation, 
  Camera, 
  Gauge, 
  HeartHandshake
} from 'lucide-react';
import { BUS_ROUTES } from '../data/schoolData';
import { BusRoute } from '../types';

export const TransportRouteFinder: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedArea, setSelectedArea] = useState<string>('All');
  const [selectedRoute, setSelectedRoute] = useState<BusRoute>(BUS_ROUTES[0]);

  const areas = ['All', 'Ankleshwar', 'Bharuch', 'Suburban & Industrial'];

  const filteredRoutes = BUS_ROUTES.filter((r) => {
    const matchesArea = selectedArea === 'All' || r.area === selectedArea;
    const matchesSearch = 
      r.routeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.routeNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.keyStops.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesArea && matchesSearch;
  });

  const safetyFeatures = [
    {
      title: "Real-Time GPS Telematics",
      desc: "Live route tracking and parent notifications for arrival at designated stops.",
      icon: Navigation,
    },
    {
      title: "Dual CCTV Surveillance",
      desc: "High-definition cameras monitoring passenger cabin and entry doors throughout transit.",
      icon: Camera,
    },
    {
      title: "Electronic Speed Governors",
      desc: "Hard-capped safe speed limiters adhering strictly to Gujarat RTO safety guidelines.",
      icon: Gauge,
    },
    {
      title: "Trained Female Attendants",
      desc: "Dedicated female attendant on every bus to supervise boarding, seating, and safety.",
      icon: HeartHandshake,
    },
  ];

  return (
    <section id="transport" className="py-16 lg:py-20 bg-gradient-to-b from-blue-950 via-slate-900 to-blue-950 text-white border-b border-amber-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
            <Bus className="w-4 h-4 text-amber-400" />
            <span>Smart Transport & Fleet Telematics</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight">
            Safe, GPS-Monitored Bus Network <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-200">
              Covering Ankleshwar, Bharuch & Suburbs
            </span>
          </h2>
          <p className="text-blue-100/80 text-sm sm:text-base mt-4 leading-relaxed">
            Ensuring safe, comfortable, and timely transit for every student with dedicated female attendants, speed regulators, and GPS tracking.
          </p>
        </div>

        {/* 4 Safety Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {safetyFeatures.map((f, idx) => {
            const Icon = f.icon;
            return (
              <div key={idx} className="p-5 rounded-2xl bg-blue-950/80 border border-amber-400/30 flex items-start gap-3 shadow-lg">
                <div className="p-2.5 rounded-xl bg-amber-400 text-blue-950 shrink-0 font-bold shadow-sm">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">{f.title}</h4>
                  <p className="text-[11px] text-blue-200 mt-1 leading-relaxed">{f.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Search & Area Filter Bar */}
        <div className="bg-gradient-to-b from-blue-900/90 to-blue-950/90 border-2 border-amber-400/40 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-md">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-6">
            
            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-amber-300 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search stop, e.g. GIDC, Zadeshwar, Bholav..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-amber-400/40 text-xs bg-blue-950 text-white placeholder-blue-300/60 focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
            </div>

            {/* Area Filter */}
            <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
              {areas.map((area) => (
                <button
                  key={area}
                  onClick={() => setSelectedArea(area)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                    selectedArea === area
                      ? 'bg-amber-400 text-blue-950 border-amber-300 font-extrabold shadow-md'
                      : 'bg-blue-950/80 text-blue-200 border-blue-800 hover:text-white hover:bg-blue-900'
                  }`}
                >
                  {area}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Bus Routes Grid & Detail */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Route List (Left) */}
            <div className="lg:col-span-5 space-y-2.5 max-h-[460px] overflow-y-auto pr-1">
              {filteredRoutes.length > 0 ? (
                filteredRoutes.map((route) => {
                  const isSelected = selectedRoute.routeNumber === route.routeNumber;
                  return (
                    <div
                      key={route.routeNumber}
                      onClick={() => setSelectedRoute(route)}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-blue-900 border-amber-400 shadow-lg ring-1 ring-amber-400/50'
                          : 'bg-blue-950/70 border-blue-800 hover:border-amber-400/50 hover:bg-blue-900/50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-black uppercase text-blue-950 bg-amber-400 px-2 py-0.5 rounded font-mono">
                          {route.routeNumber}
                        </span>
                        <span className="text-[11px] font-semibold text-blue-300">
                          {route.area}
                        </span>
                      </div>
                      <h4 className="text-xs font-bold text-white mt-1.5">{route.routeName}</h4>
                      <div className="flex items-center gap-3 text-[11px] text-blue-200 mt-1">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3 text-amber-400" />
                          Pickup: {route.morningPickupTime.split('–')[0]}
                        </span>
                        <span>•</span>
                        <span>{route.keyStops.length} Major Stops</span>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="p-6 text-center text-xs text-blue-200 bg-blue-950/80 rounded-2xl border border-blue-800">
                  No routes found matching "{searchTerm}". Please contact the transport desk directly.
                </div>
              )}
            </div>

            {/* Active Route Detailed Visual Map & Stops (Right) */}
            <div className="lg:col-span-7 bg-blue-950 rounded-2xl border border-amber-400/40 p-5 sm:p-6 shadow-xl space-y-4">
              <div className="flex items-start justify-between border-b border-blue-800 pb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-lg text-xs font-extrabold bg-amber-400 text-blue-950 font-mono">
                      {selectedRoute.routeNumber}
                    </span>
                    <h3 className="text-sm sm:text-base font-serif font-bold text-white">
                      {selectedRoute.routeName}
                    </h3>
                  </div>
                  <p className="text-xs text-blue-300 mt-0.5">
                    Covering {selectedRoute.area} corridor to NH-8 Ankleshwar Campus
                  </p>
                </div>
                <span className="text-[11px] font-bold text-emerald-300 bg-emerald-950 border border-emerald-500/40 px-2.5 py-1 rounded-full flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  Active Route
                </span>
              </div>

              {/* Timing & Personnel Details */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
                <div className="p-2.5 rounded-xl bg-blue-900/60 border border-blue-800">
                  <div className="text-amber-300 text-[10px] uppercase font-bold">Morning Pickup:</div>
                  <div className="font-bold text-white mt-0.5">{selectedRoute.morningPickupTime}</div>
                </div>
                <div className="p-2.5 rounded-xl bg-blue-900/60 border border-blue-800">
                  <div className="text-amber-300 text-[10px] uppercase font-bold">Afternoon Drop:</div>
                  <div className="font-bold text-white mt-0.5">{selectedRoute.afternoonDropTime}</div>
                </div>
                <div className="p-2.5 rounded-xl bg-blue-900/60 border border-blue-800 col-span-2 sm:col-span-1">
                  <div className="text-amber-300 text-[10px] uppercase font-bold">Female Supervisor:</div>
                  <div className="font-bold text-amber-400 mt-0.5">{selectedRoute.busSupervisor}</div>
                </div>
              </div>

              {/* Timeline of Intermediate Stops */}
              <div>
                <h5 className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-2.5">
                  Route Stops & Pickup Sequence:
                </h5>
                <div className="relative pl-4 space-y-2 border-l-2 border-amber-400 ml-2">
                  {selectedRoute.keyStops.map((stop, idx) => (
                    <div key={idx} className="relative flex items-center gap-2 text-xs">
                      <div className="absolute -left-[21px] w-2.5 h-2.5 rounded-full bg-amber-400 ring-4 ring-blue-950"></div>
                      <span className="font-medium text-blue-100">{stop}</span>
                      {idx === selectedRoute.keyStops.length - 1 && (
                        <span className="text-[10px] font-bold bg-amber-400 text-blue-950 px-2 py-0.2 rounded font-mono">
                          Destination
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Helpline */}
              <div className="pt-2 flex items-center justify-between border-t border-blue-800 text-xs text-blue-300">
                <span className="flex items-center gap-1 text-amber-300 font-medium">
                  <Phone className="w-3.5 h-3.5 text-amber-400" />
                  Transport Desk: +91 72010 48000
                </span>
                <span>Driver: {selectedRoute.driverIncharge}</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
