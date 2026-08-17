import React, { useState, useEffect } from 'react';
import { 
  Flame, 
  Trophy, 
  MapPin, 
  Calendar, 
  ChevronRight, 
  Sparkles, 
  Clock, 
  ArrowRight,
  ShieldCheck,
  Zap,
  Globe2,
  Tv
} from 'lucide-react';
import { MajorSportsEvent } from '../types/sports';
import { getDaysRemaining, formatEventDateRange } from '../utils/calendar';

interface HeroBannerProps {
  events: MajorSportsEvent[];
  onSelectEvent: (event: MajorSportsEvent) => void;
  onExploreOlympicBid: () => void;
  onOpenChatWithQuery: (query: string) => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  events,
  onSelectEvent,
  onExploreOlympicBid,
  onOpenChatWithQuery
}) => {
  const featuredEvents = events.filter(e => e.featured);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  useEffect(() => {
    if (featuredEvents.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % featuredEvents.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [featuredEvents.length]);

  const activeEvent = featuredEvents[currentSlideIndex] || events[0];
  const daysInfo = activeEvent ? getDaysRemaining(activeEvent.startDate) : { days: 0, isPast: false, label: '' };

  return (
    <section className="relative w-full overflow-hidden bg-black border border-white/10 p-6 sm:p-10 my-6">
      {/* Editorial layout */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        
        {/* Left Col: Event Details & Spotlight (7 Cols) */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
          
          <div className="space-y-4">
            {/* Top badges */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-black uppercase tracking-widest bg-orange-500 text-black">
                <Flame className="w-3.5 h-3.5 fill-black text-black animate-pulse" />
                {activeEvent.heroTag || 'SPOTLIGHT TOURNAMENT'}
              </span>

              <span className="inline-flex items-center gap-1 px-3 py-1 text-[10px] font-black uppercase tracking-widest bg-white/10 text-white/90 border border-white/15">
                <MapPin className="w-3 h-3 text-orange-400" />
                {activeEvent.hostCity}, {activeEvent.hostCountry}
              </span>

              {activeEvent.edition && (
                <span className="inline-flex items-center text-xs text-white/50 font-mono">
                  [{activeEvent.edition}]
                </span>
              )}
            </div>

            {/* Main Title - Bold Typography Display */}
            <div>
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter leading-[0.92] text-white">
                {activeEvent.title}
              </h1>
              <p className="text-white/70 text-sm sm:text-base mt-3 font-medium leading-relaxed line-clamp-2">
                {activeEvent.subtitle}
              </p>
            </div>

            {/* Quick Highlight Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-start gap-3 text-xs text-white/80 bg-white/[0.03] p-3 border border-white/10">
                <Calendar className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-white/40 block text-[9px] uppercase font-black tracking-widest">SCHEDULED DATES</span>
                  <span className="font-mono text-xs text-white font-bold">{formatEventDateRange(activeEvent.startDate, activeEvent.endDate)}</span>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs text-white/80 bg-white/[0.03] p-3 border border-white/10">
                <Tv className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-white/40 block text-[9px] uppercase font-black tracking-widest">BROADCASTERS</span>
                  <span className="font-medium text-white truncate block max-w-[200px]">
                    {activeEvent.broadcastChannels.slice(0, 2).join(', ')}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Buttons & Carousel */}
          <div className="space-y-4 pt-2">
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => onSelectEvent(activeEvent)}
                id="hero-view-details-btn"
                className="px-6 py-3 bg-orange-600 hover:bg-orange-500 text-black font-black text-xs uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer shadow-lg shadow-orange-600/20"
              >
                <span>EXPLORE FULL SCHEDULE</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {activeEvent.id === 'olympics-2036-india-bid' ? (
                <button
                  onClick={onExploreOlympicBid}
                  className="px-5 py-3 bg-black hover:bg-white/10 text-orange-400 font-black text-xs uppercase tracking-wider border border-orange-500/40 transition-colors flex items-center gap-2"
                >
                  <Flame className="w-4 h-4 text-orange-400 fill-orange-400" />
                  <span>AHMEDABAD 2036 BLUEPRINT</span>
                </button>
              ) : (
                <button
                  onClick={() => onOpenChatWithQuery(`Tell me all about ${activeEvent.title}, its venues, and India's prospects.`)}
                  className="px-5 py-3 bg-white/5 hover:bg-white/10 text-white font-black text-xs uppercase tracking-wider border border-white/20 transition-colors flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-orange-400" />
                  <span>ASK SPORTS AI</span>
                </button>
              )}
            </div>

            {/* Carousel Slide Indicators */}
            <div className="flex items-center gap-2 pt-1">
              {featuredEvents.map((evt, idx) => (
                <button
                  key={evt.id}
                  onClick={() => setCurrentSlideIndex(idx)}
                  title={evt.title}
                  className={`h-1.5 transition-all cursor-pointer ${
                    idx === currentSlideIndex 
                      ? 'w-10 bg-orange-500' 
                      : 'w-3 bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>
          </div>

        </div>

        {/* Right Col: Countdown & Indian Stars Spotlight (5 Cols) */}
        <div className="lg:col-span-5 bg-white/[0.02] p-6 border border-white/10 space-y-6 flex flex-col justify-between">
          
          {/* Countdown Clock Box */}
          <div className="bg-black p-5 border border-white/10 text-center relative overflow-hidden">
            <div className="text-[10px] font-black uppercase tracking-widest text-orange-500 flex items-center justify-center gap-1.5 mb-2">
              <Clock className="w-3.5 h-3.5 text-orange-500" />
              <span>COUNTDOWN CLOCK</span>
            </div>

            <div className="flex items-center justify-center gap-3 py-2 font-mono">
              <div className="bg-white/[0.05] px-4 py-2 border border-white/10 text-center">
                <span className="text-3xl sm:text-4xl font-black text-white">{daysInfo.days}</span>
                <span className="block text-[9px] text-white/40 uppercase font-sans tracking-widest font-black">DAYS</span>
              </div>
              <div className="text-2xl font-black text-orange-500">:</div>
              <div className="bg-white/[0.05] px-4 py-2 border border-white/10 text-center">
                <span className="text-3xl sm:text-4xl font-black text-orange-400">{activeEvent.year}</span>
                <span className="block text-[9px] text-white/40 uppercase font-sans tracking-widest font-black">YEAR</span>
              </div>
            </div>

            <p className="text-xs font-mono text-white/50 mt-2 uppercase tracking-wider">
              {daysInfo.isPast ? 'EVENT CONCLUDED' : `OPENS IN ${activeEvent.hostCity.toUpperCase()}`}
            </p>
          </div>

          {/* Key Indian Stars to Watch */}
          <div>
            <div className="flex items-center justify-between text-xs mb-3">
              <span className="font-black uppercase tracking-wider text-white/90 flex items-center gap-1.5 text-[11px]">
                <Trophy className="w-3.5 h-3.5 text-orange-500" />
                INDIAN CHAMPIONS TO WATCH
              </span>
              <span className="text-[10px] text-orange-400 font-mono font-bold tracking-wider">PROSPECTS</span>
            </div>

            <div className="space-y-2.5">
              {activeEvent.keyIndianStars.slice(0, 3).map((star, idx) => (
                <div 
                  key={idx} 
                  className="flex items-center justify-between bg-black p-3 border border-white/10 text-xs hover:border-white/25 transition-colors"
                >
                  <div>
                    <span className="font-black text-white block uppercase tracking-tight text-xs">{star.name}</span>
                    <span className="text-white/40 text-[10px] uppercase font-bold tracking-wider">{star.sport}</span>
                  </div>
                  <span className="text-[10px] font-mono text-orange-400 bg-orange-500/10 border border-orange-500/30 px-2 py-1 font-bold text-right max-w-[150px] truncate uppercase">
                    {star.achievements.split(',')[0]}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Venue & Ticketing Tag */}
          <div className="pt-3 flex items-center justify-between text-xs text-white/50 border-t border-white/10">
            <span className="truncate pr-2 font-mono text-[11px]">STADIUM: {activeEvent.venueName.split(',')[0].toUpperCase()}</span>
            <span className="shrink-0 text-orange-400 font-black uppercase text-[10px] tracking-wider">
              {activeEvent.ticketingInfo.bookingStatus}
            </span>
          </div>

        </div>

      </div>
    </section>
  );
};
