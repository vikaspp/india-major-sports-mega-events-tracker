import React from 'react';
import { 
  Landmark, 
  MapPin, 
  Users, 
  Trophy, 
  Sparkles, 
  ExternalLink,
  Flame,
  CheckCircle2
} from 'lucide-react';
import { INDIAN_SPORTS_VENUES } from '../data/venues';

interface VenuesDirectoryProps {
  onOpenChatWithQuery: (query: string) => void;
}

export const VenuesDirectory: React.FC<VenuesDirectoryProps> = ({ onOpenChatWithQuery }) => {
  return (
    <div className="space-y-6 animate-fadeIn text-white">
      
      {/* Directory Header */}
      <div className="bg-black p-6 sm:p-8 border border-white/10 space-y-2">
        <div className="flex items-center gap-2">
          <Landmark className="w-6 h-6 text-orange-500" />
          <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-white">
            WORLD-CLASS STADIUMS & VENUES
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-white/60 max-w-3xl leading-relaxed font-medium">
          From the world's largest cricket stadium in Ahmedabad to the Guinness World Record all-seater hockey cathedral in Rourkela and high-performance Olympic centers in Bhubaneswar, explore the iconic venues hosting India's major sports events.
        </p>
      </div>

      {/* Venues Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {INDIAN_SPORTS_VENUES.map((venue) => (
          <div 
            key={venue.id}
            className="bg-black border border-white/10 hover:border-white/25 p-6 transition-all flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              
              {/* Venue Name & Location */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-[10px] font-black uppercase tracking-widest px-2.5 py-1 bg-orange-500/10 text-orange-400 border border-orange-500/30 flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {venue.city}, {venue.state}
                  </span>

                  <span className="text-xs text-white/50 font-mono flex items-center gap-1 font-bold">
                    <Users className="w-3.5 h-3.5 text-orange-500" />
                    {venue.capacity.split('(')[0].toUpperCase()}
                  </span>
                </div>

                <h3 className="text-xl font-black uppercase tracking-tight text-white">
                  {venue.name}
                </h3>
              </div>

              {/* Description */}
              <p className="text-xs text-white/70 leading-relaxed font-medium">
                {venue.description}
              </p>

              {/* Sports Hosted */}
              <div>
                <span className="text-[9px] font-black uppercase tracking-widest text-white/40 block mb-1.5">
                  SPORTS DISCIPLINES:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {venue.sports.map((s, i) => (
                    <span key={i} className="text-xs font-mono bg-white/[0.04] text-white/80 px-2.5 py-0.5 border border-white/10 uppercase font-medium">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Key Events Hosted */}
              {venue.keyEventsHosted && (
                <div className="bg-white/[0.02] p-3.5 border border-white/10">
                  <span className="text-[9px] font-black uppercase tracking-widest text-orange-500 flex items-center gap-1 mb-2">
                    <Trophy className="w-3 h-3 text-orange-500" />
                    MAJOR TOURNAMENTS HOSTED:
                  </span>
                  <ul className="space-y-1.5 text-xs text-white/80">
                    {venue.keyEventsHosted.map((ev, i) => (
                      <li key={i} className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3 h-3 text-orange-500 shrink-0" />
                        <span className="font-medium">{ev}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

            </div>

            {/* Bottom Actions */}
            <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs">
              <span className="text-white/40 font-mono text-[11px] uppercase font-bold">📍 {venue.city}</span>
              <button
                onClick={() => onOpenChatWithQuery(`Tell me how to reach ${venue.name} in ${venue.city}, nearby hotels, seating layout, and upcoming match details.`)}
                className="text-orange-400 hover:text-orange-300 font-black uppercase text-xs tracking-wider flex items-center gap-1 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-orange-500" />
                <span>VENUE & TRAVEL GUIDE</span>
              </button>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
