import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  Flame, 
  Trophy, 
  MapPin, 
  Building, 
  Calendar, 
  CheckCircle2, 
  Sparkles, 
  Heart, 
  Users, 
  Layers, 
  ShieldCheck, 
  Globe2,
  Share2,
  Compass,
  Zap,
  Target
} from 'lucide-react';
import { OLYMPIC_2036_CLUSTERS } from '../data/sportsEvents';

interface OlympicBid2036Props {
  onOpenChatWithQuery: (query: string) => void;
}

export const OlympicBid2036: React.FC<OlympicBid2036Props> = ({ onOpenChatWithQuery }) => {
  const [pledgeCount, setPledgeCount] = useState<number>(() => {
    const saved = localStorage.getItem('india_2036_pledge_count');
    return saved ? parseInt(saved, 10) : 142857;
  });
  const [hasPledged, setHasPledged] = useState<boolean>(() => {
    return localStorage.getItem('india_2036_user_pledged') === 'true';
  });
  const [selectedClusterIndex, setSelectedClusterIndex] = useState<number>(0);

  const handlePledgeSupport = () => {
    if (hasPledged) return;

    // Trigger confetti celebration
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#f59e0b', '#10b981', '#3b82f6', '#ec4899', '#ffffff']
      });
    } catch (e) {
      // safe fallback
    }

    const newCount = pledgeCount + 1;
    setPledgeCount(newCount);
    setHasPledged(true);
    localStorage.setItem('india_2036_pledge_count', newCount.toString());
    localStorage.setItem('india_2036_user_pledged', 'true');
  };

  const activeCluster = OLYMPIC_2036_CLUSTERS[selectedClusterIndex];

  const milestones = [
    {
      year: 'Oct 2024',
      title: 'Formal Letter of Intent Submitted',
      desc: 'Indian Olympic Association (IOA) officially submitted the Letter of Intent to the IOC Future Host Commission.',
      completed: true,
    },
    {
      year: '2025 - 2026',
      title: 'Continuous Dialogue Phase',
      desc: 'Joint technical working groups review Ahmedabad infrastructure, sustainability models, and athlete transport master plans.',
      completed: true,
    },
    {
      year: '2027 - 2028',
      title: 'Targeted Dialogue & IOC Session Presentation',
      desc: 'India presents the comprehensive Gujrat Master Plan to the IOC Executive Board for formal candidate designation.',
      completed: false,
    },
    {
      year: '2029 - 2030',
      title: 'IOC Host City Election & Bid Vote',
      desc: 'Final vote by IOC members to award the hosting rights for the XXXVI Olympic and Paralympic Games 2036.',
      completed: false,
    },
    {
      year: 'Oct 2030',
      title: 'Centenary Commonwealth Games (Ahmedabad)',
      desc: 'Ahmedabad hosts 74 nations across 15+ sports at the Sardar Patel Enclave, serving as the master operational test event for 2036.',
      completed: false,
    },
    {
      year: '2036',
      title: 'Grand Opening Ceremony in Ahmedabad',
      desc: 'Lighting of the Olympic Flame at the 132,000-seater Narendra Modi Stadium before 10,500 athletes and billions of global viewers.',
      completed: false,
    },
  ];

  const proposedIndigenousSports = [
    { name: 'Cricket (T20)', reason: 'Follows LA28 & Brisbane 2032 inclusion; guaranteed billion+ fan engagement.' },
    { name: 'Kabaddi', reason: 'Ancient Indian contact sport with massive global league viewership and Asian Games presence.' },
    { name: 'Kho Kho', reason: 'High-speed indigenous tag sport rapidly expanding across Asia, Europe, and Africa.' },
    { name: 'Yogasana (Olympic Demonstration)', reason: 'India\'s timeless gift of wellness and mindful athletics to humanity.' },
    { name: 'Chess', reason: 'Ancient Indian origin (Chaturanga), dominated today by India\'s young Grandmasters.' }
  ];

  return (
    <div className="space-y-8 animate-fadeIn text-white">
      
      {/* Top Hero Showcase */}
      <div className="relative overflow-hidden bg-black border border-white/10 p-6 sm:p-10 shadow-2xl">
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-8 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 text-[10px] font-black uppercase tracking-widest bg-orange-500 text-black">
              <Flame className="w-4 h-4 fill-black text-black animate-pulse" />
              <span>OFFICIAL OLYMPIC QUEST • 2036</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tighter text-white leading-[0.92]">
              INDIA'S HISTORIC BID FOR THE <span className="text-orange-500">2036 OLYMPICS</span>
            </h2>

            <p className="text-white/70 text-sm sm:text-base leading-relaxed font-medium">
              India has entered into formal dialogue with the International Olympic Committee (IOC) to host the XXXVI Olympiad in Ahmedabad and Gandhinagar (Gujarat). Anchored by the 236-acre <strong>Sardar Vallabhbhai Patel Sports Enclave</strong> and the world's largest stadium, the bid presents a sustainable, carbon-neutral celebration of sport.
            </p>

            {/* Pledge Card */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={handlePledgeSupport}
                disabled={hasPledged}
                className={`px-6 py-3 font-black text-xs uppercase tracking-wider transition-all flex items-center gap-2.5 cursor-pointer shadow-lg ${
                  hasPledged
                    ? 'bg-white text-black border border-white'
                    : 'bg-orange-600 hover:bg-orange-500 text-black shadow-orange-600/20 hover:scale-[1.02] active:scale-[0.98]'
                }`}
              >
                <Heart className={`w-4 h-4 ${hasPledged ? 'fill-black text-black' : 'fill-black text-black'}`} />
                <span>{hasPledged ? '✓ PLEDGE RECORDED' : 'PLEDGE FAN SUPPORT FOR INDIA 2036'}</span>
              </button>

              <div className="flex items-center gap-2 bg-white/[0.04] px-4 py-2.5 border border-white/10 text-xs font-mono">
                <Users className="w-4 h-4 text-orange-400" />
                <span className="font-bold text-white text-sm">{pledgeCount.toLocaleString()}</span>
                <span className="text-white/40 uppercase text-[10px] tracking-wider font-sans font-black">PLEDGED CITIZENS</span>
              </div>
            </div>
          </div>

          {/* Right Highlights Panel */}
          <div className="lg:col-span-4 bg-white/[0.02] p-5 border border-white/10 space-y-4">
            <h3 className="text-xs uppercase font-black tracking-widest text-orange-500 flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-orange-500" />
              BID QUICK FACTS
            </h3>

            <div className="space-y-2.5 text-xs">
              <div className="bg-black p-3 border border-white/10">
                <span className="text-white/40 block text-[9px] uppercase font-black tracking-widest">HOST REGION</span>
                <strong className="text-white font-bold uppercase text-xs">Ahmedabad - Gandhinagar Twin Cities, Gujarat</strong>
              </div>

              <div className="bg-black p-3 border border-white/10">
                <span className="text-white/40 block text-[9px] uppercase font-black tracking-widest">MAIN CEREMONIES VENUE</span>
                <strong className="text-white font-bold uppercase text-xs">Narendra Modi Stadium (132,000 Capacity)</strong>
              </div>

              <div className="bg-black p-3 border border-white/10">
                <span className="text-white/40 block text-[9px] uppercase font-black tracking-widest">OLYMPIC VILLAGE</span>
                <strong className="text-white font-bold uppercase text-xs">15,000+ Athletes in Gandhinagar Eco-Zone</strong>
              </div>

              <div className="bg-black p-3 border border-white/10">
                <span className="text-white/40 block text-[9px] uppercase font-black tracking-widest">TRANSIT BACKBONE</span>
                <strong className="text-white font-bold uppercase text-xs">High Speed Bullet Train + Metro Line 2</strong>
              </div>
            </div>

            <button
              onClick={() => onOpenChatWithQuery('Explain the key details, budget, venues, and international competitors for India\'s 2036 Olympic bid.')}
              className="w-full py-2.5 bg-black hover:bg-white/10 text-orange-400 border border-orange-500/40 text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-orange-400" />
              <span>ASK AI ABOUT 2036 BID</span>
            </button>
          </div>

        </div>
      </div>

      {/* 6 Olympic Clusters Blueprint */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-black uppercase tracking-tight text-white flex items-center gap-2">
              <Building className="w-5 h-5 text-orange-500" />
              AHMEDABAD & GUJARAT VENUE CLUSTERS
            </h3>
            <p className="text-xs text-white/50 font-medium">
              Explore the 6 planned high-performance sports hubs across the twin cities.
            </p>
          </div>
        </div>

        {/* Cluster Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {OLYMPIC_2036_CLUSTERS.map((cluster, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedClusterIndex(idx)}
              className={`px-4 py-2.5 text-xs font-black uppercase tracking-wider transition-all whitespace-nowrap flex items-center gap-2 cursor-pointer ${
                selectedClusterIndex === idx
                  ? 'bg-white text-black border border-white'
                  : 'bg-black text-white/70 border border-white/15 hover:bg-white/10 hover:text-white'
              }`}
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>{cluster.name.split(' ')[0]} {cluster.name.split(' ')[1] || ''}</span>
            </button>
          ))}
        </div>

        {/* Active Cluster Card */}
        <div className="bg-black border border-white/10 p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/10">
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-orange-500 block">
                CLUSTER #{selectedClusterIndex + 1}
              </span>
              <h4 className="text-2xl font-black uppercase tracking-tight text-white">
                {activeCluster.name}
              </h4>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs px-3 py-1 bg-white/[0.04] text-white/80 border border-white/10 font-mono">
                📍 {activeCluster.location}
              </span>
              <span className="text-xs px-3 py-1 bg-orange-500/10 text-orange-400 border border-orange-500/30 font-black uppercase text-[10px] tracking-wider">
                {activeCluster.status}
              </span>
            </div>
          </div>

          <p className="text-sm text-white/70 leading-relaxed font-medium">
            {activeCluster.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="bg-white/[0.02] p-4 border border-white/10">
              <span className="text-[10px] text-white/40 block uppercase font-black tracking-widest">SPECTATOR CAPACITY</span>
              <span className="font-mono font-bold text-white text-sm">{activeCluster.capacity}</span>
            </div>

            <div className="bg-white/[0.02] p-4 border border-white/10">
              <span className="text-[10px] text-white/40 block uppercase font-black tracking-widest">PROPOSED DISCIPLINES</span>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {activeCluster.sports.map((sp, i) => (
                  <span key={i} className="text-xs font-mono font-medium bg-black text-orange-400 px-2 py-1 border border-orange-500/20 uppercase">
                    {sp}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Proposed Indigenous Sports */}
      <div className="space-y-4">
        <h3 className="text-xl font-black uppercase tracking-tight text-white flex items-center gap-2">
          <Target className="w-5 h-5 text-orange-500" />
          PROPOSED INDIAN SPORTS FOR 2036 PROGRAM
        </h3>
        <p className="text-xs text-white/50 font-medium">
          Under IOC Olympic Agenda 2020+5, host nations can propose cultural and regional sports to the Olympic roster.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {proposedIndigenousSports.map((sport, idx) => (
            <div key={idx} className="bg-black p-4 border border-white/10 space-y-2 hover:border-white/20 transition-colors">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 bg-orange-500 text-black font-black flex items-center justify-center text-xs">
                  {idx + 1}
                </span>
                <h4 className="font-black uppercase tracking-tight text-white text-sm">{sport.name}</h4>
              </div>
              <p className="text-xs text-white/60 leading-relaxed font-medium pl-8">
                {sport.reason}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Timeline Roadmap to 2036 */}
      <div className="space-y-4">
        <h3 className="text-xl font-black uppercase tracking-tight text-white flex items-center gap-2">
          <Calendar className="w-5 h-5 text-orange-400" />
          ROADMAP TO 2036: IOC SELECTION MILESTONES
        </h3>

        <div className="space-y-3">
          {milestones.map((m, idx) => (
            <div 
              key={idx} 
              className={`p-4 border flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs ${
                m.completed
                  ? 'bg-white/[0.03] border-white/20'
                  : 'bg-black border-white/10'
              }`}
            >
              <div className="flex items-start gap-3">
                <span className={`px-3 py-1 font-mono font-bold shrink-0 ${
                  m.completed ? 'bg-orange-500 text-black font-black' : 'bg-white/10 text-white/60'
                }`}>
                  {m.year}
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-black uppercase tracking-tight text-white text-sm">{m.title}</h4>
                    {m.completed && (
                      <span className="text-[9px] bg-white text-black px-1.5 py-0.5 font-black uppercase tracking-wider">
                        COMPLETED
                      </span>
                    )}
                  </div>
                  <p className="text-white/60 mt-1 font-medium">{m.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
