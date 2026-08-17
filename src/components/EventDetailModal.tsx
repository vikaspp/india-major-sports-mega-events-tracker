import React, { useState } from 'react';
import { 
  X, 
  Calendar, 
  MapPin, 
  Tv, 
  Trophy, 
  Bookmark, 
  BookmarkCheck, 
  Sparkles, 
  Ticket, 
  CalendarPlus, 
  Download, 
  Share2, 
  Check, 
  Flame, 
  ShieldCheck, 
  Layers, 
  Clock, 
  ExternalLink,
  Users,
  Compass
} from 'lucide-react';
import { MajorSportsEvent } from '../types/sports';
import { formatEventDateRange, getDaysRemaining, createGoogleCalendarUrl, downloadIcsFile } from '../utils/calendar';

interface EventDetailModalProps {
  event: MajorSportsEvent | null;
  onClose: () => void;
  isBookmarked: boolean;
  onToggleBookmark: (event: MajorSportsEvent) => void;
  onOpenChatWithQuery: (query: string) => void;
}

export const EventDetailModal: React.FC<EventDetailModalProps> = ({
  event,
  onClose,
  isBookmarked,
  onToggleBookmark,
  onOpenChatWithQuery
}) => {
  const [activeModalTab, setActiveModalTab] = useState<'overview' | 'schedule' | 'contenders' | 'tickets' | 'ai-insight'>('overview');
  const [aiInsightText, setAiInsightText] = useState<string>('');
  const [loadingAiInsight, setLoadingAiInsight] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  if (!event) return null;

  const daysInfo = getDaysRemaining(event.startDate);

  // Fetch AI Quick Insight for this event
  const handleFetchAiInsight = async (queryType: 'medal-prospects' | 'must-watch') => {
    setLoadingAiInsight(true);
    try {
      const response = await fetch('/api/gemini/quick-insight', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          eventTitle: event.title,
          queryType: queryType,
        }),
      });
      const data = await response.json();
      setAiInsightText(data.insight || 'Analysis generated successfully.');
      setActiveModalTab('ai-insight');
    } catch (err) {
      setAiInsightText(`India enters ${event.title} with high strategic priority backed by national high-performance training camps.`);
      setActiveModalTab('ai-insight');
    } finally {
      setLoadingAiInsight(false);
    }
  };

  const handleCopyShare = () => {
    navigator.clipboard.writeText(
      `Check out ${event.title} happening ${formatEventDateRange(event.startDate, event.endDate)} at ${event.venueName}, ${event.hostCity} on BharatSports Tracker!`
    );
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/90 backdrop-blur-sm overflow-y-auto animate-fadeIn">
      <div 
        className="relative w-full max-w-4xl bg-black border border-white/20 shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
        id="event-detail-modal-container"
      >
        {/* Modal Header */}
        <div className="relative p-5 sm:p-7 bg-black border-b border-white/10 shrink-0">
          
          {/* Top Row: Category, Location, Bookmark, Close */}
          <div className="flex items-center justify-between gap-3 mb-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-1 text-[10px] font-black uppercase tracking-widest bg-orange-500/10 text-orange-400 border border-orange-500/30">
                {event.category.replace('-', ' ')}
              </span>

              {event.locationType === 'in-india' ? (
                <span className="px-2.5 py-1 text-[9px] font-black uppercase tracking-widest bg-white/10 text-white/90 border border-white/20">
                  🇮🇳 IN INDIA ({event.hostCity.toUpperCase()})
                </span>
              ) : (
                <span className="px-2.5 py-1 text-[9px] font-black uppercase tracking-widest bg-white/5 text-white/70 border border-white/15">
                  🌍 GLOBAL ({event.hostCountry.toUpperCase()})
                </span>
              )}

              <span className="text-[10px] font-mono font-bold text-white/60 flex items-center gap-1 bg-white/[0.04] px-2 py-1 border border-white/10 uppercase">
                <Clock className="w-3 h-3 text-orange-500" />
                {daysInfo.label}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {/* Bookmark Toggle */}
              <button
                onClick={() => onToggleBookmark(event)}
                className={`p-2 border transition-all cursor-pointer ${
                  isBookmarked
                    ? 'bg-orange-500 text-black border-orange-500'
                    : 'bg-black text-white/60 hover:text-white border-white/20'
                }`}
                title={isBookmarked ? 'Saved to Watchlist' : 'Add to Watchlist'}
              >
                {isBookmarked ? <BookmarkCheck className="w-4 h-4 fill-black" /> : <Bookmark className="w-4 h-4" />}
              </button>

              {/* Close Button */}
              <button
                onClick={onClose}
                className="p-2 bg-black hover:bg-white/10 text-white/60 hover:text-white border border-white/20 transition-colors"
                id="modal-close-btn"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Event Title & Subtitle */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-white leading-[0.95]">
            {event.title}
          </h2>
          <p className="text-sm text-white/70 mt-2 font-medium">
            {event.subtitle}
          </p>

          {/* Key Facts Ribbon */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5 pt-4 border-t border-white/10 text-xs">
            <div>
              <span className="text-white/40 block uppercase text-[9px] font-black tracking-widest">DATES</span>
              <span className="font-bold font-mono text-white text-[11px]">{formatEventDateRange(event.startDate, event.endDate)}</span>
            </div>

            <div>
              <span className="text-white/40 block uppercase text-[9px] font-black tracking-widest">HOST CITY & VENUE</span>
              <span className="font-bold text-white uppercase text-[11px] truncate block">{event.hostCity}</span>
            </div>

            <div>
              <span className="text-white/40 block uppercase text-[9px] font-black tracking-widest">PARTICIPATING TEAMS</span>
              <span className="font-bold text-white uppercase text-[11px] truncate block">{event.participatingNationsOrTeams}</span>
            </div>

            <div>
              <span className="text-white/40 block uppercase text-[9px] font-black tracking-widest">TICKETING</span>
              <span className="font-bold text-orange-400 uppercase text-[11px] truncate block">{event.ticketingInfo.bookingStatus}</span>
            </div>
          </div>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="flex border-b border-white/10 bg-black px-4 sm:px-6 overflow-x-auto shrink-0 gap-2">
          <button
            onClick={() => setActiveModalTab('overview')}
            className={`py-3 px-3 text-xs sm:text-sm font-black uppercase tracking-wider border-b-2 transition-all whitespace-nowrap ${
              activeModalTab === 'overview'
                ? 'border-orange-500 text-orange-400'
                : 'border-transparent text-white/60 hover:text-white'
            }`}
          >
            OVERVIEW
          </button>

          <button
            onClick={() => setActiveModalTab('schedule')}
            className={`py-3 px-3 text-xs sm:text-sm font-black uppercase tracking-wider border-b-2 transition-all whitespace-nowrap ${
              activeModalTab === 'schedule'
                ? 'border-orange-500 text-orange-400'
                : 'border-transparent text-white/60 hover:text-white'
            }`}
          >
            SCHEDULE & VENUES
          </button>

          <button
            onClick={() => setActiveModalTab('contenders')}
            className={`py-3 px-3 text-xs sm:text-sm font-black uppercase tracking-wider border-b-2 transition-all whitespace-nowrap ${
              activeModalTab === 'contenders'
                ? 'border-orange-500 text-orange-400'
                : 'border-transparent text-white/60 hover:text-white'
            }`}
          >
            INDIAN STARS ({event.keyIndianStars.length})
          </button>

          <button
            onClick={() => setActiveModalTab('tickets')}
            className={`py-3 px-3 text-xs sm:text-sm font-black uppercase tracking-wider border-b-2 transition-all whitespace-nowrap ${
              activeModalTab === 'tickets'
                ? 'border-orange-500 text-orange-400'
                : 'border-transparent text-white/60 hover:text-white'
            }`}
          >
            BROADCAST & TICKETS
          </button>

          <button
            onClick={() => setActiveModalTab('ai-insight')}
            className={`py-3 px-3 text-xs sm:text-sm font-black uppercase tracking-wider border-b-2 transition-all whitespace-nowrap flex items-center gap-1.5 ${
              activeModalTab === 'ai-insight'
                ? 'border-orange-500 text-orange-400 bg-orange-500/10'
                : 'border-transparent text-orange-400/80 hover:text-orange-300'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            AI BRIEFING
          </button>
        </div>

        {/* Modal Body Content (Scrollable) */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1 text-white/80 text-sm space-y-6">
          
          {/* TAB 1: OVERVIEW */}
          {activeModalTab === 'overview' && (
            <div className="space-y-6 animate-fadeIn">
              {/* Detailed Description */}
              <div className="bg-white/[0.02] p-5 border border-white/10 leading-relaxed text-white/90">
                <h4 className="text-[10px] uppercase tracking-widest font-black text-orange-500 mb-2">
                  EVENT SIGNIFICANCE & DESCRIPTION
                </h4>
                <p className="font-medium text-sm leading-relaxed">{event.description}</p>
                {event.historicSignificance && (
                  <p className="mt-3 text-xs text-white/60 border-t border-white/10 pt-3 font-medium">
                    🏆 <strong className="text-white uppercase font-bold">Historical Legacy:</strong> {event.historicSignificance}
                  </p>
                )}
              </div>

              {/* Tournament Highlights */}
              <div>
                <h4 className="text-sm font-black uppercase tracking-tight text-white mb-3 flex items-center gap-2">
                  <Flame className="w-4 h-4 text-orange-500" />
                  KEY HIGHLIGHTS
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {event.highlights.map((h, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 bg-black p-3.5 border border-white/10 text-xs leading-relaxed font-medium">
                      <span className="w-5 h-5 bg-orange-500 text-black font-black flex items-center justify-center shrink-0 text-[10px]">
                        {idx + 1}
                      </span>
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sports Disciplines */}
              <div>
                <h4 className="text-[10px] uppercase font-black text-white/40 mb-2 tracking-widest">
                  FEATURED DISCIPLINES
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {event.sportsDisciplines.map((sport, idx) => (
                    <span key={idx} className="text-xs font-mono bg-white/[0.04] text-white/90 px-3 py-1 border border-white/10 uppercase">
                      {sport}
                    </span>
                  ))}
                </div>
              </div>

              {/* India Qualification Pathway */}
              {event.qualificationPathway && (
                <div className="bg-white/[0.02] p-4 border border-white/10">
                  <h4 className="text-[10px] uppercase tracking-widest font-black text-orange-500 mb-1.5 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-orange-500" />
                    INDIAN CONTINGENT QUALIFICATION PATHWAY
                  </h4>
                  <p className="text-xs text-white/70 leading-relaxed font-medium">
                    {event.qualificationPathway}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: SCHEDULE */}
          {activeModalTab === 'schedule' && (
            <div className="space-y-5 animate-fadeIn">
              <div className="bg-white/[0.02] p-4 border border-white/10">
                <h4 className="text-sm font-black uppercase tracking-tight text-white mb-2 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-orange-500" />
                  PRIMARY HOST STADIUM & ENCLAVE
                </h4>
                <p className="text-xs text-white/80 font-medium">
                  <strong>Venue:</strong> {event.venueName}
                </p>
                <p className="text-xs text-white/50 mt-1 font-mono">
                  <strong>City:</strong> {event.hostCity}, {event.hostCountry}
                </p>
              </div>

              {event.scheduleHighlights && event.scheduleHighlights.length > 0 ? (
                <div>
                  <h4 className="text-sm font-black uppercase tracking-tight text-white mb-3 flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-orange-500" />
                    HIGHLIGHTED FIXTURES & TIMELINE
                  </h4>
                  <div className="space-y-2.5">
                    {event.scheduleHighlights.map((sched, idx) => (
                      <div 
                        key={idx} 
                        className="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 bg-black border border-white/10 text-xs gap-2"
                      >
                        <div className="flex items-center gap-3">
                          <span className="px-2.5 py-1 bg-orange-500/10 text-orange-400 font-mono font-bold shrink-0 border border-orange-500/20">
                            {sched.date}
                          </span>
                          <span className="font-bold text-white uppercase">{sched.event}</span>
                        </div>
                        {sched.timeIST && (
                          <span className="text-orange-400 font-mono font-bold shrink-0 bg-white/[0.04] px-2 py-0.5 border border-white/10">
                            ⏰ {sched.timeIST}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 text-white/40 text-xs font-mono">
                  DETAILED SESSION SCHEDULES WILL BE FINALIZED CLOSER TO TOURNAMENT COMMENCEMENT.
                </div>
              )}
            </div>
          )}

          {/* TAB 3: CONTENDERS & STARS */}
          {activeModalTab === 'contenders' && (
            <div className="space-y-5 animate-fadeIn">
              <div className="bg-orange-500/10 border border-orange-500/25 p-4 text-xs text-orange-300 leading-relaxed font-medium">
                <strong className="text-white uppercase font-black">🇮🇳 TEAM INDIA OUTLOOK:</strong> {event.indianProspectsOrContingent}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {event.keyIndianStars.map((star, idx) => (
                  <div key={idx} className="bg-black p-4 border border-white/10 space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="font-black uppercase tracking-tight text-sm text-white">{star.name}</h4>
                      <span className="text-[10px] font-mono font-bold bg-white/[0.04] text-orange-400 px-2 py-0.5 border border-white/10 uppercase">
                        {star.sport}
                      </span>
                    </div>
                    <p className="text-xs text-white/60 font-medium">
                      {star.achievements}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: BROADCAST & TICKETING */}
          {activeModalTab === 'tickets' && (
            <div className="space-y-6 animate-fadeIn">
              {/* Broadcast Info */}
              <div className="bg-black p-5 border border-white/10 space-y-3">
                <h4 className="text-sm font-black uppercase tracking-tight text-white flex items-center gap-2">
                  <Tv className="w-4 h-4 text-orange-500" />
                  LIVE BROADCAST & STREAMING
                </h4>
                <div className="flex flex-wrap gap-2">
                  {event.broadcastChannels.map((channel, idx) => (
                    <span key={idx} className="text-xs font-bold uppercase tracking-wider bg-white/[0.04] text-white border border-white/15 px-3 py-1.5">
                      📺 {channel}
                    </span>
                  ))}
                </div>
                <p className="text-[11px] text-white/50 font-medium">
                  Free-to-air matches telecast on DD Sports for national network viewers across India.
                </p>
              </div>

              {/* Ticketing Info */}
              <div className="bg-black p-5 border border-white/10 space-y-3">
                <h4 className="text-sm font-black uppercase tracking-tight text-white flex items-center gap-2">
                  <Ticket className="w-4 h-4 text-orange-500" />
                  TICKETING & STADIUM PASSES
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="bg-white/[0.02] p-3.5 border border-white/10">
                    <span className="text-white/40 block text-[9px] uppercase font-black tracking-widest">AUTHORIZED PORTAL</span>
                    <span className="font-bold text-white text-sm uppercase">{event.ticketingInfo.portalName}</span>
                  </div>
                  <div className="bg-white/[0.02] p-3.5 border border-white/10">
                    <span className="text-white/40 block text-[9px] uppercase font-black tracking-widest">PRICE RANGE</span>
                    <span className="font-bold text-orange-400 text-sm font-mono">{event.ticketingInfo.expectedPriceRange}</span>
                  </div>
                </div>
                <div className="p-3 bg-white/[0.02] border border-white/10 text-xs text-white/70 font-medium">
                  <strong className="text-white uppercase">STATUS:</strong> {event.ticketingInfo.bookingStatus}. Sign up on official federation portals for priority early-bird fan passes.
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: AI TACTICAL INSIGHT */}
          {activeModalTab === 'ai-insight' && (
            <div className="space-y-4 animate-fadeIn">
              <div className="bg-black p-5 border border-white/10 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black uppercase tracking-widest text-orange-500 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-orange-500" />
                    BHARATSPORTS AI EVENT BRIEFING
                  </span>
                  <span className="text-[10px] text-white/40 font-mono font-bold">MODEL: GEMINI 3.7 FLASH</span>
                </div>

                {loadingAiInsight ? (
                  <div className="py-6 flex items-center justify-center gap-2 text-orange-400 text-xs font-mono font-bold">
                    <Sparkles className="w-4 h-4 animate-spin" />
                    <span>ANALYZING METRICS AND ATHLETE HISTORIES...</span>
                  </div>
                ) : aiInsightText ? (
                  <div className="text-xs text-white/90 leading-relaxed whitespace-pre-line bg-white/[0.02] p-4 border border-white/10 font-medium">
                    {aiInsightText}
                  </div>
                ) : (
                  <div className="text-center py-4 space-y-3">
                    <p className="text-xs text-white/60 font-medium">
                      Get real-time AI medal analysis and tactical breakdown for {event.title}.
                    </p>
                    <div className="flex flex-wrap justify-center gap-2">
                      <button
                        onClick={() => handleFetchAiInsight('medal-prospects')}
                        className="px-3.5 py-2 bg-orange-600 hover:bg-orange-500 text-black font-black uppercase text-xs tracking-wider transition-colors cursor-pointer"
                      >
                        ⚡ MEDAL PROSPECTS
                      </button>
                      <button
                        onClick={() => handleFetchAiInsight('must-watch')}
                        className="px-3.5 py-2 bg-white/[0.06] hover:bg-white/10 text-white font-black uppercase text-xs tracking-wider border border-white/15 transition-colors cursor-pointer"
                      >
                        🎯 MUST-WATCH ANALYSIS
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Chat with AI regarding this event */}
              <div className="flex justify-center pt-2">
                <button
                  onClick={() => {
                    onClose();
                    onOpenChatWithQuery(`Provide a deep analysis of ${event.title}, its historical significance for India, and key matchups to watch.`);
                  }}
                  className="px-5 py-2.5 bg-black hover:bg-white/10 text-orange-400 font-black uppercase text-xs tracking-wider border border-orange-500/40 transition-colors flex items-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-orange-500" />
                  <span>OPEN FULL AI CHAT FOR THIS EVENT</span>
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 sm:p-5 bg-black border-t border-white/10 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2">
            {/* Google Calendar Link */}
            <a
              href={createGoogleCalendarUrl(event)}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 bg-white/[0.04] hover:bg-white/10 text-white text-xs font-black uppercase tracking-wider border border-white/15 transition-colors flex items-center gap-1.5"
            >
              <CalendarPlus className="w-3.5 h-3.5 text-orange-500" />
              <span>GOOGLE CALENDAR</span>
            </a>

            {/* Download .ICS File */}
            <button
              onClick={() => downloadIcsFile(event)}
              className="px-3.5 py-2 bg-white/[0.04] hover:bg-white/10 text-white text-xs font-black uppercase tracking-wider border border-white/15 transition-colors flex items-center gap-1.5"
              title="Download iCal / Outlook .ics calendar file"
            >
              <Download className="w-3.5 h-3.5 text-white/70" />
              <span className="hidden sm:inline">.ICS FILE</span>
            </button>

            {/* Share link */}
            <button
              onClick={handleCopyShare}
              className="p-2 bg-white/[0.04] hover:bg-white/10 text-white/70 hover:text-white border border-white/15 transition-colors"
              title="Copy event details"
            >
              {copiedLink ? <Check className="w-4 h-4 text-orange-400" /> : <Share2 className="w-4 h-4" />}
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-5 py-2 bg-white hover:bg-orange-500 text-black font-black uppercase text-xs tracking-wider transition-colors cursor-pointer"
            >
              CLOSE
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
