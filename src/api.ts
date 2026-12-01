import { EventRecord, OnThisDayEvent } from './types';

export async function getTodayEvents(): Promise<EventRecord[]> {
  const now = new Date();

  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');

  const response = await fetch(
    `https://tr.wikipedia.org/api/rest_v1/feed/onthisday/events/${month}/${day}`,
    {
      headers: {
        Accept: 'application/json',
        'User-Agent':
          'TarihteBugun/1.0 (https://github.com/bekrisnunuswi-bit)',
      },
    },
  );

  if (!response.ok) {
    throw new Error(`Veri alınamadı (${response.status})`);
  }

  const data = await response.json();
  const events: OnThisDayEvent[] = data.events ?? [];

  return events
    .map((event) => {
      const year = event.year ?? 'Bilinmiyor';

      return {
        id: `${year}-${event.text}`,
        year,
        text: event.text,
        page: event.pages?.[0],
      };
    })
    .sort((a, b) => {
      const aYear = /^\d+$/.test(a.year) ? Number(a.year) : 0;
      const bYear = /^\d+$/.test(b.year) ? Number(b.year) : 0;

      return bYear - aYear;
    });
}
