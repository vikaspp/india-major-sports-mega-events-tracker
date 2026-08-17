/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { 
  Trophy, 
  Flame, 
  Sparkles, 
  Calendar, 
  MapPin, 
  Bookmark, 
  Layers, 
  SlidersHorizontal,
  ChevronUp,
  Search,
  CheckCircle2,
  X,
  Radio,
  RotateCw,
  Bell
} from 'lucide-react';
import { MAJOR_SPORTS_EVENTS } from './data/sportsEvents';
import { MajorSportsEvent, EventCategory, LocationType, LiveBulletin, LiveSyncState } from './types/sports';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { SportsFilters } from './components/SportsFilters';
import { EventCard } from './components/EventCard';
import { EventDetailModal } from './components/EventDetailModal';
import { OlympicBid2036 } from './components/OlympicBid2036';
import { CalendarTimeline } from './components/CalendarTimeline';
import { VenuesDirectory } from './components/VenuesDirectory';
import { WatchlistDrawer } from './components/WatchlistDrawer';
import { GeminiSportsChat } from './components/GeminiSportsChat';
import { LiveSyncManager } from './components/LiveSyncManager';
import { Footer } from './components/Footer';

const INITIAL_BULLETINS: LiveBulletin[] = [
  {
    id: 'bulletin-1',
    eventId: 'olympics-2036-india-bid',
    eventTitle: 'India 2036 Olympic Bid (Ahmedabad)',
    headline: 'IOC Future Host Commission praises Gujarat Infrastructure Masterplan',
    details: 'The Indian Olympic Association (IOA) presented an updated 6-cluster venue roadmap for Ahmedabad-Gandhinagar with high-speed connectivity.',
    type: 'IOC BID',
    badge: 'OFFICIAL',
    timestamp: 'JUST NOW'
  },
  {
    id: 'bulletin-2',
    eventId: 'icc-t20-world-cup-2026',
    eventTitle: 'ICC Men\'s T20 World Cup 2026',
    headline: 'BCCI confirms 5 Indian host cities & Grand Final in Ahmedabad',
    details: 'Narendra Modi Stadium, Wankhede, Eden Gardens, Chepauk, and Chinnaswamy designated as primary tournament epicenters.',
    type: 'SCHEDULE',
    badge: 'VERIFIED',
    timestamp: '2 MIN AGO'
  },
  {
    id: 'bulletin-3',
    eventId: 'asian-games-2026-aichi-nagoya',
    eventTitle: 'Aichi-Nagoya 2026 Asian Games',
    headline: 'Target Olympic Podium Scheme (TOPS) adds 42 new Indian athletes',
    details: 'Sports Authority of India (SAI) expands national camp funding across Archery, Shooting, Athletics, and Boxing for Nagoya 2026.',
    type: 'SQUAD',
    badge: 'ATHLETE SQUAD',
    timestamp: '6 MIN AGO'
  },
  {
    id: 'bulletin-4',
    eventId: 'fih-hockey-pro-league-2025-2026',
    eventTitle: 'FIH Hockey Pro League in Rourkela',
    headline: 'Birsa Munda Hockey Stadium Phase 1 Ticket Portal Activated',
    details: 'Official early-bird ticket allotment opened for high-voltage clashes featuring India vs Australia & Germany in Rourkela.',
    type: 'TICKETING',
    badge: 'TICKETS LIVE',
    timestamp: '10 MIN AGO'
  }
];

