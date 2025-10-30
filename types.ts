export interface EventItem {
  type: 'event';
  title: string;
  date: string;
  location: string;
  summary: string;
  source: string;
}

export interface NewsItem {
  type: 'news';
  title: string;
  summary:string;
  source: string;
}

export type DisplayItem = EventItem | NewsItem;

export interface GroundingSource {
  uri: string;
  title: string;
}

export interface AppData {
  events: EventItem[];
  news: NewsItem[];
  summary: string;
  sources: GroundingSource[];
}