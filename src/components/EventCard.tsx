import React from 'react';
import { 
  Calendar, 
  MapPin, 
  Tv, 
  Trophy, 
  Bookmark, 
  BookmarkCheck, 
  Sparkles, 
  ArrowRight, 
  Clock, 
  Flame, 
  Ticket,
  CalendarPlus,
  Share2
} from 'lucide-react';
import { MajorSportsEvent } from '../types/sports';
import { formatEventDateRange, getDaysRemaining, createGoogleCalendarUrl } from '../utils/calendar';

interface EventCardProps {
  event: MajorSportsEvent;
  isBookmarked: boolean;
  onToggleBookmark: (event: MajorSportsEvent) => void;
  onSelectEvent: (event: MajorSportsEvent) => void;
  onOpenChatWithQuery: (query: string) => void;
}

export const EventCard: React.FC<EventCardProps> = ({
  event,
  isBookmarked,
  onToggleBookmark,
  onSelectEvent,
  onOpenChatWithQuery
}) => {
  const daysInfo = getDaysRemaining(event.startDate);

  // Category Icon & Color
  const getCategoryStyles = (category: string) => {
    switch (category) {
      case 'olympics-multi-sport':
        return { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/30', icon: '🔥' };
      case 'cricket':
        return { bg: 'bg-blue-500/10', text: 'text-blue-400', border: 'border-blue-500/30', icon: '🏏' };
      case 'hockey':
        return { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/30', icon: '🏑' };
      case 'badminton':
        return { bg: 'bg-purple-500/10', text: 'text-purple-400', border: 'border-purple-500/30', icon: '🏸' };
      case 'football':
        return { bg: 'bg-sky-500/10', text: 'text-sky-400', border: 'border-sky-500/30', icon: '⚽' };
      case 'kabaddi-indigenous':
        return { bg: 'bg-orange-500/10', text: 'text-orange-400', border: 'border-orange-500/30', icon: '🤼' };
      case 'athletics-marathon':
        return { bg: 'bg-rose-500/10', text: 'text-rose-400', border: 'border-rose-500/30', icon: '🏃' };
      case 'chess':
        return { bg: 'bg-yellow-500/10', text: 'text-yellow-400', border: 'border-yellow-500/30', icon: '♟️' };
      case 'motorsport':
        return { bg: 'bg-red-500/10', text: 'text-red-400', border: 'border-red-500/30', icon: '🏎️' };
      default:
        return { bg: 'bg-slate-800', text: 'text-slate-300', border: 'border-slate-700', icon: '🏆' };
    }
  };

  const catStyle = getCategoryStyles(event.category);

  return (
    <div 
      className="group relative flex flex-col justify-between bg-black hover:bg-white/[0.02] border border-white/10 hover:border-white/25 rounded-none p-5 sm:p-6 transition-all duration-200"
      id={`event-card-${event.id}`}
    >
      {/* Top Bar: Category pill, countdown & Bookmark button */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-3.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-widest px-2.5 py-1 bg-orange-500/10 text-orange-400 border border-orange-500/30">
              <span>{catStyle.icon}</span>
              <span>{event.category.replace('-', ' ')}</span>
            </span>

            {event.locationType === 'in-india' ? (
              <span className="inline-flex items-center text-[9px] font-black uppercase tracking-widest px-2 py-1 bg-white/10 text-white/90 border border-white/20">
                🇮🇳 IN INDIA
              </span>
            ) : (
              <span className="inline-flex items-center text-[9px] font-black uppercase tracking-widest px-2 py-1 bg-white/5 text-white/70 border border-white/15">
                🌍 GLOBAL
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            {/* Days to go badge */}
            <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-1 bg-white/[0.05] text-white/70 border border-white/10 uppercase">
              <Clock className="w-3 h-3 text-orange-500" />
              {daysInfo.label}
            </span>

            {/* Bookmark button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleBookmark(event);
              }}
              title={isBookmarked ? 'Remove from Watchlist' : 'Add to Watchlist'}
              className={`p-1.5 transition-colors cursor-pointer border ${
                isBookmarked
                  ? 'bg-orange-500 text-black border-orange-500'
                  : 'bg-black text-white/60 hover:text-white border-white/15 hover:border-white/30'
              }`}
            >
              {isBookmarked ? <BookmarkCheck className="w-4 h-4 fill-black" /> : <Bookmark className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Title & Subtitle - Bold Typography */}
        <div className="space-y-1.5 mb-3.5">
          <h2 
            onClick={() => onSelectEvent(event)}
            className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white group-hover:text-orange-400 transition-colors cursor-pointer leading-tight line-clamp-2"
          >
            {event.title}
          </h2>
          <p className="text-xs text-white/60 line-clamp-2 leading-relaxed font-medium">
            {event.subtitle}
          </p>
        </div>

        {/* Date & Location Info */}
        <div className="space-y-2 py-3 border-y border-white/10 my-3 text-xs text-white/70">
          <div className="flex items-center gap-2 font-mono">
            <Calendar className="w-3.5 h-3.5 text-orange-400 shrink-0" />
            <span className="font-bold text-white text-xs">{formatEventDateRange(event.startDate, event.endDate)}</span>
          </div>

          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-orange-500 shrink-0" />
            <span className="truncate text-white/80 font-mono text-[11px]">
              <strong className="text-white uppercase font-black">{event.hostCity}</strong> • {event.venueName.split(',')[0]}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Tv className="w-3.5 h-3.5 text-white/50 shrink-0" />
            <span className="truncate text-white/50 text-[11px]">
              BROADCAST: <span className="text-white/80 font-medium">{event.broadcastChannels.slice(0, 2).join(', ')}</span>
            </span>
          </div>
        </div>

        {/* Key Indian Stars Chips */}
        {event.keyIndianStars && event.keyIndianStars.length > 0 && (
          <div className="mb-4">
            <div className="text-[9px] uppercase font-black text-white/40 mb-2 tracking-widest flex items-center gap-1.5">
              <Trophy className="w-3 h-3 text-orange-500" />
              KEY ATHLETES:
            </div>
            <div className="flex flex-wrap gap-1.5">
              {event.keyIndianStars.slice(0, 3).map((star, idx) => (
                <span
                  key={idx}
                  className="text-[10px] font-black uppercase tracking-wider bg-white/[0.04] text-white/80 border border-white/10 px-2 py-0.5"
                >
                  {star.name}
                </span>
              ))}
              {event.keyIndianStars.length > 3 && (
                <span className="text-[10px] bg-black text-orange-400 border border-orange-500/30 px-1.5 py-0.5 font-mono font-bold">
                  +{event.keyIndianStars.length - 3} MORE
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Card Footer Actions */}
      <div className="pt-3 flex items-center justify-between gap-2 border-t border-white/10">
        <div className="flex items-center gap-1.5">
          {/* Ask AI Trigger */}
          <button
            onClick={() => onOpenChatWithQuery(`Tell me key details, schedule, and Indian medal chances for ${event.title}`)}
            title="Ask BharatSports AI about this event"
            className="p-2 bg-black hover:bg-white/10 text-orange-400 border border-white/15 hover:border-orange-500/40 text-[11px] font-black uppercase tracking-wider flex items-center gap-1 transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">ASK AI</span>
          </button>

          {/* Quick Add to Google Calendar */}
          <a
            href={createGoogleCalendarUrl(event)}
            target="_blank"
            rel="noopener noreferrer"
            title="Add to Google Calendar"
            className="p-2 bg-black hover:bg-white/10 text-white/60 hover:text-white border border-white/15 transition-colors"
          >
            <CalendarPlus className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* View Details CTA */}
        <button
          onClick={() => onSelectEvent(event)}
          className="px-3.5 py-2 bg-white hover:bg-orange-500 text-black hover:text-black font-black uppercase text-xs tracking-wider transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
        >
          <span>DETAILS</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
