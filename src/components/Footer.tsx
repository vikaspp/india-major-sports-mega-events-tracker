import React from 'react';
import { Flame, Trophy, ExternalLink, ShieldCheck, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  const federations = [
    { name: 'Indian Olympic Association (IOA)', url: 'https://olympic.ind.in' },
    { name: 'BCCI (Cricket)', url: 'https://bcci.tv' },
    { name: 'Hockey India', url: 'https://hockeyindia.org' },
    { name: 'Badminton Association of India (BAI)', url: 'https://badmintonindia.org' },
    { name: 'All India Football Federation (AIFF)', url: 'https://the-aiff.com' },
    { name: 'Athletics Federation of India (AFI)', url: 'https://indianathletics.in' },
    { name: 'International Olympic Committee (IOC)', url: 'https://olympics.com' }
  ];

  return (
    <footer className="mt-16 bg-black border-t border-white/10 text-white/60 text-xs py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Col 1: About */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-orange-500 flex items-center justify-center">
                <Flame className="w-5 h-5 text-black" />
              </div>
              <span className="font-black text-lg text-white tracking-tight uppercase">
                BHARAT<span className="text-orange-500">SPORTS</span> TRACKER
              </span>
            </div>
            <p className="text-white/60 leading-relaxed text-xs max-w-md font-medium">
              India's comprehensive sports destination tracking major national tournaments, global mega games (Olympics, Commonwealth Games, Asian Games), and India's official 2036 Olympic host bid with real-time Gemini AI insights.
            </p>
            <div className="flex items-center gap-2 pt-2 text-[11px] font-mono text-white/50">
              <span className="inline-block w-2 h-2 bg-orange-500"></span>
              <span className="uppercase">UPDATED FOR 2025 - 2036 SPORTS CALENDAR CYCLES</span>
            </div>
          </div>

          {/* Col 2: Major Sports Portals */}
          <div className="space-y-3">
            <h4 className="font-black text-white text-xs uppercase tracking-widest">
              FEDERATIONS
            </h4>
            <ul className="space-y-2 text-xs">
              {federations.slice(0, 4).map((fed, i) => (
                <li key={i}>
                  <a
                    href={fed.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-orange-400 transition-colors flex items-center gap-1 text-white/80 font-medium"
                  >
                    <span>{fed.name}</span>
                    <ExternalLink className="w-2.5 h-2.5 text-white/40" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Quick Mega Events Links */}
          <div className="space-y-3">
            <h4 className="font-black text-white text-xs uppercase tracking-widest">
              MEGA EVENTS
            </h4>
            <ul className="space-y-2 text-xs text-white/80 font-medium">
              <li>🇮🇳 India 2036 Olympic Bid (Ahmedabad)</li>
              <li>🏏 ICC Men's T20 World Cup 2026</li>
              <li>🇯🇵 Aichi-Nagoya 2026 Asian Games</li>
              <li>🇬🇧 Glasgow 2026 Commonwealth Games</li>
              <li>🇺🇸 Los Angeles 2028 Olympics</li>
              <li>🏑 FIH Hockey Pro League (Odisha)</li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-white/50 font-mono">
          <p>© {new Date().getFullYear()} BHARATSPORTS TRACKER. CRAFTED FOR INDIAN & GLOBAL SPORTS FANS.</p>
          <div className="flex items-center gap-4 uppercase font-bold">
            <span>POWERED BY GOOGLE GEMINI 3.7 FLASH</span>
            <span>•</span>
            <span className="flex items-center gap-1 text-orange-400">
              <ShieldCheck className="w-3.5 h-3.5 text-orange-500" /> OFFICIAL DATA SOURCED
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
};
