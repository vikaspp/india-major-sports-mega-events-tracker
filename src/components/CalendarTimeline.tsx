import React, { useState } from 'react';
import { 
  Calendar, 
  Trophy, 
  MapPin, 
  ChevronRight, 
  Flame, 
  Clock, 
  CalendarPlus, 
  Bookmark, 
  BookmarkCheck,
  Filter
} from 'lucide-react';
import { MajorSportsEvent } from '../types/sports';
import { formatEventDateRange, getDaysRemaining, createGoogleCalendarUrl } from '../utils/calendar';

interface CalendarTimelineProps {
  events: MajorSportsEvent[];
  onSelectEvent: (event: MajorSportsEvent) => void;
  bookmarkedIds: string[];
  onToggleBookmark: (event: MajorSportsEvent) => void;
}

export const CalendarTimeline: React.FC<CalendarTimelineProps> = ({
  events,
  onSelectEvent,
  bookmarkedIds,
  onToggleBookmark,
}) => {
  const [selectedTimelineYear, setSelectedTimelineYear] = useState<'all' | number>(2026);

  // Sort events chronologically
  const sortedEvents = [...events].sort((a, b) => {
    return new Date(a.startDate).getTime() - new Date(b.startDate).getTime();
  });

  const filteredEvents = selectedTimelineYear === 'all'
    ? sortedEvents
    : sortedEvents.filter(e => e.year === selectedTimelineYear);

  const availableYears = [2025, 2026, 2028, 2030, 2036];

  return (
    <div className="space-y-6 animate-fadeIn text-white">
      
      {/* Top Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-black p-6 border border-white/10">
        <div>
          <h2 className="text-xl sm:text-3xl font-black uppercase tracking-tight text-white flex items-center gap-2">
            <Calendar className="w-6 h-6 text-orange-500" />
            CHRONOLOGICAL TIMELINE
          </h2>
          <p className="text-xs text-white/50 mt-1 font-medium">
            Track major sports championships in India and international games from 2025 to 2036.
          </p>
        </div>

        {/* Year Selector */}
        <div className="flex items-center gap-1 bg-white/[0.04] p-1 border border-white/10 shrink-0">
          <button
            onClick={() => setSelectedTimelineYear('all')}
            className={`px-3 py-1.5 text-xs font-black uppercase tracking-wider transition-all ${
              selectedTimelineYear === 'all'
                ? 'bg-white text-black font-black'
                : 'text-white/60 hover:text-white'
            }`}
          >
            ALL YEARS
          </button>
          {availableYears.map(yr => (
            <button
              key={yr}
              onClick={() => setSelectedTimelineYear(yr)}
              className={`px-3 py-1.5 text-xs font-black font-mono transition-all ${
                selectedTimelineYear === yr
                  ? 'bg-orange-500 text-black font-black'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              {yr}
            </button>
          ))}
        </div>
      </div>

      {/* Timeline List */}
      <div className="relative border-l-2 border-white/10 ml-4 sm:ml-8 pl-6 sm:pl-8 space-y-6">
        {filteredEvents.map((evt) => {
          const daysInfo = getDaysRemaining(evt.startDate);
          const isSaved = bookmarkedIds.includes(evt.id);

          return (
            <div key={evt.id} className="relative group">
              {/* Timeline Marker Dot */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-4 w-3.5 h-3.5 bg-black border-2 border-orange-500 group-hover:scale-125 group-hover:bg-orange-500 transition-all flex items-center justify-center">
                <div className="w-1 h-1 bg-orange-400"></div>
              </div>

              {/* Event Card */}
              <div className="bg-black hover:bg-white/[0.02] border border-white/10 hover:border-white/25 p-5 sm:p-6 transition-all space-y-3">
                
                {/* Header row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-orange-400 bg-orange-500/10 px-2.5 py-1 border border-orange-500/20">
                      {formatEventDateRange(evt.startDate, evt.endDate)}
                    </span>

                    {evt.locationType === 'in-india' ? (
                      <span className="text-[9px] font-black uppercase tracking-widest px-2 py-1 bg-white/10 text-white/90 border border-white/20">
                        🇮🇳 IN INDIA ({evt.hostCity.toUpperCase()})
                      </span>
                    ) : (
                      <span className="text-[9px] font-black uppercase tracking-widest px-2 py-1 bg-white/5 text-white/70 border border-white/15">
                        🌍 GLOBAL ({evt.hostCountry.toUpperCase()})
                      </span>
                    )}

                    <span className="text-[10px] text-white/50 font-mono flex items-center gap-1 uppercase font-bold">
                      <Clock className="w-3 h-3 text-orange-500" />
                      {daysInfo.label}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {/* Add to Google Calendar */}
                    <a
                      href={createGoogleCalendarUrl(evt)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-white/50 hover:text-orange-400 transition-colors p-1"
                      title="Add to Google Calendar"
                    >
                      <CalendarPlus className="w-4 h-4" />
                    </a>

                    {/* Bookmark Toggle */}
                    <button
                      onClick={() => onToggleBookmark(evt)}
                      className={`p-1 transition-colors cursor-pointer ${
                        isSaved ? 'text-orange-400' : 'text-white/40 hover:text-white'
                      }`}
                      title={isSaved ? 'Remove from Watchlist' : 'Add to Watchlist'}
                    >
                      {isSaved ? <BookmarkCheck className="w-4 h-4 fill-orange-400" /> : <Bookmark className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Title & Info */}
                <div>
                  <h3 
                    onClick={() => onSelectEvent(evt)}
                    className="text-lg sm:text-xl font-black uppercase tracking-tight text-white group-hover:text-orange-400 transition-colors cursor-pointer"
                  >
                    {evt.title}
                  </h3>
                  <p className="text-xs text-white/60 mt-1 font-medium">
                    {evt.subtitle}
                  </p>
                </div>

                {/* Location & Disciplines */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/10 text-xs">
                  <span className="text-white/70 flex items-center gap-1.5 font-mono text-[11px]">
                    <MapPin className="w-3.5 h-3.5 text-orange-500" />
                    {evt.venueName.split(',')[0].toUpperCase()}, {evt.hostCity.toUpperCase()}
                  </span>

                  <button
                    onClick={() => onSelectEvent(evt)}
                    className="text-orange-400 hover:text-orange-300 font-black uppercase text-xs tracking-wider flex items-center gap-1 cursor-pointer"
                  >
                    <span>FULL SCHEDULE</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
