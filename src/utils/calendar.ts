import { MajorSportsEvent } from '../types/sports';

export function createGoogleCalendarUrl(event: MajorSportsEvent): string {
  const title = encodeURIComponent(event.title);
  const details = encodeURIComponent(
    `${event.subtitle}\n\nVenue: ${event.venueName}, ${event.hostCity}, ${event.hostCountry}\nBroadcast: ${event.broadcastChannels.join(', ')}\n\nHighlights:\n${event.highlights.join('\n')}`
  );
  const location = encodeURIComponent(`${event.venueName}, ${event.hostCity}, ${event.hostCountry}`);
  
  // Format dates: YYYYMMDD
  const startStr = event.startDate.replace(/-/g, '');
  const endStr = event.endDate.replace(/-/g, '');
  
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startStr}/${endStr}&details=${details}&location=${location}`;
}

export function downloadIcsFile(event: MajorSportsEvent): void {
  const startStr = event.startDate.replace(/-/g, '');
  const endStr = event.endDate.replace(/-/g, '');
  const uid = `${event.id}-${Date.now()}@bharatsports.in`;

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//BharatSports//India Sports Events Tracker//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z`,
    `DTSTART;VALUE=DATE:${startStr}`,
    `DTEND;VALUE=DATE:${endStr}`,
    `SUMMARY:${event.title.replace(/,/g, '\\,')}`,
    `DESCRIPTION:${event.subtitle.replace(/,/g, '\\,')} - Broadcast on: ${event.broadcastChannels.join(', ')}`,
    `LOCATION:${event.venueName.replace(/,/g, '\\,')}\\, ${event.hostCity}\\, ${event.hostCountry}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `${event.id}-sports-event.ics`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function formatEventDateRange(startDate: string, endDate: string): string {
  try {
    const start = new Date(startDate + 'T00:00:00');
    const end = new Date(endDate + 'T00:00:00');

    const startMonth = start.toLocaleDateString('en-US', { month: 'short' });
    const endMonth = end.toLocaleDateString('en-US', { month: 'short' });
    const startDay = start.getDate();
    const endDay = end.getDate();
    const startYear = start.getFullYear();
    const endYear = end.getFullYear();

    if (startYear === endYear) {
      if (startMonth === endMonth) {
        if (startDay === endDay) {
          return `${startMonth} ${startDay}, ${startYear}`;
        }
        return `${startMonth} ${startDay} - ${endDay}, ${startYear}`;
      }
      return `${startMonth} ${startDay} - ${endMonth} ${endDay}, ${startYear}`;
    }
    return `${startMonth} ${startDay}, ${startYear} - ${endMonth} ${endDay}, ${endYear}`;
  } catch (e) {
    return `${startDate} to ${endDate}`;
  }
}

export function getDaysRemaining(targetDateStr: string): { days: number; isPast: boolean; label: string } {
  try {
    const target = new Date(targetDateStr + 'T00:00:00').getTime();
    const now = new Date().getTime();
    const diff = target - now;
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));

    if (days < 0) {
      return { days: Math.abs(days), isPast: true, label: `${Math.abs(days)}d ago` };
    }
    if (days === 0) {
      return { days: 0, isPast: false, label: 'Today / Active' };
    }
    if (days === 1) {
      return { days: 1, isPast: false, label: 'Tomorrow' };
    }
    return { days, isPast: false, label: `${days} days to go` };
  } catch {
    return { days: 0, isPast: false, label: 'Upcoming' };
  }
}