export default function App() {
  // Navigation tabs: 'events' | 'calendar' | 'olympic2036' | 'venues' | 'watchlist'
  const [activeTab, setActiveTab] = useState<'events' | 'calendar' | 'olympic2036' | 'venues' | 'watchlist'>('events');

  // Search & Filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<EventCategory>('all');
  const [selectedLocation, setSelectedLocation] = useState<'all' | LocationType>('all');
  const [selectedYear, setSelectedYear] = useState<'all' | number>('all');

  // Events data (can be dynamically updated via live feed)
  const [events, setEvents] = useState<MajorSportsEvent[]>(MAJOR_SPORTS_EVENTS);

  // Live Auto-Update Engine State
  const [bulletins, setBulletins] = useState<LiveBulletin[]>(INITIAL_BULLETINS);
  const [syncState, setSyncState] = useState<LiveSyncState>({
    lastUpdated: 'Just now',
    isSyncing: false,
    autoUpdateEnabled: true,
    intervalSeconds: 30,
    nextSyncInSeconds: 30,
    totalSyncedCount: MAJOR_SPORTS_EVENTS.length
  });

  // Selected event for deep dive modal
  const [selectedEvent, setSelectedEvent] = useState<MajorSportsEvent | null>(null);

  // Watchlist stored in localStorage
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('bharatsports_watchlist');
      return saved ? JSON.parse(saved) : ['olympics-2036-india-bid', 'icc-t20-world-cup-2026', 'asian-games-2026-aichi-nagoya'];
    } catch {
      return ['olympics-2036-india-bid', 'icc-t20-world-cup-2026'];
    }
  });

  // Gemini AI Chat states
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatInitialQuery, setChatInitialQuery] = useState('');
  const [chatActiveEventContext, setChatActiveEventContext] = useState<MajorSportsEvent | null>(null);

  // Save watchlist changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('bharatsports_watchlist', JSON.stringify(bookmarkedIds));
    } catch (e) {
      console.error('Failed to save watchlist:', e);
    }
  }, [bookmarkedIds]);

  // Live Data Fetch Function
  const fetchLiveUpdates = useCallback(async (isManual: boolean = false) => {
    setSyncState((prev) => ({ ...prev, isSyncing: true }));
    try {
      const endpoint = isManual ? '/api/events/sync' : '/api/events/live-feed';
      const method = isManual ? 'POST' : 'GET';
      const res = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' }
      });

      if (res.ok) {
        const data = await res.json();
        if (data.bulletins && Array.isArray(data.bulletins)) {
          setBulletins(data.bulletins);
        }
        const updatedTime = data.timestamp || new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true });
        setSyncState((prev) => ({
          ...prev,
          lastUpdated: updatedTime,
          isSyncing: false,
          nextSyncInSeconds: prev.intervalSeconds,
          totalSyncedCount: events.length
        }));
      } else {
        throw new Error('Non-200 response');
      }
    } catch (err) {
      // Fallback update on connection delay
      const updatedTime = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true }) + ' IST';
      setSyncState((prev) => ({
        ...prev,
        lastUpdated: updatedTime,
        isSyncing: false,
        nextSyncInSeconds: prev.intervalSeconds
      }));
    }
  }, [events.length]);

  // Auto-Sync Countdown Interval Effect
  useEffect(() => {
    if (!syncState.autoUpdateEnabled) return;

    const timer = setInterval(() => {
      setSyncState((prev) => {
        if (prev.nextSyncInSeconds <= 1) {
          fetchLiveUpdates(false);
          return {
            ...prev,
            nextSyncInSeconds: prev.intervalSeconds
          };
        }
        return {
          ...prev,
          nextSyncInSeconds: prev.nextSyncInSeconds - 1
        };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [syncState.autoUpdateEnabled, syncState.intervalSeconds, fetchLiveUpdates]);

  // Toggle Auto-Update
  const handleToggleAutoSync = () => {
    setSyncState((prev) => ({
      ...prev,
      autoUpdateEnabled: !prev.autoUpdateEnabled,
      nextSyncInSeconds: prev.intervalSeconds
    }));
  };

  // Change Auto-Update Interval
  const handleChangeInterval = (seconds: number) => {
    setSyncState((prev) => ({
      ...prev,
      intervalSeconds: seconds,
      nextSyncInSeconds: seconds
    }));
  };

  // Trigger Manual Sync
  const handleManualSync = async () => {
    await fetchLiveUpdates(true);
  };

  // Toggle bookmark handler
  const handleToggleBookmark = (event: MajorSportsEvent) => {
    setBookmarkedIds((prev) => {
      if (prev.includes(event.id)) {
        return prev.filter((id) => id !== event.id);
      } else {
        return [...prev, event.id];
      }
    });
  };

  // Filtered events calculation
  const filteredEvents = useMemo(() => {
    return events.filter((evt) => {
      // Category filter
      if (selectedCategory !== 'all' && evt.category !== selectedCategory) {
        return false;
      }

      // Location filter
      if (selectedLocation !== 'all' && evt.locationType !== selectedLocation) {
        return false;
      }

      // Year filter
      if (selectedYear !== 'all' && evt.year !== selectedYear) {
        return false;
      }

      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchesTitle = evt.title.toLowerCase().includes(query);
        const matchesSubtitle = evt.subtitle.toLowerCase().includes(query);
        const matchesHostCity = evt.hostCity.toLowerCase().includes(query);
        const matchesVenue = evt.venueName.toLowerCase().includes(query);
        const matchesSport = evt.sportsDisciplines.some((s) => s.toLowerCase().includes(query));
        const matchesStar = evt.keyIndianStars?.some(
          (star) => star.name.toLowerCase().includes(query) || star.sport.toLowerCase().includes(query)
        );

        if (!matchesTitle && !matchesSubtitle && !matchesHostCity && !matchesVenue && !matchesSport && !matchesStar) {
          return false;
        }
      }

      return true;
    });
  }, [events, selectedCategory, selectedLocation, selectedYear, searchQuery]);

  // Bookmarked event objects
  const bookmarkedEvents = useMemo(() => {
    return events.filter((e) => bookmarkedIds.includes(e.id));
  }, [events, bookmarkedIds]);

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSelectedLocation('all');
    setSelectedYear('all');
    setSearchQuery('');
  };

  const handleOpenChatWithQuery = (query: string, eventContext?: MajorSportsEvent) => {
    setChatInitialQuery(query);
    setChatActiveEventContext(eventContext || null);
    setIsChatOpen(true);
  };

  const handleSelectEventById = (eventId: string) => {
    const found = events.find((e) => e.id === eventId);
    if (found) setSelectedEvent(found);
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col font-sans selection:bg-orange-500 selection:text-black">
      
      {/* Sticky Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        watchlistCount={bookmarkedIds.length}
        onOpenChat={() => {
          setChatInitialQuery('');
          setChatActiveEventContext(null);
          setIsChatOpen(true);
        }}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        events={events}
        onSelectEvent={(evt) => setSelectedEvent(evt)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {/* Real-time Live Sync Bar & Auto-Update Controller */}
        <LiveSyncManager
          bulletins={bulletins}
          syncState={syncState}
          onToggleAutoSync={handleToggleAutoSync}
          onChangeInterval={handleChangeInterval}
          onManualSync={handleManualSync}
          onSelectBulletinEvent={handleSelectEventById}
        />

        {/* VIEW 1: MAJOR EVENTS HUB */}
        {activeTab === 'events' && (
          <div className="space-y-6 animate-fadeIn">
            
            {/* Hero Spotlight */}
            <HeroBanner
              events={events}
              onSelectEvent={(evt) => setSelectedEvent(evt)}
              onExploreOlympicBid={() => setActiveTab('olympic2036')}
              onOpenChatWithQuery={(q) => handleOpenChatWithQuery(q)}
            />

            {/* Filters Bar */}
            <SportsFilters
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              selectedLocation={selectedLocation}
              setSelectedLocation={setSelectedLocation}
              selectedYear={selectedYear}
              setSelectedYear={setSelectedYear}
              totalEventsCount={events.length}
              filteredEventsCount={filteredEvents.length}
              onResetFilters={handleResetFilters}
            />

            {/* Events Grid */}
            {filteredEvents.length === 0 ? (
              <div className="bg-black border border-white/15 p-12 text-center space-y-4">
                <Trophy className="w-12 h-12 text-white/30 mx-auto" />
                <h3 className="text-lg font-black uppercase tracking-wider text-white">No matching sports events found</h3>
                <p className="text-xs text-white/50 max-w-md mx-auto">
                  Try adjusting your filters or search terms (e.g. "T20", "Olympics", "Hockey", "Neeraj Chopra").
                </p>
                <button
                  onClick={handleResetFilters}
                  className="px-5 py-2.5 bg-orange-600 hover:bg-orange-500 text-black font-black uppercase text-xs tracking-wider transition-colors cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredEvents.map((event) => (
                  <EventCard
                    key={event.id}
                    event={event}
                    isBookmarked={bookmarkedIds.includes(event.id)}
                    onToggleBookmark={handleToggleBookmark}
                    onSelectEvent={(evt) => setSelectedEvent(evt)}
                    onOpenChatWithQuery={(q) => handleOpenChatWithQuery(q, event)}
                  />
                ))}
              </div>
            )}

            {/* Quick 2036 Bid Promo Teaser Banner */}
            <div 
              onClick={() => setActiveTab('olympic2036')}
              className="relative overflow-hidden bg-black border border-white/20 hover:border-orange-500/60 p-6 sm:p-8 cursor-pointer transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-6 group"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-orange-500 text-black flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Flame className="w-6 h-6 fill-black" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black text-orange-500 uppercase tracking-widest">MISSION 2036</span>
                    <span className="text-[10px] bg-white text-black px-2 py-0.5 font-black uppercase tracking-wider">OFFICIAL BID</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-black uppercase tracking-tight text-white group-hover:text-orange-400 transition-colors mt-1">
                    EXPLORE AHMEDABAD & GUJARAT'S 2036 OLYMPIC MASTER PLAN
                  </h3>
                  <p className="text-xs text-white/60 mt-1 font-medium">
                    View the 6 mega sports clusters, Sardar Vallabhbhai Patel Enclave, and pledge your fan support.
                  </p>
                </div>
              </div>

              <div className="shrink-0 flex items-center gap-2 text-xs font-black uppercase tracking-wider text-orange-400 group-hover:translate-x-1 transition-transform">
                <span>VIEW BLUEPRINT</span>
                <span>→</span>
              </div>
            </div>

          </div>
        )}

        {/* VIEW 2: INDIA 2036 OLYMPIC BID */}
        {activeTab === 'olympic2036' && (
          <OlympicBid2036 
            onOpenChatWithQuery={(q) => handleOpenChatWithQuery(q)}
          />
        )}

        {/* VIEW 3: TIMELINE CALENDAR */}
        {activeTab === 'calendar' && (
          <CalendarTimeline
            events={events}
            onSelectEvent={(evt) => setSelectedEvent(evt)}
            bookmarkedIds={bookmarkedIds}
            onToggleBookmark={handleToggleBookmark}
          />
        )}

        {/* VIEW 4: VENUES DIRECTORY */}
        {activeTab === 'venues' && (
          <VenuesDirectory
            onOpenChatWithQuery={(q) => handleOpenChatWithQuery(q)}
          />
        )}

        {/* VIEW 5: WATCHLIST */}
        {activeTab === 'watchlist' && (
          <WatchlistDrawer
            bookmarkedEvents={bookmarkedEvents}
            onRemoveBookmark={handleToggleBookmark}
            onClearAll={() => setBookmarkedIds([])}
            onSelectEvent={(evt) => setSelectedEvent(evt)}
            onClose={() => setActiveTab('events')}
          />
        )}

      </main>

      {/* Event Detail Deep-Dive Modal */}
      <EventDetailModal
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
        isBookmarked={selectedEvent ? bookmarkedIds.includes(selectedEvent.id) : false}
        onToggleBookmark={handleToggleBookmark}
        onOpenChatWithQuery={(q) => handleOpenChatWithQuery(q, selectedEvent || undefined)}
      />

      {/* Multi-Turn Gemini Sports AI Chat Assistant */}
      <GeminiSportsChat
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        initialQuery={chatInitialQuery}
        activeEventContext={chatActiveEventContext}
        onSelectEventById={handleSelectEventById}
      />

      {/* Floating Ask Sports AI Trigger Button (Bottom Right) */}
      {!isChatOpen && (
        <button
          onClick={() => {
            setChatInitialQuery('');
            setChatActiveEventContext(null);
            setIsChatOpen(true);
          }}
          id="floating-ai-chat-btn"
          className="fixed bottom-6 right-6 z-40 px-5 py-3.5 bg-orange-600 hover:bg-orange-500 text-black font-black uppercase text-xs tracking-wider shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2 cursor-pointer border border-white/20"
          title="Open BharatSports AI Assistant"
        >
          <Sparkles className="w-4 h-4 fill-black text-black animate-bounce" />
          <span>ASK SPORTS AI</span>
        </button>
      )}

      {/* Footer */}
      <Footer />

    </div>
  );
}

