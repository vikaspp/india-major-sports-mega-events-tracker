import React, { useState, useEffect } from 'react';
import { 
  Trophy, 
  Flame, 
  Sparkles, 
  Calendar, 
  Bookmark, 
  MapPin, 
  Search, 
  Radio, 
  Menu, 
  X,
  Compass,
  Landmark
} from 'lucide-react';
import { MajorSportsEvent } from '../types/sports';

interface HeaderProps {
  activeTab: 'events' | 'calendar' | 'olympic2036' | 'venues' | 'watchlist';
  setActiveTab: (tab: 'events' | 'calendar' | 'olympic2036' | 'venues' | 'watchlist') => void;
  watchlistCount: number;
  onOpenChat: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  events: MajorSportsEvent[];
  onSelectEvent: (event: MajorSportsEvent) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  watchlistCount,
  onOpenChat,
  searchQuery,
  setSearchQuery,
  events,
  onSelectEvent
}) => {
  const [currentTimeIST, setCurrentTimeIST] = useState<string>('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Kolkata',
        hour12: true,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      };
      setCurrentTimeIST(new Intl.DateTimeFormat('en-IN', options).format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Top marquee events ticker
  const marqueeItems = [
    '🇮🇳 India 2036 Olympic Bid: Formal Letter of Intent Submitted to IOC for Ahmedabad & Gujarat',
    '🏏 ICC Men\'s T20 World Cup 2026: Co-hosted in India & Sri Lanka (Feb-Mar 2026)',
    '🇯🇵 Aichi-Nagoya 2026 Asian Games: 650+ Indian athletes defending 107-medal tally (Sep 19 - Oct 4)',
    '🏑 FIH Hockey Pro League in Bhubaneswar & Rourkela: Birsa Munda Stadium hosts world elite',
    '🇬🇧 Glasgow 2026 Commonwealth Games: Indian champions gearing up (July 23 - Aug 2)',
    '🇺🇸 Los Angeles 2028 Olympics: Historic return of Cricket & Squash debut in Olympics'
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-black/95 backdrop-blur-md border-b border-white/10 text-white transition-all">
      {/* Top Live Ticker Bar */}
      <div className="w-full bg-black border-b border-white/10 px-4 py-2 text-xs text-white/70 overflow-hidden flex items-center justify-between">
        <div className="flex items-center gap-2 shrink-0 pr-4 border-r border-white/10 font-bold uppercase text-[11px] tracking-wider">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
          </span>
          <span className="text-orange-500 font-black tracking-widest flex items-center gap-1.5">
            <Radio className="w-3.5 h-3.5 text-orange-500 animate-pulse" /> LIVE FEED
          </span>
        </div>

        {/* Marquee ticker */}
        <div className="flex-1 overflow-hidden whitespace-nowrap mx-4">
          <div className="inline-block animate-marquee hover:pause-animation text-white/80 font-medium tracking-wide">
            {marqueeItems.map((item, idx) => (
              <span key={idx} className="mx-6 text-xs text-white/70 hover:text-orange-400 transition-colors cursor-default">
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Live IST clock */}
        <div className="shrink-0 hidden md:flex items-center gap-2 text-white/50 text-xs pl-4 border-l border-white/10 font-mono">
          <span className="uppercase text-[10px] tracking-widest text-white/40">IST</span>
          <span className="text-orange-400 font-bold">{currentTimeIST || 'INDIA TIME'}</span>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-4">
          
          {/* Brand / Logo */}
          <div 
            onClick={() => setActiveTab('events')} 
            className="flex items-center gap-3.5 cursor-pointer group shrink-0"
            id="brand-logo-btn"
          >
            <div className="relative w-10 h-10 bg-orange-600 rounded-none flex items-center justify-center border border-white/20 group-hover:bg-orange-500 transition-colors">
              <Flame className="w-5 h-5 text-black fill-black" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-black text-xl sm:text-2xl tracking-tighter uppercase text-white group-hover:text-orange-400 transition-colors">
                  Bharat<span className="text-orange-500">Sports</span>
                </span>
                <span className="px-1.5 py-0.5 text-[9px] font-black uppercase tracking-widest bg-white/10 text-orange-400 border border-orange-500/30">
                  HUB
                </span>
              </div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-white/40 hidden sm:block">
                Olympics • Asian Games • World Cups • 2036 Bid
              </p>
            </div>
          </div>

          {/* Desktop Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md mx-2">
            <div className="relative w-full">
              <Search className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tournaments, sports, stadiums, athletes..."
                className="w-full bg-white/[0.04] text-sm text-white placeholder-white/40 pl-10 pr-4 py-2.5 rounded-none border border-white/15 focus:border-orange-500 focus:bg-black focus:outline-none transition-all font-medium"
                id="search-events-input"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Desktop Navigation Tabs */}
          <nav className="hidden lg:flex items-center gap-1.5">
            <button
              onClick={() => setActiveTab('events')}
              id="nav-tab-events"
              className={`px-3.5 py-2 text-xs font-black uppercase tracking-wider transition-all flex items-center gap-2 ${
                activeTab === 'events'
                  ? 'bg-white text-black shadow-sm'
                  : 'text-white/60 hover:text-white hover:bg-white/[0.06]'
              }`}
            >
              <Trophy className="w-3.5 h-3.5" />
              Major Events
            </button>

            <button
              onClick={() => setActiveTab('olympic2036')}
              id="nav-tab-olympic2036"
              className={`px-3.5 py-2 text-xs font-black uppercase tracking-wider transition-all flex items-center gap-2 ${
                activeTab === 'olympic2036'
                  ? 'bg-orange-500 text-black font-black'
                  : 'text-orange-400/90 hover:text-orange-400 hover:bg-orange-500/10 border border-orange-500/20'
              }`}
            >
              <Flame className="w-3.5 h-3.5 fill-current" />
              India 2036 Bid
              <span className={`text-[8px] font-black px-1 py-0.2 tracking-widest uppercase ${
                activeTab === 'olympic2036' ? 'bg-black text-orange-400' : 'bg-orange-500 text-black'
              }`}>
                HOT
              </span>
            </button>

            <button
              onClick={() => setActiveTab('calendar')}
              id="nav-tab-calendar"
              className={`px-3.5 py-2 text-xs font-black uppercase tracking-wider transition-all flex items-center gap-2 ${
                activeTab === 'calendar'
                  ? 'bg-white text-black shadow-sm'
                  : 'text-white/60 hover:text-white hover:bg-white/[0.06]'
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              Timeline
            </button>

            <button
              onClick={() => setActiveTab('venues')}
              id="nav-tab-venues"
              className={`px-3.5 py-2 text-xs font-black uppercase tracking-wider transition-all flex items-center gap-2 ${
                activeTab === 'venues'
                  ? 'bg-white text-black shadow-sm'
                  : 'text-white/60 hover:text-white hover:bg-white/[0.06]'
              }`}
            >
              <Landmark className="w-3.5 h-3.5" />
              Venues
            </button>
          </nav>

          {/* Action Buttons: Watchlist & Gemini AI Chat */}
          <div className="flex items-center gap-2.5 shrink-0">
            {/* Watchlist Button */}
            <button
              onClick={() => setActiveTab('watchlist')}
              id="watchlist-trigger-btn"
              title="Saved Watchlist & Calendar Reminders"
              className={`relative px-3.5 py-2 border transition-all flex items-center gap-2 text-xs font-black uppercase tracking-wider ${
                activeTab === 'watchlist'
                  ? 'bg-white text-black border-white'
                  : 'bg-black border-white/20 text-white/80 hover:text-white hover:border-white/40'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Watchlist</span>
              {watchlistCount > 0 && (
                <span className="bg-orange-500 text-black text-[10px] font-black w-4 h-4 flex items-center justify-center">
                  {watchlistCount}
                </span>
              )}
            </button>

            {/* Gemini AI Sports Assistant Button */}
            <button
              onClick={onOpenChat}
              id="gemini-ai-chat-btn"
              className="relative px-4 py-2 bg-orange-600 hover:bg-orange-500 text-black font-black text-xs uppercase tracking-wider border border-orange-400/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2 cursor-pointer shadow-lg shadow-orange-600/20"
            >
              <Sparkles className="w-3.5 h-3.5 fill-black text-black animate-pulse" />
              <span>Ask AI Hub</span>
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-white/70 hover:text-white bg-black border border-white/20"
              id="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>

        {/* Mobile Search Bar */}
        <div className="md:hidden pb-3 pt-1">
          <div className="relative w-full">
            <Search className="w-4 h-4 text-white/40 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tournaments, sports, venues..."
              className="w-full bg-white/[0.04] text-sm text-white placeholder-white/40 pl-9 pr-4 py-2 border border-white/15 focus:border-orange-500 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-black border-b border-white/10 px-4 py-4 space-y-2 animate-fadeIn">
          <button
            onClick={() => { setActiveTab('events'); setMobileMenuOpen(false); }}
            className={`w-full flex items-center gap-3 px-3.5 py-3 text-left text-xs font-black uppercase tracking-wider ${
              activeTab === 'events' ? 'bg-white text-black' : 'text-white/70 hover:bg-white/10'
            }`}
          >
            <Trophy className="w-4 h-4 text-orange-500" />
            Major Events Hub
          </button>
          <button
            onClick={() => { setActiveTab('olympic2036'); setMobileMenuOpen(false); }}
            className={`w-full flex items-center gap-3 px-3.5 py-3 text-left text-xs font-black uppercase tracking-wider ${
              activeTab === 'olympic2036' ? 'bg-orange-500 text-black font-black' : 'text-orange-400 hover:bg-white/10'
            }`}
          >
            <Flame className="w-4 h-4 text-orange-500" />
            India 2036 Olympic Bid
          </button>
          <button
            onClick={() => { setActiveTab('calendar'); setMobileMenuOpen(false); }}
            className={`w-full flex items-center gap-3 px-3.5 py-3 text-left text-xs font-black uppercase tracking-wider ${
              activeTab === 'calendar' ? 'bg-white text-black' : 'text-white/70 hover:bg-white/10'
            }`}
          >
            <Calendar className="w-4 h-4 text-orange-400" />
            Timeline & Calendar
          </button>
          <button
            onClick={() => { setActiveTab('venues'); setMobileMenuOpen(false); }}
            className={`w-full flex items-center gap-3 px-3.5 py-3 text-left text-xs font-black uppercase tracking-wider ${
              activeTab === 'venues' ? 'bg-white text-black' : 'text-white/70 hover:bg-white/10'
            }`}
          >
            <Landmark className="w-4 h-4 text-orange-400" />
            Top Indian Stadiums
          </button>
          <button
            onClick={() => { setActiveTab('watchlist'); setMobileMenuOpen(false); }}
            className={`w-full flex items-center gap-3 px-3.5 py-3 text-left text-xs font-black uppercase tracking-wider ${
              activeTab === 'watchlist' ? 'bg-white text-black' : 'text-white/70 hover:bg-white/10'
            }`}
          >
            <Bookmark className="w-4 h-4 text-orange-400" />
            My Watchlist ({watchlistCount})
          </button>
        </div>
      )}
    </header>
  );
};
