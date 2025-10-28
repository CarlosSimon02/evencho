export interface Category {
  id: string;
  name: string;
  icon: string;
  eventCount: string;
  color: string;
}

export interface FeaturedCalendar {
  id: string;
  logo: string;
  title: string;
  location?: string;
  description: string;
}

export interface LocalEvent {
  id: string;
  countryCode: string;
  countryName: string;
  eventCount: string;
}

export type Continent = "Asia & Pacific" | "Europe" | "Africa" | "North America" | "South America";

export interface LocalEventsByContinent {
  continent: Continent;
  events: LocalEvent[];
}
