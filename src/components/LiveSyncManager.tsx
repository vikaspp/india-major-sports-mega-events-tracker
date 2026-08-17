import React, { useState, useEffect } from 'react';
import { 
  Radio, 
  RotateCw, 
  Sparkles, 
  Bell, 
  CheckCircle2, 
  Clock, 
  Sliders, 
  Flame, 
  ExternalLink,
  ChevronDown,
  ChevronUp,
  X,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { LiveBulletin, LiveSyncState } from '../types/sports';

interface LiveSyncManagerProps {
  bulletins: LiveBulletin[];
  syncState: LiveSyncState;
  onToggleAutoSync: () => void;
  onChangeInterval: (seconds: number) => void;
  onManualSync: () => Promise<void>;
  onSelectBulletinEvent?: (eventId: string) => void;
}

export const LiveSyncManager: React.FC<LiveSyncManagerProps> = ({
  bulletins,
  syncState,
  onToggleAutoSync,
  onChangeInterval,
  onManualSync,
  onSelectBulletinEvent,
}) => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [justSyncedToast, setJustSyncedToast] = useState(false);

  const handleManualSyncClick = async () => {
    await onManualSync();
    setJustSyncedToast(true);
    setTimeout(() => setJustSyncedToast(false), 3000);
  };

  const getBadgeClass = (type: string) => {
    switch (type) {
      case 'CRITICAL':
        return 'bg-rose-500/15 text-rose-400 border-rose-500/30';
      case 'TICKETING':
        return 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30';
      case 'SQUAD':
        return 'bg-blue-500/15 text-blue-400 border-blue-500/30';
      case 'IOC BID':
        return 'bg-orange-500/15 text-orange-400 border-orange-500/30';
      case 'SCHEDULE':
        return 'bg-amber-500/15 text-amber-400 border-amber-500/30';
      default:
        return 'bg-white/10 text-white/80 border-white/20';
    }
  };

  return (
    <div className="w-full bg-black/90 border border-white/15 my-4 overflow-hidden">
      {/* Top Banner Bar */}
      <div className="p-3.5 sm:p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs">
        
        {/* Left: Live Status Pulse & Timestamp */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-2 bg-white/[0.04] px-2.5 py-1 border border-white/10">
            <span className="relative flex h-2.5 w-2.5">
              {syncState.autoUpdateEnabled ? (
                <>
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </>
              ) : (
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white/30"></span>
              )}
            </span>
            <span className="font-black uppercase tracking-wider text-[11px] text-white">
              {syncState.autoUpdateEnabled ? 'LIVE AUTO-SYNC: ACTIVE' : 'AUTO-SYNC: PAUSED'}
            </span>
          </div>

          <div className="flex items-center gap-2 font-mono text-[11px] text-white/60">
            <span>Last Synced: <strong className="text-white font-bold">{syncState.lastUpdated || 'Just now'}</strong></span>
            {syncState.autoUpdateEnabled && (
              <span className="text-orange-400 bg-orange-500/10 px-2 py-0.5 border border-orange-500/20 font-bold">
                Next in {syncState.nextSyncInSeconds}s
              </span>
            )}
          </div>
        </div>

        {/* Right: Controls & Bulletin Feed Trigger */}
        <div className="flex items-center gap-2 w-full md:w-auto justify-between md:justify-end">
          
          {/* Quick Bulletins Badge Button */}
          <button
            onClick={() => setIsDrawerOpen(!isDrawerOpen)}
            className="px-3 py-1.5 bg-white/[0.04] hover:bg-white/10 text-white font-black uppercase text-[11px] tracking-wider border border-white/15 transition-colors flex items-center gap-1.5 cursor-pointer"
            id="bulletins-feed-toggle-btn"
          >
            <Bell className="w-3.5 h-3.5 text-orange-500" />
            <span>Live Alerts ({bulletins.length})</span>
            {isDrawerOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>

          {/* Settings Toggle */}
          <button
            onClick={() => setShowSettings(!showSettings)}
            title="Configure Auto-Update Frequency"
            className="p-1.5 bg-white/[0.04] hover:bg-white/10 text-white/70 hover:text-white border border-white/15 transition-colors cursor-pointer"
          >
            <Sliders className="w-3.5 h-3.5" />
          </button>

          {/* Sync Now Button */}
          <button
            onClick={handleManualSyncClick}
            disabled={syncState.isSyncing}
            className="px-3.5 py-1.5 bg-orange-600 hover:bg-orange-500 text-black font-black uppercase text-[11px] tracking-wider border border-orange-400/40 disabled:opacity-50 transition-all flex items-center gap-1.5 cursor-pointer"
            id="manual-sync-now-btn"
          >
            <RotateCw className={`w-3.5 h-3.5 ${syncState.isSyncing ? 'animate-spin' : ''}`} />
            <span>{syncState.isSyncing ? 'SYNCING...' : 'SYNC NOW'}</span>
          </button>
        </div>
      </div>

      {/* Sync Success Toast */}
      {justSyncedToast && (
        <div className="bg-emerald-500/10 border-t border-emerald-500/30 px-4 py-2 text-xs text-emerald-400 font-mono font-bold flex items-center justify-between animate-fadeIn">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Successfully updated real-time sports feed across 14 mega tournaments and official portals.</span>
          </div>
          <span className="text-[10px] text-emerald-300">100% IN SYNC</span>
        </div>
      )}

      {/* Auto-Sync Configuration Drawer */}
      {showSettings && (
        <div className="p-4 bg-white/[0.02] border-t border-white/10 space-y-3 text-xs animate-fadeIn">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h4 className="font-black text-white uppercase tracking-wider text-xs">
                Auto-Update Data Preferences
              </h4>
              <p className="text-white/60 text-[11px] mt-0.5">
                Automatically retrieve latest ticketing status, schedule changes, and Indian athlete camp reports.
              </p>
            </div>

            <div className="flex items-center gap-3">
              {/* Toggle Switch */}
              <button
                onClick={onToggleAutoSync}
                className={`px-3 py-1.5 font-black uppercase tracking-wider text-[10px] transition-colors border ${
                  syncState.autoUpdateEnabled
                    ? 'bg-emerald-500 text-black border-emerald-500'
                    : 'bg-white/10 text-white/70 border-white/20'
                }`}
              >
                {syncState.autoUpdateEnabled ? 'AUTO-SYNC ON' : 'AUTO-SYNC OFF'}
              </button>

              {/* Interval Buttons */}
              <div className="flex items-center gap-1 bg-black p-1 border border-white/15">
                <span className="text-[10px] text-white/40 uppercase font-black px-1.5">INTERVAL:</span>
                {[15, 30, 60, 120].map((sec) => (
                  <button
                    key={sec}
                    onClick={() => onChangeInterval(sec)}
                    className={`px-2 py-0.5 text-[10px] font-mono font-bold transition-all ${
                      syncState.intervalSeconds === sec
                        ? 'bg-orange-500 text-black'
                        : 'text-white/60 hover:text-white'
                    }`}
                  >
                    {sec}s
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Expandable Live Bulletins Feed */}
      {isDrawerOpen && (
        <div className="p-4 bg-black border-t border-white/10 space-y-3 animate-fadeIn">
          <div className="flex items-center justify-between pb-2 border-b border-white/10">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-orange-500" />
              <span className="font-black uppercase tracking-widest text-xs text-white">
                REAL-TIME SPORTS BULLETINS & SQUAD UPDATES
              </span>
            </div>
            <span className="text-[10px] font-mono text-white/40">
              STREAMING LIVE
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {bulletins.map((bulletin) => (
              <div
                key={bulletin.id}
                onClick={() => bulletin.eventId && onSelectBulletinEvent?.(bulletin.eventId)}
                className={`p-3.5 bg-white/[0.02] hover:bg-white/[0.05] border border-white/10 hover:border-orange-500/40 transition-all cursor-pointer space-y-2 flex flex-col justify-between ${
                  bulletin.isNew ? 'ring-1 ring-orange-500' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-0.5 border ${getBadgeClass(bulletin.type)}`}>
                      {bulletin.badge}
                    </span>
                    <span className="text-[10px] font-mono text-white/50 flex items-center gap-1">
                      <Clock className="w-3 h-3 text-white/40" />
                      {bulletin.timestamp}
                    </span>
                  </div>

                  <h5 className="font-black text-white uppercase tracking-tight text-xs leading-snug">
                    {bulletin.headline}
                  </h5>
                  <p className="text-[11px] text-white/60 mt-1 line-clamp-2 leading-relaxed">
                    {bulletin.details}
                  </p>
                </div>

                {bulletin.eventTitle && (
                  <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[10px] text-orange-400 font-bold">
                    <span className="truncate">{bulletin.eventTitle}</span>
                    <span>→</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
