import React from 'react';
import { 
  Trophy, 
  MapPin, 
  Filter, 
  Calendar, 
  Flame, 
  SlidersHorizontal,
  Layers,
  Sparkles
} from 'lucide-react';
import { EventCategory, LocationType } from '../types/sports';

interface SportsFiltersProps {
  selectedCategory: EventCategory;
  setSelectedCategory: (cat: EventCategory) => void;
  selectedLocation: 'all' | LocationType;
  setSelectedLocation: (loc: 'all' | LocationType) => void;
  selectedYear: 'all' | number;
  setSelectedYear: (year: 'all' | number) => void;
  totalEventsCount: number;
  filteredEventsCount: number;
  onResetFilters: () => void;
}

export const SportsFilters: React.FC<SportsFiltersProps> = ({
  selectedCategory,
  setSelectedCategory,
  selectedLocation,
  setSelectedLocation,
  selectedYear,
  setSelectedYear,
  totalEventsCount,
  filteredEventsCount,
  onResetFilters,
}) => {
  const categories: { id: EventCategory; label: string; icon: string }[] = [
    { id: 'all', label: 'All Sports Events', icon: '🏆' },
    { id: 'olympics-multi-sport', label: 'Olympics & Multi-Sport', icon: '🔥' },
    { id: 'cricket', label: 'Cricket World Cups & IPL', icon: '🏏' },
    { id: 'hockey', label: 'Hockey (FIH & National)', icon: '🏑' },
    { id: 'badminton', label: 'Badminton (BWF India Open)', icon: '🏸' },
    { id: 'football', label: 'Football (ISL & Durand)', icon: '⚽' },
    { id: 'kabaddi-indigenous', label: 'Kabaddi & Indigenous', icon: '🤼' },
    { id: 'athletics-marathon', label: 'Athletics & Marathons', icon: '🏃' },
    { id: 'chess', label: 'Chess & Mind Sports', icon: '♟️' },
    { id: 'motorsport', label: 'Motorsport (MotoGP Bharat)', icon: '🏎️' },
  ];

  const years: ('all' | number)[] = ['all', 2025, 2026, 2028, 2030, 2036];

  const hasActiveFilters = selectedCategory !== 'all' || selectedLocation !== 'all' || selectedYear !== 'all';

  return (
    <div className="w-full bg-black border border-white/10 p-4 sm:p-6 space-y-4 my-6">
      {/* Top Bar: Filter Header & Location Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-orange-500" />
          <span className="text-xs font-black text-white uppercase tracking-widest">
            FILTER EVENTS
          </span>
          <span className="text-xs text-white/40 font-mono">
            [{filteredEventsCount} / {totalEventsCount}]
          </span>
        </div>

        {/* Location selector tabs */}
        <div className="flex items-center gap-1 bg-white/[0.04] p-1 border border-white/10 text-xs">
          <button
            onClick={() => setSelectedLocation('all')}
            className={`px-3 py-1 text-[10px] font-black uppercase tracking-wider transition-all ${
              selectedLocation === 'all'
                ? 'bg-white text-black font-black'
                : 'text-white/60 hover:text-white'
            }`}
          >
            All Venues
          </button>
          <button
            onClick={() => setSelectedLocation('in-india')}
            className={`px-3 py-1 text-[10px] font-black uppercase tracking-wider transition-all flex items-center gap-1.5 ${
              selectedLocation === 'in-india'
                ? 'bg-orange-500 text-black font-black'
                : 'text-white/60 hover:text-white'
            }`}
          >
            <span>🇮🇳 In India</span>
          </button>
          <button
            onClick={() => setSelectedLocation('global-india-contingent')}
            className={`px-3 py-1 text-[10px] font-black uppercase tracking-wider transition-all flex items-center gap-1.5 ${
              selectedLocation === 'global-india-contingent'
                ? 'bg-white text-black font-black'
                : 'text-white/60 hover:text-white'
            }`}
          >
            <span>🌍 Global</span>
          </button>
        </div>
      </div>

      {/* Sport Category Pills Carousel / Wrap */}
      <div className="flex flex-wrap gap-2 pt-1">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-3 py-1.5 text-xs font-black uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer ${
              selectedCategory === cat.id
                ? 'bg-orange-500 text-black font-black shadow-md shadow-orange-500/20'
                : 'bg-black text-white/70 border border-white/15 hover:bg-white/10 hover:text-white hover:border-white/30'
            }`}
          >
            <span>{cat.icon}</span>
            <span>{cat.label}</span>
          </button>
        ))}
      </div>

      {/* Year Filter Pills & Clear */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 text-xs border-t border-white/10">
        <div className="flex items-center gap-2.5">
          <span className="text-white/40 font-black uppercase tracking-widest text-[10px] flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-orange-500" /> YEAR:
          </span>
          <div className="flex items-center gap-1">
            {years.map((yr) => (
              <button
                key={yr}
                onClick={() => setSelectedYear(yr)}
                className={`px-2.5 py-1 font-mono text-xs uppercase transition-all ${
                  selectedYear === yr
                    ? 'bg-white text-black font-black'
                    : 'bg-black text-white/60 hover:text-white border border-white/15'
                }`}
              >
                {yr === 'all' ? 'ALL YEARS' : yr}
              </button>
            ))}
          </div>
        </div>

        {hasActiveFilters && (
          <button
            onClick={onResetFilters}
            className="text-orange-400 hover:text-orange-300 font-black uppercase text-[10px] tracking-widest underline underline-offset-4 transition-colors cursor-pointer"
          >
            RESET FILTERS
          </button>
        )}
      </div>
    </div>
  );
};
