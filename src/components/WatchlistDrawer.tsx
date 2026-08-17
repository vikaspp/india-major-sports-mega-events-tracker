import React from 'react';
import { 
  Bookmark, 
  Trash2, 
  CalendarPlus, 
  Download, 
  ArrowRight, 
  MapPin, 
  Clock, 
  Trophy, 
  X,
  BellRing
} from 'lucide-react';
import { MajorSportsEvent } from '../types/sports';
import { formatEventDateRange, getDaysRemaining, createGoogleCalendarUrl, downloadIcsFile } from '../utils/calendar';

interface WatchlistDrawerProps {
  bookmarkedEvents: MajorSportsEvent[];
  onRemoveBookmark: (event: MajorSportsEvent) => void;
  onClearAll: () => void;
  onSelectEvent: (event: MajorSportsEvent) => void;
  onClose: () => void;
}

export const WatchlistDrawer: React.FC<WatchlistDrawerProps> = ({
  bookmarkedEvents,
  onRemoveBookmark,
  onClearAll,
  onSelectEvent,
  onClose,
}) => {
  return (
    <div className="space-y-6 animate-fadeIn text-white">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-black p-6 border border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <Bookmark className="w-6 h-6 text-orange-500 fill-orange-500" />
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white">
              MY WATCHLIST ({bookmarkedEvents.length})
            </h2>
          </div>
          <p className="text-xs text-white/60 mt-1 font-medium">
            Never miss a match or event. Sync your bookmarked tournaments directly to Google Calendar or Apple/Outlook iCal.
          </p>
        </div>

        {bookmarkedEvents.length > 0 && (
          <button
            onClick={onClearAll}
            className="px-4 py-2 bg-black hover:bg-white/10 text-white/70 hover:text-white border border-white/20 text-xs font-black uppercase tracking-wider flex items-center gap-1.5 transition-colors shrink-0"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>CLEAR ALL</span>
          </button>
        )}
      </div>

      {/* Empty State */}
      {bookmarkedEvents.length === 0 ? (
        <div className="bg-black border border-dashed border-white/20 p-12 text-center space-y-4">
          <div className="w-16 h-16 bg-white/[0.04] border border-white/10 flex items-center justify-center mx-auto">
            <Bookmark className="w-8 h-8 text-white/30" />
          </div>
          <h3 className="text-xl font-black uppercase tracking-tight text-white">YOUR WATCHLIST IS EMPTY</h3>
          <p className="text-xs text-white/50 max-w-md mx-auto font-medium">
            Browse through major upcoming sports events like the 2026 T20 World Cup, Asian Games, and India Open Badminton, and click the bookmark icon to save them here!
          </p>
        </div>
      ) : (
        /* Event Cards Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {bookmarkedEvents.map((event) => {
            const daysInfo = getDaysRemaining(event.startDate);

            return (
              <div 
                key={event.id}
                className="bg-black border border-white/10 hover:border-white/25 p-5 space-y-3 flex flex-col justify-between transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[10px] font-black uppercase tracking-widest text-orange-400 bg-orange-500/10 px-2.5 py-1 border border-orange-500/20">
                      {event.category.replace('-', ' ')}
                    </span>

                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-white/50 font-mono flex items-center gap-1 font-bold">
                        <Clock className="w-3 h-3 text-orange-500" />
                        {daysInfo.label}
                      </span>
                      <button
                        onClick={() => onRemoveBookmark(event)}
                        className="text-white/40 hover:text-orange-500 transition-colors p-1"
                        title="Remove from watchlist"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <h3 
                    onClick={() => onSelectEvent(event)}
                    className="text-lg font-black uppercase tracking-tight text-white hover:text-orange-400 cursor-pointer transition-colors leading-tight"
                  >
                    {event.title}
                  </h3>

                  <div className="space-y-1.5 mt-2.5 text-xs text-white/70 font-mono">
                    <p className="text-white font-bold text-[11px]">📅 {formatEventDateRange(event.startDate, event.endDate)}</p>
                    <p className="text-white/80">📍 {event.venueName.split(',')[0].toUpperCase()}, {event.hostCity.toUpperCase()}</p>
                    <p className="text-white/40">📺 {event.broadcastChannels.join(', ')}</p>
                  </div>
                </div>

                {/* Actions: Sync with Calendar */}
                <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <a
                      href={createGoogleCalendarUrl(event)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2.5 py-1.5 bg-white/[0.04] hover:bg-white/10 text-white text-xs font-black uppercase tracking-wider border border-white/15 transition-colors flex items-center gap-1"
                      title="Sync to Google Calendar"
                    >
                      <CalendarPlus className="w-3 h-3 text-orange-500" />
                      <span>GOOGLE CAL</span>
                    </a>

                    <button
                      onClick={() => downloadIcsFile(event)}
                      className="px-2.5 py-1.5 bg-white/[0.04] hover:bg-white/10 text-white text-xs font-black uppercase tracking-wider border border-white/15 transition-colors flex items-center gap-1"
                      title="Download .ICS for Apple/Outlook"
                    >
                      <Download className="w-3 h-3 text-white/70" />
                      <span>.ICS</span>
                    </button>
                  </div>

                  <button
                    onClick={() => onSelectEvent(event)}
                    className="text-xs font-black uppercase tracking-wider text-orange-400 hover:text-orange-300 flex items-center gap-1 cursor-pointer"
                  >
                    <span>DETAILS</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
