import { MajorSportsEvent } from '../types/sports';

export const MAJOR_SPORTS_EVENTS: MajorSportsEvent[] = [
  {
    id: 'olympics-2036-india-bid',
    title: 'India 2036 Summer Olympic & Paralympic Games (Official Host Bid)',
    subtitle: 'India\'s Landmark Quest to Host the World\'s Greatest Sporting Spectacle in Ahmedabad',
    category: 'olympics-multi-sport',
    edition: 'XXXVI Olympiad',
    status: 'bidding',
    locationType: 'in-india',
    hostCity: 'Ahmedabad & Gandhinagar (Gujarat)',
    hostCountry: 'India',
    venueName: 'Sardar Vallabhbhai Patel Sports Enclave & Narendra Modi Stadium Complex',
    startDate: '2036-07-25',
    endDate: '2036-08-10',
    year: 2036,
    featured: true,
    heroTag: 'Historic National Mission',
    description: 'India submitted its formal Letter of Intent to the International Olympic Committee (IOC) Future Host Commission to host the 2036 Summer Olympic and Paralympic Games. Centered around Ahmedabad\'s mega 236-acre Sardar Vallabhbhai Patel Sports Enclave, the proposed games will feature world-class infrastructure and showcase traditional Indian sports on the global stage.',
    highlights: [
      'Formal Letter of Intent submitted by Indian Olympic Association (IOA) to IOC in October 2024.',
      'Core venue: 236-acre Sardar Vallabhbhai Patel Sports Enclave alongside 132,000-seater Narendra Modi Stadium.',
      'Proposed inclusion of indigenous and high-popularity sports: Cricket (T20), Kabaddi, Kho Kho, and Yoga.',
      'Master plan includes Olympic Village for 15,000+ athletes, Aquatics Complex, 6 multi-sport indoor arenas, and high-speed Vande Bharat/Metro connectivity.'
    ],
    participatingNationsOrTeams: '200+ National Olympic Committees (NOCs) & 10,500+ Olympic Athletes',
    sportsDisciplines: ['Athletics', 'Aquatics', 'Cricket (T20)', 'Badminton', 'Shooting', 'Archery', 'Hockey', 'Kabaddi', 'Boxing', 'Wrestling', 'Table Tennis'],
    indianProspectsOrContingent: 'India as host nation will field its largest-ever contingent across all disciplines, backed by Mission Olympic Cell (MOC) & Target Olympic Podium Scheme (TOPS).',
    keyIndianStars: [
      {
        name: 'Neeraj Chopra',
        sport: 'Athletics (Javelin)',
        achievements: '2x Olympic Medalist (Gold Tokyo 2020, Silver Paris 2024), World Champion',
      },
      {
        name: 'Manu Bhaker',
        sport: 'Shooting (10m Pistol)',
        achievements: '2x Olympic Bronze Medalist Paris 2024, World Champion',
      },
      {
        name: 'Lakshya Sen',
        sport: 'Badminton',
        achievements: 'Commonwealth Gold, World Championship Medalist, Olympic 4th place',
      },
      {
        name: 'Gukesh D',
        sport: 'Chess Grandmaster',
        achievements: 'FIDE World Championship Contender, 45th Chess Olympiad Gold',
      }
    ],
    broadcastChannels: ['Doordarshan (DD Sports)', 'JioCinema', 'Sports18', 'Sony Sports Network'],
    ticketingInfo: {
      portalName: 'IOC Official Ticketing & IOA Host Portal',
      expectedPriceRange: '₹500 - ₹25,000 (Tiered Public Access)',
      bookingStatus: 'Lottery Phase',
    },
    historicSignificance: 'Would mark India\'s first-ever Olympic Games hosting, cementing India\'s position as a global sports superpower.',
    qualificationPathway: 'Host nation automatic qualification quotas across all team events and baseline individual quotas.',
    scheduleHighlights: [
      { date: '2024-2027', event: 'IOC Continuous & Targeted Dialogue with IOA' },
      { date: '2028-2030', event: 'IOC Host City Vote & Final Venue Allocation' },
      { date: '2036-07-25', event: 'Grand Opening Ceremony at Narendra Modi Stadium' }
    ]
  },
  {
    id: 'icc-t20-world-cup-2026',
    title: 'ICC Men\'s T20 World Cup 2026 (India & Sri Lanka Co-Hosts)',
    subtitle: 'Defending Champions India Host the 20-Nation T20 Global Showdown',
    category: 'cricket',
    edition: '10th Edition',
    status: 'upcoming',
    locationType: 'in-india',
    hostCity: 'Ahmedabad, Mumbai, Kolkata, Chennai, Bengaluru, Delhi & Sri Lanka',
    hostCountry: 'India & Sri Lanka',
    venueName: 'Narendra Modi Stadium, Wankhede Stadium, Eden Gardens, M.A. Chidambaram Stadium',
    startDate: '2026-02-08',
    endDate: '2026-03-15',
    year: 2026,
    featured: true,
    heroTag: 'Mega Cricket Carnival',
    description: 'The premier international T20 cricket championship returns to the sub-continent. India, the reigning 2024 champions, co-hosts with Sri Lanka. Featuring 20 nations across 55 high-voltage fixtures in India\'s most iconic cricket cathedrals culminating in a grand final in Ahmedabad.',
    highlights: [
      '20 Teams divided into 4 groups of 5, followed by Super 8s and Knockouts.',
      'India enters as defending champions following their 2024 Barbados triumph.',
      'Key venues in India: Narendra Modi Stadium (Ahmedabad), Wankhede (Mumbai), Eden Gardens (Kolkata), Chinnaswamy (Bengaluru), Chepauk (Chennai).',
      'Massive global viewership exceeding 1.5 billion fans.'
    ],
    participatingNationsOrTeams: '20 International Teams (India, Australia, England, South Africa, Pakistan, Sri Lanka, West Indies, New Zealand, USA, etc.)',
    sportsDisciplines: ['T20 International Cricket'],
    indianProspectsOrContingent: 'Team India (Ranked #1 T20I side) led by new-generation matchwinners aiming to defend their world crown on home soil.',
    keyIndianStars: [
      {
        name: 'Suryakumar Yadav',
        sport: 'Cricket',
        achievements: 'ICC Men\'s T20I Cricketer of the Year, India T20I Captain',
      },
      {
        name: 'Jasprit Bumrah',
        sport: 'Cricket',
        achievements: 'Player of the Tournament T20 World Cup 2024, World\'s #1 Fast Bowler',
      },
      {
        name: 'Hardik Pandya',
        sport: 'Cricket',
        achievements: 'Premier All-Rounder, T20 World Cup Champion',
      },
      {
        name: 'Yashasvi Jaiswal',
        sport: 'Cricket',
        achievements: 'Explosive opener with record-breaking international centuries',
      }
    ],
    broadcastChannels: ['Star Sports Network', 'Disney+ Hotstar', 'Doordarshan (DD Sports Free Dish)'],
    ticketingInfo: {
      portalName: 'BookMyShow & ICC Official Ticketing Portal',
      expectedPriceRange: '₹750 - ₹18,000 per match',
      bookingStatus: 'Announcing Soon',
    },
    historicSignificance: 'First time since 2016 that the Men\'s T20 World Cup is hosted on Indian soil.',
    qualificationPathway: 'Top 8 from 2024 T20 World Cup + Host nations (India, Sri Lanka) + ICC Rankings + Regional Qualifiers.',
    scheduleHighlights: [
      { date: '2026-02-08', event: 'Tournament Opening Match (India Group Opener)', timeIST: '19:00 IST' },
      { date: '2026-02-21', event: 'India vs Major Rival Group Stage Encounter', timeIST: '19:00 IST' },
      { date: '2026-03-11', event: 'Semi-Final 1 (Mumbai / Kolkata)', timeIST: '19:00 IST' },
      { date: '2026-03-15', event: 'Grand Final (Narendra Modi Stadium, Ahmedabad)', timeIST: '19:00 IST' }
    ]
  },
  {
    id: 'asian-games-2026-aichi-nagoya',
    title: 'Aichi-Nagoya 2026 Asian Games (20th Asiad)',
    subtitle: 'India Aims to Shatter Its 107-Medal Record in Japan\'s Premier Multi-Sport Event',
    category: 'olympics-multi-sport',
    edition: '20th Asian Games',
    status: 'upcoming',
    locationType: 'global-india-contingent',
    hostCity: 'Nagoya & Aichi Prefecture',
    hostCountry: 'Japan',
    venueName: 'Mizuho Athletic Stadium, Nippon Gaishi Hall & Venues across Aichi',
    startDate: '2026-09-19',
    endDate: '2026-10-04',
    year: 2026,
    featured: true,
    heroTag: 'Continental Games',
    description: 'Asia\'s premier multi-sport celebration will bring together over 12,000 athletes from 45 nations. Indian athletes, coming off their historic breakthrough at Hangzhou (107 medals: 28 Gold, 38 Silver, 41 Bronze), look to cross the 120-medal barrier across 40+ sporting disciplines.',
    highlights: [
      '45 Asian nations competing across 41 sports and 400+ medal events.',
      'India defending continental dominance in Kabaddi, Cricket, Hockey, Archery, Squash, and Track & Field.',
      'Critical qualifying pathway for Los Angeles 2028 Olympic Games in multiple disciplines.',
      'Features cutting-edge sports tech and esports medal events.'
    ],
    participatingNationsOrTeams: '45 Nations, 12,000+ Athletes (India, China, Japan, South Korea, Iran, Uzbekistan, etc.)',
    sportsDisciplines: ['Athletics', 'Hockey', 'Cricket', 'Shooting', 'Archery', 'Wrestling', 'Boxing', 'Badminton', 'Kabaddi', 'Squash', 'Chess', 'Table Tennis'],
    indianProspectsOrContingent: 'Indian contingent of 650+ elite athletes across athletics, hockey, archery, shooting, kabaddi, badminton, and squash.',
    keyIndianStars: [
      {
        name: 'Neeraj Chopra',
        sport: 'Athletics (Javelin)',
        achievements: '2x Asian Games Gold Medalist (2018, 2023)',
      },
      {
        name: 'Satwiksairaj Rankireddy & Chirag Shetty',
        sport: 'Badminton (Men\'s Doubles)',
        achievements: 'Reigning Asian Games Champions, World #1 Pair, Asian Champions',
      },
      {
        name: 'Jyothi Surekha Vennam',
        sport: 'Archery (Compound)',
        achievements: '3x Asian Games Gold Medalist, World Champion',
      },
      {
        name: 'Harmanpreet Singh',
        sport: 'Men\'s Hockey',
        achievements: 'Captain, Asian Games Gold (2023), 2x Olympic Bronze Medalist',
      }
    ],
    broadcastChannels: ['Sony Sports Network (Sony TEN 1, 2, 3, 5)', 'Sony LIV', 'DD Sports'],
    ticketingInfo: {
      portalName: 'Aichi-Nagoya 2026 Official Games Portal',
      expectedPriceRange: '¥2,000 - ¥15,000 (~₹1,200 - ₹9,000)',
      bookingStatus: 'Open',
    },
    historicSignificance: 'Key stepping stone for India\'s Olympic preparation towards LA 2028.',
    qualificationPathway: 'National selection trials conducted by IOA and respective National Sports Federations (NSFs).',
    scheduleHighlights: [
      { date: '2026-09-19', event: 'Opening Ceremony at Mizuho Athletic Stadium' },
      { date: '2026-09-22', event: 'Archery & Shooting Finals Day 1' },
      { date: '2026-09-28', event: 'Neeraj Chopra Men\'s Javelin Final' },
      { date: '2026-10-03', event: 'Men\'s & Women\'s Kabaddi & Hockey Gold Medal Matches' }
    ]
  },
  {
    id: 'commonwealth-games-2026-glasgow',
    title: 'Glasgow 2026 Commonwealth Games (23rd CWG)',
    subtitle: 'Scotland Hosts Lean, High-Octane Commonwealth Clash for Indian Champions',
    category: 'olympics-multi-sport',
    edition: '23rd Edition',
    status: 'upcoming',
    locationType: 'global-india-contingent',
    hostCity: 'Glasgow, Scotland',
    hostCountry: 'United Kingdom',
    venueName: 'Emirates Arena, Tollcross International Swimming Centre, Scotstoun Stadium',
    startDate: '2026-07-23',
    endDate: '2026-08-02',
    year: 2026,
    featured: false,
    heroTag: 'Commonwealth Glory',
    description: 'Glasgow hosts a streamlined, sustainable edition of the Commonwealth Games across 10 core sports. Indian powerhouses in athletics, boxing, weightlifting, swimming, track cycling, table tennis, and bowls prepare for high-intensity podium finishes.',
    highlights: [
      '10 Core Sports hosted within an 8-mile corridor across Glasgow\'s proven 2014 venues.',
      'Over 3,000 athletes from 74 Commonwealth nations and territories.',
      'Indian weightlifters, boxers, and track & field stars headline India\'s medal quest.',
      'Para-sports fully integrated into the official competition program.'
    ],
    participatingNationsOrTeams: '74 Commonwealth Nations & Territories',
    sportsDisciplines: ['Athletics & Para Athletics', 'Swimming & Para Swimming', 'Weightlifting & Para Powerlifting', 'Boxing', 'Table Tennis & Para TT', 'Gymnastics', 'Track Cycling', 'Netball', '3x3 Basketball', 'Bowls'],
    indianProspectsOrContingent: 'Indian contingent of 120+ athletes targeting dominance in weightlifting, boxing, table tennis, and athletics.',
    keyIndianStars: [
      {
        name: 'Mirabai Chanu',
        sport: 'Weightlifting (49kg)',
        achievements: '2x CWG Gold Medalist (2018, 2022), Olympic Silver Medalist',
      },
      {
        name: 'Sharath Kamal & Manika Batra',
        sport: 'Table Tennis',
        achievements: 'Multiple CWG Gold Medalists & Top 25 World Ranking',
      },
      {
        name: 'Nikhat Zareen',
        sport: 'Boxing (50kg)',
        achievements: 'CWG Gold Medalist, 2x World Boxing Champion',
      },
      {
        name: 'Avinash Sable',
        sport: 'Athletics (3000m Steeplechase)',
        achievements: 'CWG Silver Medalist, Asian Games Gold Medalist',
      }
    ],
    broadcastChannels: ['Sony Sports Network', 'Sony LIV', 'DD Sports'],
    ticketingInfo: {
      portalName: 'Glasgow 2026 Commonwealth Games Portal',
      expectedPriceRange: '£15 - £95 (~₹1,600 - ₹10,000)',
      bookingStatus: 'Announcing Soon',
    },
    historicSignificance: 'India\'s first major multi-sport outing of the 2026 international sports cycle.',
    qualificationPathway: 'CWG Federation quotas and national ranking benchmarks set by Athletics Federation of India and Indian Weightlifting Federation.',
    scheduleHighlights: [
      { date: '2026-07-23', event: 'Opening Ceremony at Emirates Arena' },
      { date: '2026-07-25', event: 'Weightlifting Women\'s 49kg (Mirabai Chanu)' },
      { date: '2026-07-30', event: 'Table Tennis Finals & Men\'s Steeplechase Final' },
      { date: '2026-08-02', event: 'Boxing Finals & Closing Ceremony' }
    ]
  },
  {
    id: 'commonwealth-games-2030-ahmedabad',
    title: 'Centenary Commonwealth Games 2030 (Ahmedabad, India)',
    subtitle: 'India Hosts Historic 100th Anniversary Centenary Games as Gateway to 2036 Olympics',
    category: 'olympics-multi-sport',
    edition: '24th Edition (Centenary Games)',
    status: 'upcoming',
    locationType: 'in-india',
    hostCity: 'Ahmedabad & Gandhinagar (Gujarat)',
    hostCountry: 'India',
    venueName: 'Sardar Vallabhbhai Patel Sports Enclave, Narendra Modi Stadium & Mahatma Mandir',
    startDate: '2030-10-04',
    endDate: '2030-10-15',
    year: 2030,
    featured: true,
    heroTag: 'Centenary Games Host',
    description: 'Ahmedabad, India hosts the historic 2030 Centenary Commonwealth Games, marking 100 years since the inaugural 1930 Games in Hamilton. Formally ratified by the Commonwealth Sport General Assembly representing 74 member nations, this landmark multi-sport spectacle serves as India\'s ultimate test and operational springboard for the 2036 Summer Olympics.',
    highlights: [
      'Official Centenary Edition: Celebrates 100 years of the Commonwealth Games (1930–2030).',
      'Unanimously ratified by 74 Commonwealth nations at the Commonwealth Sport General Assembly.',
      'Full deployment of Ahmedabad\'s 236-acre Sardar Vallabhbhai Patel Sports Enclave & Motera sports city.',
      'Expected 15-17 sports including Athletics, Swimming, Badminton, T20 Cricket, Shooting, Wrestling, Weightlifting, and Boxing.',
      'Serves as the decisive operational proof-of-concept milestone for Ahmedabad\'s 2036 Olympic Bid.'
    ],
    participatingNationsOrTeams: '74 Commonwealth Nations & Territories (5,000+ Elite Athletes & Officials)',
    sportsDisciplines: ['Athletics', 'Swimming & Aquatics', 'Badminton', 'T20 Cricket', 'Shooting', 'Weightlifting', 'Wrestling', 'Boxing', 'Table Tennis', 'Squash', 'Archery', '3x3 Basketball', 'Hockey'],
    indianProspectsOrContingent: 'India enters as host nation targeting a historic top-2 medal table finish, following up on New Delhi 2010 (101 medals) with elite medal contenders across all core disciplines.',
    keyIndianStars: [
      {
        name: 'Neeraj Chopra',
        sport: 'Athletics (Javelin)',
        achievements: '2x Olympic Medalist, World Champion, Commonwealth Gold Medalist',
      },
      {
        name: 'Manu Bhaker',
        sport: 'Shooting (10m & 25m Pistol)',
        achievements: '2x Olympic Bronze Medalist Paris 2024, Commonwealth Games Champion',
      },
      {
        name: 'Lakshya Sen',
        sport: 'Badminton (Men\'s Singles)',
        achievements: 'Reigning Commonwealth Games Champion, World Championship Medalist',
      },
      {
        name: 'Aman Sehrawat',
        sport: 'Wrestling (Freestyle 57kg)',
        achievements: 'Olympic Bronze Medalist, Asian Champion, World U23 Champion',
      }
    ],
    broadcastChannels: ['Doordarshan (DD Sports)', 'JioCinema', 'Sports18', 'Sony Sports Network'],
    ticketingInfo: {
      portalName: 'Commonwealth Sport India 2030 Official Ticketing',
      expectedPriceRange: '₹400 - ₹12,000 (Tiered Public & Student Access)',
      bookingStatus: 'Announcing Soon',
    },
    historicSignificance: 'Marks 100 years of the Commonwealth Games and India\'s 2nd time hosting since Delhi 2010, cementing Ahmedabad as a premier global sporting capital.',
    qualificationPathway: 'Host nation direct automatic qualification quotas across all team events and top Commonwealth ranking quotas for individual sports.',
    scheduleHighlights: [
      { date: '2025-11-26', event: 'Ahmedabad formally confirmed as 2030 Host by 74 Commonwealth Nations' },
      { date: '2028-2029', event: 'Sardar Patel Enclave Test Events & National Trials' },
      { date: '2030-10-04', event: 'Grand Centenary Opening Ceremony at Narendra Modi Stadium' },
      { date: '2030-10-15', event: 'Closing Ceremony & Handover at Ahmedabad' }
    ]
  },
  {
    id: 'fih-hockey-pro-league-india-2025-2026',
    title: 'FIH Men\'s & Women\'s Hockey Pro League (India Legs in Bhubaneswar & Rourkela)',
    subtitle: 'World\'s Best Hockey Nations Battle in Odisha: The Global Capital of Hockey',
    category: 'hockey',
    edition: 'Season 7',
    status: 'upcoming',
    locationType: 'in-india',
    hostCity: 'Bhubaneswar & Rourkela, Odisha',
    hostCountry: 'India',
    venueName: 'Kalinga Hockey Stadium (Bhubaneswar) & Birsa Munda International Hockey Stadium (Rourkela)',
    startDate: '2025-12-10',
    endDate: '2026-02-28',
    year: 2026,
    featured: true,
    heroTag: 'National Sport Pride',
    description: 'India\'s flagship home leg of the FIH Pro League will see Indian Men\'s (2x consecutive Olympic Bronze medalists) and Women\'s teams clash against world powers Australia, Netherlands, Germany, Belgium, and Argentina in the world\'s largest all-seater hockey stadium at Rourkela and the iconic Kalinga Stadium.',
    highlights: [
      'Matches held at the Guinness World Record-holding Birsa Munda Stadium (20,011 capacity) in Rourkela.',
      'Vital direct qualification points for FIH World Cup 2026 and Olympic rankings.',
      'Electrifying home crowds of Odisha with free grassroots student entry and fan zones.',
      'Broadcast live in 120+ countries.'
    ],
    participatingNationsOrTeams: 'India, Australia, Netherlands, Germany, Belgium, Great Britain, Argentina, Spain, Ireland',
    sportsDisciplines: ['Field Hockey (Men & Women)'],
    indianProspectsOrContingent: 'Indian Men\'s Hockey Team (World #5) & Indian Women\'s Hockey Team aiming for top 3 Pro League finishes.',
    keyIndianStars: [
      {
        name: 'Harmanpreet Singh',
        sport: 'Hockey',
        achievements: 'World\'s Premier Drag-Flicker, Olympic Top Scorer (Paris 2024)',
      },
      {
        name: 'Hardik Singh',
        sport: 'Hockey',
        achievements: 'FIH Player of the Year, Midfield Maestro',
      },
      {
        name: 'Savita Punia',
        sport: 'Women\'s Hockey',
        achievements: '3x FIH Goalkeeper of the Year, Indian Women\'s Captain',
      },
      {
        name: 'Abhishek',
        sport: 'Hockey',
        achievements: 'Dynamic Striker, Paris 2024 Olympic Bronze Medalist',
      }
    ],
    broadcastChannels: ['Sports18', 'JioCinema', 'DD Sports'],
    ticketingInfo: {
      portalName: 'Ticketgenie & Hockey India Portal',
      expectedPriceRange: '₹100 - ₹500 (Accessible Fan Pricing)',
      bookingStatus: 'Open',
    },
    historicSignificance: 'Reaffirms Odisha as the undisputed cradle and global heartland of international field hockey.',
    qualificationPathway: 'Annual premier league format featuring top 9 world teams.',
    scheduleHighlights: [
      { date: '2025-12-15', event: 'India vs Australia (Birsa Munda Stadium, Rourkela)', timeIST: '19:30 IST' },
      { date: '2025-12-18', event: 'India vs Netherlands (Kalinga Stadium, Bhubaneswar)', timeIST: '19:30 IST' },
      { date: '2026-02-14', event: 'India vs Germany (Kalinga Stadium, Bhubaneswar)', timeIST: '19:30 IST' }
    ]
  },
  {
    id: 'bwf-india-open-super-750-2026',
    title: 'BWF Yonex-Sunrise India Open Super 750 (New Delhi)',
    subtitle: 'World\'s Elite Shuttlers Gather at KD Jadhav Arena for Asian Badminton Supremacy',
    category: 'badminton',
    edition: '2026 Edition (Super 750 Upgrade)',
    status: 'upcoming',
    locationType: 'in-india',
    hostCity: 'New Delhi',
    hostCountry: 'India',
    venueName: 'KD Jadhav Indoor Hall, Indira Gandhi Sports Complex',
    startDate: '2026-01-13',
    endDate: '2026-01-18',
    year: 2026,
    featured: false,
    heroTag: 'BWF World Tour',
    description: 'One of the prestigious BWF World Tour Super 750 events on the international badminton calendar. Boasting a $850,000 prize purse, the tournament welcomes Olympic champions Viktor Axelsen, Shi Yuqi, An Se Young, alongside India\'s home icons Satwik-Chirag, Lakshya Sen, and PV Sindhu.',
    highlights: [
      'Top 32 world-ranked shuttlers in Men\'s & Women\'s Singles, Doubles, and Mixed Doubles.',
      'Crucial BWF World Ranking and World Tour Finals qualification points.',
      'High-speed indoor badminton in the heart of the national capital.',
      'Huge home support for Indian stars in primetime evening sessions.'
    ],
    participatingNationsOrTeams: 'Top 32 World Shuttlers from 25+ Nations (India, China, Denmark, Japan, Indonesia, South Korea, Malaysia)',
    sportsDisciplines: ['Badminton (Men Singles/Doubles, Women Singles/Doubles, Mixed Doubles)'],
    indianProspectsOrContingent: 'Indian contingent led by Asian champions Satwik-Chirag (Men\'s Doubles), Lakshya Sen, Priyanshu Rajawat, Treesa-Gayatri, and PV Sindhu.',
    keyIndianStars: [
      {
        name: 'Satwiksairaj Rankireddy & Chirag Shetty',
        sport: 'Badminton Doubles',
        achievements: 'Former India Open Champions, World #1 pair, Asian Gold',
      },
      {
        name: 'Lakshya Sen',
        sport: 'Badminton Singles',
        achievements: 'Former India Open Champion, All England Finalist',
      },
      {
        name: 'PV Sindhu',
        sport: 'Badminton Singles',
        achievements: '2x Olympic Medalist, World Champion',
      },
      {
        name: 'Treesa Jolly & Gayatri Gopichand',
        sport: 'Badminton Doubles',
        achievements: 'All England Semi-finalists, CWG Bronze Medalists',
      }
    ],
    broadcastChannels: ['JioCinema', 'Sports18', 'BWF TV YouTube'],
    ticketingInfo: {
      portalName: 'BookMyShow & Badminton Association of India',
      expectedPriceRange: '₹300 - ₹3,500',
      bookingStatus: 'Open',
    },
    historicSignificance: 'Elevated to Super 750 status, ranking alongside Japan Open and Denmark Open.',
    qualificationPathway: 'Mandatory entry for Top 15 singles and Top 10 doubles players under BWF World Tour regulations.',
    scheduleHighlights: [
      { date: '2026-01-13', event: 'Round of 32 (Session 1 & 2)', timeIST: '09:00 IST' },
      { date: '2026-01-16', event: 'Quarter Finals Day (All Courts)', timeIST: '13:00 IST' },
      { date: '2026-01-17', event: 'Semi-Finals Super Saturday', timeIST: '12:00 IST' },
      { date: '2026-01-18', event: 'Championship Finals (5 Title Matches)', timeIST: '13:00 IST' }
    ]
  },
  {
    id: 'icc-womens-world-cup-2025-india',
    title: 'ICC Women\'s Cricket World Cup 2025 (50-Over World Cup in India)',
    subtitle: 'The Global Women\'s Cricket Showpiece on Indian Soil',
    category: 'cricket',
    edition: '13th Edition',
    status: 'upcoming',
    locationType: 'in-india',
    hostCity: 'Mumbai, Bengaluru, Ahmedabad, Chennai',
    hostCountry: 'India',
    venueName: 'DY Patil Stadium, Wankhede Stadium, M. Chinnaswamy Stadium, Narendra Modi Stadium',
    startDate: '2025-09-28',
    endDate: '2025-11-02',
    year: 2025,
    featured: true,
    heroTag: 'Historic Women\'s Showdown',
    description: 'India hosts the ICC Women\'s ODI World Cup in 2025. With women\'s cricket experiencing unprecedented growth following the Women\'s Premier League (WPL), Harmanpreet Kaur\'s Indian team targets their maiden ODI World Cup championship before packed home stadiums.',
    highlights: [
      '8 Top International Teams battling across 31 high-stakes 50-over matches.',
      'Massive broadcast production with 4K UHD coverage and multi-angle camera feeds.',
      'Venues in world-class stadiums with record attendance projections.',
      'Record prize pool matching the highest in women\'s sporting history.'
    ],
    participatingNationsOrTeams: '8 Nations (India, Australia, England, South Africa, New Zealand, West Indies, Sri Lanka, Bangladesh)',
    sportsDisciplines: ['Women\'s One Day International Cricket'],
    indianProspectsOrContingent: 'Indian Women\'s Cricket Team (Asia Cup Champions, CWG Silver Medalists) seeking their first-ever 50-over World Cup trophy.',
    keyIndianStars: [
      {
        name: 'Smriti Mandhana',
        sport: 'Cricket',
        achievements: '2x ICC Women\'s Cricketer of the Year, WPL Champion Captain',
      },
      {
        name: 'Harmanpreet Kaur',
        sport: 'Cricket',
        achievements: 'Indian Captain, Century Maker in World Cup Knockouts',
      },
      {
        name: 'Deepti Sharma',
        sport: 'Cricket',
        achievements: 'World #2 All-Rounder, Premier Off-Spinner & Finisher',
      },
      {
        name: 'Shafali Verma',
        sport: 'Cricket',
        achievements: 'Dynamic Top-Order Power Hitter, U19 World Cup Winning Captain',
      }
    ],
    broadcastChannels: ['Star Sports', 'Disney+ Hotstar', 'Doordarshan (DD Sports)'],
    ticketingInfo: {
      portalName: 'BookMyShow & ICC Ticketing Portal',
      expectedPriceRange: '₹200 - ₹5,000',
      bookingStatus: 'Announcing Soon',
    },
    historicSignificance: 'First Women\'s ODI World Cup hosted in India since 2013, marking a watershed era for Indian women\'s sports.',
    qualificationPathway: 'ICC Women\'s Championship 2022-2025 standings + Global Qualifier.',
    scheduleHighlights: [
      { date: '2025-09-28', event: 'India vs England World Cup Opener (Mumbai)', timeIST: '14:00 IST' },
      { date: '2025-10-15', event: 'India vs Australia Clash (Bengaluru)', timeIST: '14:00 IST' },
      { date: '2025-11-02', event: 'World Cup Grand Final (Narendra Modi Stadium, Ahmedabad)', timeIST: '14:00 IST' }
    ]
  },
  {
    id: 'los-angeles-2028-olympics-la28',
    title: 'Los Angeles 2028 Summer Olympic Games (LA28)',
    subtitle: 'Cricket Returns to Olympics After 128 Years Alongside Squash Debut',
    category: 'olympics-multi-sport',
    edition: 'XXXIV Olympiad',
    status: 'upcoming',
    locationType: 'global-india-contingent',
    hostCity: 'Los Angeles, California',
    hostCountry: 'United States',
    venueName: 'SoFi Stadium, LA Memorial Coliseum, Crypto.com Arena, Fairplex Pomona',
    startDate: '2028-07-14',
    endDate: '2028-07-30',
    year: 2028,
    featured: true,
    heroTag: 'Cricket & Squash in Olympics',
    description: 'The LA28 Olympic Games mark a monumental turning point for Indian sports: Cricket makes its historic return to the Olympic Games after 128 years (since Paris 1900) in T20 format, and Squash makes its official Olympic debut. India expects its largest-ever medal haul with strong contenders in Cricket, Shooting, Javelin, Wrestling, Badminton, and Squash.',
    highlights: [
      'Cricket (Men & Women T20) officially included in Olympic sports program.',
      'Squash makes its debut as an official medal sport.',
      'Over 10,500 athletes across 35+ sports and 800+ medal events.',
      'India\'s TOPS scheme targeting double-digit overall Olympic medals.'
    ],
    participatingNationsOrTeams: '200+ National Olympic Committees (NOCs)',
    sportsDisciplines: ['Cricket (T20)', 'Squash', 'Athletics', 'Shooting', 'Badminton', 'Hockey', 'Wrestling', 'Archery', 'Boxing', 'Weightlifting', 'Table Tennis', 'Swimming'],
    indianProspectsOrContingent: 'Indian Men\'s and Women\'s Cricket teams enter as gold medal favorites. Strong medal prospects in Javelin (Neeraj Chopra), Shooting, Badminton, Squash (Abhay Singh, Anahat Singh), and Men\'s Hockey.',
    keyIndianStars: [
      {
        name: 'Neeraj Chopra',
        sport: 'Athletics (Javelin)',
        achievements: 'Aiming for historic 3rd consecutive Olympic medal',
      },
      {
        name: 'Anahat Singh',
        sport: 'Squash',
        achievements: 'India\'s squash sensation, Junior US Open & National Champion',
      },
      {
        name: 'Aman Sehrawat',
        sport: 'Wrestling (57kg)',
        achievements: 'Olympic Bronze Medalist Paris 2024, Asian Champion',
      },
      {
        name: 'Swapnil Kusale & Manu Bhaker',
        sport: 'Shooting',
        achievements: 'Olympic Medalists in 50m 3P and 10m Pistol',
      }
    ],
    broadcastChannels: ['JioCinema', 'Sports18', 'DD Sports'],
    ticketingInfo: {
      portalName: 'LA28 Official Ticketing Platform',
      expectedPriceRange: '$50 - $1,500 (~₹4,200 - ₹1,25,000)',
      bookingStatus: 'Announcing Soon',
    },
    historicSignificance: 'First time in modern Olympic history that Cricket and Squash award official Olympic medals.',
    qualificationPathway: 'ICC T20 Rankings for Cricket (Top 6 nations) and WSF Olympic Rankings for Squash.',
    scheduleHighlights: [
      { date: '2028-07-14', event: 'Opening Ceremony at SoFi Stadium & LA Memorial Coliseum' },
      { date: '2028-07-16', event: 'Olympic Cricket T20 Group Stage Starts' },
      { date: '2028-07-24', event: 'Squash Finals & Javelin Throw Qualifying' },
      { date: '2028-07-28', event: 'Men\'s & Women\'s Olympic Cricket Gold Medal Matches' }
    ]
  },
  {
    id: 'ipl-2026-season-19',
    title: 'Indian Premier League (IPL 2026 - Season 19)',
    subtitle: 'World\'s Richest and Most-Watched T20 Cricket Extravaganza Across 12 Indian Cities',
    category: 'cricket',
    edition: '19th Edition',
    status: 'upcoming',
    locationType: 'in-india',
    hostCity: 'Across 12 Indian Cities (Mumbai, Chennai, Kolkata, Ahmedabad, Bengaluru, Delhi, Hyderabad, Lucknow, Jaipur, Chandigarh, Mohali, Dharamshala)',
    hostCountry: 'India',
    venueName: 'Narendra Modi Stadium, Wankhede, Eden Gardens, M.A. Chidambaram, M. Chinnaswamy',
    startDate: '2026-03-22',
    endDate: '2026-05-31',
    year: 2026,
    featured: false,
    heroTag: 'Indian Cricket Carnival',
    description: 'The Indian Premier League is the pinnacle of franchise cricket, featuring 10 powerhouse franchises (CSK, MI, KKR, RCB, GT, RR, SRH, DC, LSG, PBKS). Over 74 matches of high-octane cricketing entertainment featuring world superstars and emerging Indian talent.',
    highlights: [
      '10 Franchises playing home and away formats.',
      '74 matches over 65 days with over 500 million broadcast viewers.',
      'State-of-the-art stadium fan parks in 50+ tier-2 and tier-3 Indian towns.',
      'Cutting-edge Smart Replay System, Hawk-Eye ultra-motion cameras, and fan zones.'
    ],
    participatingNationsOrTeams: '10 IPL Franchises (CSK, MI, KKR, RCB, GT, RR, SRH, DC, LSG, PBKS)',
    sportsDisciplines: ['T20 Franchise Cricket'],
    indianProspectsOrContingent: 'Showcases the full depth of Indian cricket from legends to uncapped domestic Ranji Trophy prodigies.',
    keyIndianStars: [
      {
        name: 'Virat Kohli',
        sport: 'Cricket',
        achievements: 'All-time leading run scorer in IPL history, Orange Cap holder',
      },
      {
        name: 'Rishabh Pant',
        sport: 'Cricket',
        achievements: 'Record IPL Auction signing, Dynamic Wicketkeeper-Batsman',
      },
      {
        name: 'Shubman Gill',
        sport: 'Cricket',
        achievements: 'Gujarat Titans Captain, Orange Cap winner',
      },
      {
        name: 'Rinku Singh',
        sport: 'Cricket',
        achievements: 'India\'s premier T20 death-overs finisher',
      }
    ],
    broadcastChannels: ['Star Sports Network (TV)', 'JioCinema (Digital 4K Streaming Free)'],
    ticketingInfo: {
      portalName: 'BookMyShow, Paytm Insider & Franchise Portals',
      expectedPriceRange: '₹800 - ₹20,000 per match',
      bookingStatus: 'Open',
    },
    historicSignificance: 'The undisputed bellwether of global sports economics and talent development.',
    qualificationPathway: 'BCCI player auction and retention rules.',
    scheduleHighlights: [
      { date: '2026-03-22', event: 'IPL 2026 Opening Night & Match 1', timeIST: '19:30 IST' },
      { date: '2026-05-26', event: 'Qualifier 1 (Ahmedabad / Chennai)', timeIST: '19:30 IST' },
      { date: '2026-05-31', event: 'IPL 2026 Grand Final (Narendra Modi Stadium, Ahmedabad)', timeIST: '19:30 IST' }
    ]
  },
  {
    id: 'pro-kabaddi-league-2025-2026',
    title: 'Pro Kabaddi League (PKL Season 12)',
    subtitle: 'India\'s High-Impact Indigenous Contact Sport Across 12 City Hubs',
    category: 'kabaddi-indigenous',
    edition: 'Season 12',
    status: 'upcoming',
    locationType: 'in-india',
    hostCity: 'Hyderabad, Bengaluru, Delhi, Pune, Patna, Jaipur, Chennai, Kolkata, Mumbai, Ahmedabad, Panchkula, Noida',
    hostCountry: 'India',
    venueName: 'Gachibowli Indoor Stadium, Thyagaraj Stadium, Patliputra Sports Complex, Shree Shiv Chhatrapati Sports Complex',
    startDate: '2025-10-18',
    endDate: '2026-01-10',
    year: 2026,
    featured: false,
    heroTag: 'Indigenous Contact Sport',
    description: 'Pro Kabaddi League is India\'s second most-watched sporting league. 12 city teams battle in high-speed, breathtaking raids and ankle-holds with world-class mat acoustics, dynamic laser shows, and impassioned regional fanbases.',
    highlights: [
      '12 Teams, 132+ league matches and playoff blockbusters.',
      'Features elite international kabaddi stars from Iran, South Korea, Kenya alongside Indian icons.',
      'Massive grassroots viewership crossing 300 million viewers on television.',
      'Key feeder tournament for India\'s Asian Games and Kabaddi World Cup teams.'
    ],
    participatingNationsOrTeams: '12 PKL Franchises (Puneri Paltan, Haryana Steelers, Jaipur Pink Panthers, Patna Pirates, Bengaluru Bulls, Tamil Thalaivas, U Mumba, etc.)',
    sportsDisciplines: ['Kabaddi'],
    indianProspectsOrContingent: 'India is the undefeated reigning world powerhouse in both men\'s and women\'s kabaddi.',
    keyIndianStars: [
      {
        name: 'Pawan Sehrawat',
        sport: 'Kabaddi (Raider)',
        achievements: 'High-Flyer, Record PKL Super 10s, Asian Games Gold',
      },
      {
        name: 'Aslam Inamdar',
        sport: 'Kabaddi (All-Rounder)',
        achievements: 'PKL Winning Captain (Puneri Paltan), Asian Games Gold',
      },
      {
        name: 'Naveen Kumar',
        sport: 'Kabaddi (Naveen Express)',
        achievements: 'Fastest player to reach 1,000 PKL raid points',
      },
      {
        name: 'Fazel Atrachali & Sunil Kumar',
        sport: 'Kabaddi (Defenders)',
        achievements: 'Legendary Corner & Cover defenders',
      }
    ],
    broadcastChannels: ['Star Sports Network', 'Disney+ Hotstar'],
    ticketingInfo: {
      portalName: 'BookMyShow & Venue Box Offices',
      expectedPriceRange: '₹250 - ₹2,500',
      bookingStatus: 'Open',
    },
    historicSignificance: 'Transformed an ancient soil sport into a global prime-time television phenomenon.',
    qualificationPathway: 'PKL player auctions with category A, B, C, D player pools.',
    scheduleHighlights: [
      { date: '2025-10-18', event: 'PKL Season 12 Opening Day Double Header', timeIST: '20:00 IST' },
      { date: '2025-12-25', event: 'Rivalry Week Clashes', timeIST: '20:00 IST' },
      { date: '2026-01-10', event: 'PKL Season 12 Grand Final', timeIST: '20:00 IST' }
    ]
  },
  {
    id: 'indian-super-league-2025-2026',
    title: 'Indian Super League (ISL 2025-2026 Season & Finals)',
    subtitle: 'India\'s Premier Top-Tier Football Championship with 13 Competing Clubs',
    category: 'football',
    edition: '12th Edition',
    status: 'upcoming',
    locationType: 'in-india',
    hostCity: 'Kolkata, Mumbai, Bengaluru, Goa, Kochi, Chennai, Guwahati, Bhubaneswar, Jamshedpur, Hyderabad, Delhi',
    hostCountry: 'India',
    venueName: 'Salt Lake Stadium (Vivekananda Yuba Bharati Krirangan), Jawaharlal Nehru Stadium (Kochi/Goa), Sree Kanteerava',
    startDate: '2025-09-14',
    endDate: '2026-05-04',
    year: 2026,
    featured: false,
    heroTag: 'Top-Flight Football',
    description: 'The top-tier football league in India featuring historic clubs like Mohun Bagan Super Giant, East Bengal FC, Kerala Blasters FC, Bengaluru FC, and Mumbai City FC. Winners earn direct entry to the AFC Champions League Two.',
    highlights: [
      '13 Teams playing home-away double round-robin leading to 6-team playoffs.',
      'The iconic Kolkata Derby (Mohun Bagan vs East Bengal) at Salt Lake Stadium with 60,000+ passionate ultras.',
      'Key platform for the Indian National Football Team (Blue Tigers).',
      'Integration of youth academies and international coaching talent.'
    ],
    participatingNationsOrTeams: '13 Clubs (Mohun Bagan SG, Mumbai City FC, FC Goa, Kerala Blasters, Bengaluru FC, East Bengal, Odisha FC, Chennaiyin FC, etc.)',
    sportsDisciplines: ['Club Football (Soccer)'],
    indianProspectsOrContingent: 'Indian national team players honing skills for AFC Asian Cup and World Cup Qualifiers.',
    keyIndianStars: [
      {
        name: 'Sunil Chhetri',
        sport: 'Football',
        achievements: 'Indian Football Legend, All-time leading Indian goalscorer',
      },
      {
        name: 'Lallianzuala Chhangte',
        sport: 'Football',
        achievements: 'AIFF Player of the Year, Dynamic Winger for Mumbai City',
      },
      {
        name: 'Gurpreet Singh Sandhu',
        sport: 'Football (Goalkeeper)',
        achievements: 'India\'s #1 Goalkeeper, Golden Glove Winner',
      },
      {
        name: 'Sahal Abdul Samad',
        sport: 'Football (Midfielder)',
        achievements: 'Playmaker for Mohun Bagan and National Team',
      }
    ],
    broadcastChannels: ['Sports18', 'JioCinema (Free 1080p stream)', 'Surya Movies, News18 Bangla'],
    ticketingInfo: {
      portalName: 'BookMyShow & District FA Counters',
      expectedPriceRange: '₹150 - ₹1,500',
      bookingStatus: 'Open',
    },
    historicSignificance: 'Unified the Indian football ecosystem under AFC top-tier standards.',
    qualificationPathway: 'Franchise league with promotion pathways from I-League.',
    scheduleHighlights: [
      { date: '2025-09-14', event: 'ISL 2025-26 Season Opener', timeIST: '19:30 IST' },
      { date: '2025-11-29', event: 'Kolkata Derby: Mohun Bagan vs East Bengal (Salt Lake)', timeIST: '19:30 IST' },
      { date: '2026-05-04', event: 'ISL Championship Cup Final', timeIST: '19:30 IST' }
    ]
  },
  {
    id: 'tata-mumbai-marathon-2026',
    title: 'Tata Mumbai Marathon 2026 (World Athletics Gold Label Road Race)',
    subtitle: 'Asia\'s Largest and Most Prestigious Distance Running Festival',
    category: 'athletics-marathon',
    edition: '21st Edition',
    status: 'upcoming',
    locationType: 'in-india',
    hostCity: 'Mumbai, Maharashtra',
    hostCountry: 'India',
    venueName: 'Chhatrapati Shivaji Maharaj Terminus (CSMT), Marine Drive & Bandra-Worli Sea Link',
    startDate: '2026-01-18',
    endDate: '2026-01-18',
    year: 2026,
    featured: false,
    heroTag: 'Gold Label Marathon',
    description: 'Over 55,000 runners from 50+ countries take over the streets of Mumbai, running past the iconic Marine Drive, Flora Fountain, and across the spectacular Bandra-Worli Sea Link. Known as the largest charity platform in Indian sports, raising over ₹400 Crores cumulatively.',
    highlights: [
      'World Athletics Gold Label Road Race status.',
      'Categories: Full Marathon (42.195km), Half Marathon (21.097km), 10K, Dream Run, Senior Citizens\' Run, Champions with Disability.',
      'World record and course record holders from Kenya and Ethiopia competing alongside Indian Olympians.',
      'Vibrant community cheer zones with live Dhol-Tasha troupes lining the course.'
    ],
    participatingNationsOrTeams: '55,000+ Runners from 50+ Countries & All Indian States',
    sportsDisciplines: ['Distance Running (Marathon, Half Marathon, 10K)'],
    indianProspectsOrContingent: 'Indian elite distance runners competing for national records and Asian Games/Olympic marathon entry standards.',
    keyIndianStars: [
      {
        name: 'Gopi Thonakal',
        sport: 'Athletics (Marathon)',
        achievements: 'Asian Marathon Champion, Olympian, 2x Mumbai Marathon Winner',
      },
      {
        name: 'Sanjivani Jadhav',
        sport: 'Athletics (Distance)',
        achievements: 'Asian Championships Medalist, Indian Half Marathon Record Holder',
      },
      {
        name: 'Srinu Bugatha',
        sport: 'Athletics (Marathon)',
        achievements: 'Top Indian Elite Marathon Champion',
      }
    ],
    broadcastChannels: ['Sony Sports Network', 'Sony LIV', 'Doordarshan'],
    ticketingInfo: {
      portalName: 'Procam International & Tatamumbaimarathon.procam.in',
      expectedPriceRange: '₹1,200 - ₹3,500 (Participant Registration Fee)',
      bookingStatus: 'Open',
    },
    historicSignificance: 'Catalyst that sparked the modern recreational fitness and running revolution across India.',
    qualificationPathway: 'Timed qualification certificates required for Marathon and Half Marathon categories.',
    scheduleHighlights: [
      { date: '2026-01-18', event: 'Full Marathon Elite Flag-Off (CSMT)', timeIST: '05:00 IST' },
      { date: '2026-01-18', event: 'Half Marathon Flag-Off (Mahim)', timeIST: '05:15 IST' },
      { date: '2026-01-18', event: 'Open 10K & Dream Run Flag-Off', timeIST: '07:30 IST' }
    ]
  },
  {
    id: 'tata-steel-chess-india-2025-2026',
    title: 'Tata Steel Chess India (Rapid & Blitz in Kolkata)',
    subtitle: 'World\'s Chess Grandmasters and India\'s Young Prodigies in the Chess Capital',
    category: 'chess',
    edition: '7th Edition',
    status: 'upcoming',
    locationType: 'in-india',
    hostCity: 'Kolkata, West Bengal',
    hostCountry: 'India',
    venueName: 'Dhanadhanya Auditorium / National Library, Kolkata',
    startDate: '2025-11-12',
    endDate: '2025-11-17',
    year: 2025,
    featured: false,
    heroTag: 'Super GM Chess Festival',
    description: 'India\'s premier international super grandmaster tournament where the world\'s top GMs clash with India\'s golden chess generation (Gukesh D, Praggnanandhaa, Arjun Erigaisi, Nihal Sarin, Vidit Gujrathi, Vaishali R, and Koneru Humpy) in exhilarating Rapid and Blitz time controls with equal prize money for Men and Women.',
    highlights: [
      'Top 10 world-ranked Super Grandmasters in both Open and Women sections.',
      'Fast-paced Rapid (25 min + 10 sec) and Blitz (3 min + 2 sec) formats.',
      'Equal prize money for men and women since inception.',
      'Free public gallery access for budding young chess players across Bengal and India.'
    ],
    participatingNationsOrTeams: '20 Elite Super Grandmasters (India, USA, Norway, Uzbekistan, Netherlands, China)',
    sportsDisciplines: ['Rapid Chess', 'Blitz Chess'],
    indianProspectsOrContingent: 'India\'s Olympiad Gold-winning team members in action.',
    keyIndianStars: [
      {
        name: 'Gukesh D',
        sport: 'Chess (Grandmaster)',
        achievements: 'Youngest-ever FIDE World Championship Challenger, 2x Olympiad Gold',
      },
      {
        name: 'R Praggnanandhaa',
        sport: 'Chess (Grandmaster)',
        achievements: 'FIDE World Cup Silver, Candidate Master, Olympiad Gold',
      },
      {
        name: 'Arjun Erigaisi',
        sport: 'Chess (Grandmaster)',
        achievements: '2800+ Live FIDE Rating, India #1 ranked Classical player',
      },
      {
        name: 'Divya Deshmukh & Vaishali R',
        sport: 'Chess (Woman Grandmaster)',
        achievements: 'Olympiad Gold Medalists and World Junior Champions',
      }
    ],
    broadcastChannels: ['Chess.com TV YouTube', 'ChessBase India YouTube / Twitch', 'Doordarshan Sports'],
    ticketingInfo: {
      portalName: 'Tata Steel Chess India Official Portal (Free Entry with Registration)',
      expectedPriceRange: 'Free Entry (Pass required)',
      bookingStatus: 'Free Entry / Live Broadcast',
    },
    historicSignificance: 'Symbol of India\'s emergence as the undisputed global powerhouse of modern chess.',
    qualificationPathway: 'FIDE World Rating invitations and Indian national champions wildcards.',
    scheduleHighlights: [
      { date: '2025-11-12', event: 'Rapid Rounds 1 - 3', timeIST: '14:00 IST' },
      { date: '2025-11-14', event: 'Rapid Final Day & Prize Distribution', timeIST: '14:00 IST' },
      { date: '2025-11-16', event: 'Blitz Super Showdown Rounds 1 - 9', timeIST: '14:00 IST' },
      { date: '2025-11-17', event: 'Blitz Finale & Champions Trophy', timeIST: '14:00 IST' }
    ]
  },
  {
    id: 'motogp-bharat-2026',
    title: 'MotoGP Grand Prix of India (MotoGP Bharat 2026)',
    subtitle: 'World\'s Fastest Two-Wheeled Racing Machines Roar at Buddh International Circuit',
    category: 'motorsport',
    edition: '2nd Grand Prix',
    status: 'upcoming',
    locationType: 'in-india',
    hostCity: 'Greater Noida (NCR), Uttar Pradesh',
    hostCountry: 'India',
    venueName: 'Buddh International Circuit (BIC)',
    startDate: '2026-10-09',
    endDate: '2026-10-11',
    year: 2026,
    featured: false,
    heroTag: 'Premier Motorsport',
    description: 'The pinnacle of motorcycle racing on the 5.125 km Hermann Tilke-designed Buddh International Circuit. Featuring MotoGP, Moto2, and Moto3 championships where prototype 1000cc machines hit speeds over 350 km/h on BIC\'s 1.06 km straight.',
    highlights: [
      '22 MotoGP riders representing Ducati, KTM, Aprilia, Yamaha, and Honda.',
      'Includes the high-adrenaline Saturday Sprint Race and 24-lap Sunday Grand Prix.',
      'State-of-the-art paddock clubs, concerts, and automotive expos.',
      'Massive two-wheeler market celebration in India, the world\'s largest two-wheeler nation.'
    ],
    participatingNationsOrTeams: '11 MotoGP Factory & Independent Teams (Ducati Lenovo, Red Bull KTM, Aprilia Racing, Repsol Honda, Monster Energy Yamaha, etc.)',
    sportsDisciplines: ['MotoGP (1000cc)', 'Moto2 (765cc)', 'Moto3 (250cc)'],
    indianProspectsOrContingent: 'Indian wildcard riders in Moto3 and domestic talent development pathways.',
    keyIndianStars: [
      {
        name: 'Francesco Bagnaia & Marc Marquez',
        sport: 'MotoGP',
        achievements: 'Multiple World Champions and BIC Track Record Holders',
      },
      {
        name: 'Jorge Martin',
        sport: 'MotoGP',
        achievements: 'World Champion and Sprint King',
      }
    ],
    broadcastChannels: ['JioCinema (Free Live Stream in 4K)', 'Sports18 1 & Sports18 HD'],
    ticketingInfo: {
      portalName: 'BookMyShow & MotoGP Bharat Official Portal',
      expectedPriceRange: '₹1,500 - ₹40,000',
      bookingStatus: 'Open',
    },
    historicSignificance: 'India\'s biggest international motorsport fixture alongside the Chennai Street Circuit F4 races.',
    qualificationPathway: 'Official FIM MotoGP World Championship points standings.',
    scheduleHighlights: [
      { date: '2026-10-09', event: 'Free Practice 1 & Practice Sessions', timeIST: '10:45 IST' },
      { date: '2026-10-10', event: 'MotoGP Qualifying & Tissot Sprint Race (12 Laps)', timeIST: '15:00 IST' },
      { date: '2026-10-11', event: 'Indian Grand Prix Main Race (24 Laps)', timeIST: '15:30 IST' }
    ]
  },
  {
    id: 'national-games-india-2025-2026',
    title: '38th National Games of India (Uttarakhand)',
    subtitle: 'India\'s Mini-Olympics Across 38 Sports Disciplines in the Himalayan State',
    category: 'olympics-multi-sport',
    edition: '38th Edition',
    status: 'upcoming',
    locationType: 'in-india',
    hostCity: 'Dehradun, Haridwar, Rishikesh, Haldwani, Rudrapur (Uttarakhand)',
    hostCountry: 'India',
    venueName: 'Maharana Pratap Sports Complex, Indira Gandhi International Sports Complex',
    startDate: '2025-10-25',
    endDate: '2025-11-08',
    year: 2025,
    featured: false,
    heroTag: 'National Championship',
    description: 'The National Games of India is the country\'s premier domestic Olympic-style multi-sport competition. Over 10,000 athletes from 28 States, 8 Union Territories, and the Services Sports Control Board (SSCB) compete across 38 disciplines, providing the ultimate talent pipeline for Asian Games and Olympic squads.',
    highlights: [
      '38 Sporting disciplines including winter adventure sports and traditional Mallakhamb.',
      'Over 10,000 athletes, 3,000 officials, and 400+ medal events.',
      'New state-of-the-art synthetic tracks, shooting ranges, and indoor stadiums in Uttarakhand.',
      'Services (SSCB), Maharashtra, Haryana, and Kerala battling for the Raja Bhalindra Singh Trophy.'
    ],
    participatingNationsOrTeams: '37 Teams (All 28 Indian States, 8 UTs, and Services SSCB)',
    sportsDisciplines: ['Athletics', 'Swimming', 'Shooting', 'Boxing', 'Wrestling', 'Archery', 'Gymnastics', 'Rowing', 'Kayaking & Canoeing', 'Judo', 'Mallakhamb', 'Yogasana'],
    indianProspectsOrContingent: 'Elite domestic showdown where state athletes compete for national glory and government sports quota appointments.',
    keyIndianStars: [
      {
        name: 'Top State Champions',
        sport: 'Multi-Sport',
        achievements: 'National record breakers from Haryana, Punjab, Maharashtra, Kerala & Services',
      }
    ],
    broadcastChannels: ['Doordarshan Sports (DD Sports)', 'Prasar Bharati Sports YouTube'],
    ticketingInfo: {
      portalName: 'National Games Uttarakhand Portal & Free Stadium Access',
      expectedPriceRange: 'Free Public Entry',
      bookingStatus: 'Free Entry / Live Broadcast',
    },
    historicSignificance: 'Largest domestic sporting gathering in India held under Indian Olympic Association (IOA) auspices.',
    qualificationPathway: 'State Olympic Association trials and National Federation ranking cutoffs.',
    scheduleHighlights: [
      { date: '2025-10-25', event: 'Grand Opening Ceremony in Dehradun', timeIST: '18:00 IST' },
      { date: '2025-10-28', event: 'Track & Field and Aquatics Finals Start', timeIST: '09:00 IST' },
      { date: '2025-11-08', event: 'Closing Ceremony & Trophy Presentation', timeIST: '17:00 IST' }
    ]
  }
];

