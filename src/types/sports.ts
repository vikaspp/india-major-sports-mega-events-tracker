export type EventCategory =
  | 'all'
  | 'olympics-multi-sport'
  | 'cricket'
  | 'hockey'
  | 'badminton'
  | 'football'
  | 'kabaddi-indigenous'
  | 'athletics-marathon'
  | 'chess'
  | 'motorsport';

export type EventStatus =
  | 'upcoming'
  | 'active'
  | 'qualifying'
  | 'bidding'
  | 'concluded';

export type LocationType = 'in-india' | 'global-india-contingent';

export interface IndianStarContender {
  name: string;
  sport: string;
  discipline?: string;
  achievements: string;
  avatarUrl?: string;
}

export interface SportsVenue {
  id: string;
  name: string;
  city: string;
  state: string;
  capacity: string;
  sports: string[];
  description: string;
  image?: string;
  keyEventsHosted?: string[];
}

export interface MajorSportsEvent {
  id: string;
  title: string;
  subtitle: string;
  category: EventCategory;
  edition?: string;
  status: EventStatus;
  locationType: LocationType;
  hostCity: string;
  hostCountry: string;
  venueName: string;
  startDate: string; // ISO format or YYYY-MM-DD
  endDate: string;
  year: number;
  featured?: boolean;
  heroTag?: string;
  description: string;
  highlights: string[];
  participatingNationsOrTeams: string;
  sportsDisciplines: string[];
  indianProspectsOrContingent: string;
  keyIndianStars: IndianStarContender[];
  broadcastChannels: string[];
  ticketingInfo: {
    portalName: string;
    expectedPriceRange: string;
    bookingStatus: 'Open' | 'Announcing Soon' | 'Lottery Phase' | 'Free Entry / Live Broadcast';
    bookingLink?: string;
  };
  historicSignificance?: string;
  qualificationPathway?: string;
  scheduleHighlights?: {
    date: string;
    event: string;
    timeIST?: string;
  }[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: string;
  suggestedFollowUps?: string[];
}

export interface OlympicBidCluster {
  name: string;
  location: string;
  capacity: string;
  sports: string[];
  status: 'Ready' | 'Under Construction' | 'Master Plan Approved';
  description: string;
}

export type BulletinType = 'CRITICAL' | 'TICKETING' | 'SQUAD' | 'IOC BID' | 'SCHEDULE' | 'BROADCAST';

export interface LiveBulletin {
  id: string;
  eventId?: string;
  eventTitle?: string;
  headline: string;
  details: string;
  timestamp: string;
  type: BulletinType;
  badge: string;
  isNew?: boolean;
}

export interface LiveSyncState {
  lastUpdated: string;
  isSyncing: boolean;
  autoUpdateEnabled: boolean;
  intervalSeconds: number;
  nextSyncInSeconds: number;
  totalSyncedCount: number;
}