export const OLYMPIC_2036_CLUSTERS = [
  {
    name: 'Motera Sports City & Stadium Cluster',
    location: 'Sabarmati Riverfront / Motera, Ahmedabad',
    capacity: '132,000 Seats (Narendra Modi Stadium) + 6 Multi-Sport Arenas',
    sports: ['Opening & Closing Ceremonies', 'Cricket (T20)', 'Athletics & Track', 'Gymnastics'],
    status: 'Ready' as const,
    description: 'Anchored by the world\'s largest stadium, connected directly to Ahmedabad Metro Line 2 and the Mumbai-Ahmedabad High-Speed Rail corridor.'
  },
  {
    name: 'Sardar Vallabhbhai Patel Sports Enclave',
    location: '236-Acre Sports Mega Campus, Motera',
    capacity: '50,000+ Total Multi-Arena Capacity',
    sports: ['Aquatics (Swimming & Diving)', 'Indoor Cycling (Velodrome)', 'Badminton', 'Table Tennis', 'Judo', 'Taekwondo'],
    status: 'Under Construction' as const,
    description: 'Comprehensive Olympic-grade park with an indoor aquatic center, standard 250m indoor velodrome, and multi-purpose sports halls designed to IOC technical standards.'
  },
  {
    name: 'Olympic Village & Athlete Residences',
    location: 'Gandhinagar - Ahmedabad Green Belt',
    capacity: '15,000+ Athletes & Coaches in 3,000+ Smart Eco-Apartments',
    sports: ['Athlete Village Hub', 'International Training Zones', 'Dining & Recovery Pavilion'],
    status: 'Master Plan Approved' as const,
    description: 'Zero-emission green residential cluster featuring solar power, water recycling, and 10-minute transit to all primary competition clusters.'
  },
  {
    name: 'Gandhinagar Institutional & Combat Cluster',
    location: 'Mahatma Mandir & Sports Authority of India (SAI) Center, Gandhinagar',
    capacity: '15,000 Seats per Hall',
    sports: ['Wrestling', 'Boxing', 'Weightlifting', 'Fencing', 'Kabaddi', 'Kho Kho'],
    status: 'Master Plan Approved' as const,
    description: 'Utilizing Gandhinagar\'s expansive exhibition centers and modernized SAI High-Performance training facilities.'
  },
  {
    name: 'Riverfront & Water Sports Cluster',
    location: 'Sabarmati Riverfront Promenade & Narmada Canals',
    capacity: '25,000+ Spectator Stands along Riverfront',
    sports: ['Rowing', 'Canoeing & Kayaking', 'Triathlon', 'Marathon Road Course', '3x3 Basketball'],
    status: 'Master Plan Approved' as const,
    description: 'Picturesque urban waterfront setting showcasing modern Ahmedabad\'s river revitalization with dedicated spectator boardwalks.'
  },
  {
    name: 'International Shooting & Heritage Cluster',
    location: 'Sanand / GIFT City Sports Zone',
    capacity: '10,000 Seats',
    sports: ['Shooting (Rifle, Pistol, Shotgun)', 'Archery', 'Equestrian'],
    status: 'Under Construction' as const,
    description: 'State-of-the-art electronic target ranges and equestrian fields situated along the GIFT City knowledge corridor.'
  }
];

export const QUICK_AI_PROMPTS = [
  'Tell me about the 2030 Commonwealth Games in Ahmedabad',
  'What is the status of India\'s 2036 Olympic bid?',
  'When is the next T20 Cricket World Cup in India?',
  'Which Indian athletes have high medal chances at LA 2028?',
  'Tell me about the 2026 Asian Games in Aichi-Nagoya.',
  'How can I buy tickets for the BWF India Open badminton?',
  'Where will the hockey matches take place in Odisha?'
];
