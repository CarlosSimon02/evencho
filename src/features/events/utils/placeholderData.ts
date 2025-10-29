import type { Category, FeaturedCalendar, LocalEventsByContinent } from "../types";

export const categoriesData: Category[] = [
  { id: "1", name: "Tech", icon: "tech", eventCount: "1.2K Events", color: "blue" },
  { id: "2", name: "Food & Drink", icon: "food", eventCount: "890 Events", color: "orange" },
  { id: "3", name: "AI", icon: "ai", eventCount: "2.1K Events", color: "violet" },
  { id: "4", name: "Arts & Culture", icon: "arts", eventCount: "654 Events", color: "pink" },
  { id: "5", name: "Climate", icon: "climate", eventCount: "432 Events", color: "teal" },
  { id: "6", name: "Fitness", icon: "fitness", eventCount: "1.5K Events", color: "red" },
  { id: "7", name: "Wellness", icon: "wellness", eventCount: "987 Events", color: "grape" },
  { id: "8", name: "Crypto", icon: "crypto", eventCount: "1.8K Events", color: "yellow" },
];

export const featuredCalendarsData: FeaturedCalendar[] = [
  {
    id: "1",
    logo: "https://github.com/shadcn.png",
    title: "Tech Conferences 2024",
    location: "Global",
    description: "The most comprehensive collection of technology conferences happening worldwide this year.",
  },
  {
    id: "2",
    logo: "https://github.com/shadcn.png",
    title: "Music Festivals",
    location: "North America",
    description: "Discover the best music festivals across North America featuring top artists and emerging talent.",
  },
  {
    id: "3",
    logo: "https://github.com/shadcn.png",
    title: "Food & Wine Events",
    description: "Culinary experiences from around the world, featuring renowned chefs and local cuisine.",
  },
  {
    id: "4",
    logo: "https://github.com/shadcn.png",
    title: "Startup & Innovation",
    location: "Europe",
    description: "Connect with the startup ecosystem through meetups, pitch events, and networking sessions.",
  },
  {
    id: "5",
    logo: "https://github.com/shadcn.png",
    title: "Art & Design Exhibitions",
    description: "Explore contemporary art galleries, design shows, and creative installations worldwide.",
  },
  {
    id: "6",
    logo: "https://github.com/shadcn.png",
    title: "Sports & Fitness",
    location: "Asia Pacific",
    description: "Marathon events, fitness challenges, and sports competitions for all skill levels.",
  },
];

export const localEventsByContinent: LocalEventsByContinent[] = [
  {
    continent: "Asia & Pacific",
    events: [
      { id: "1", countryCode: "JP", countryName: "Japan", eventCount: "2.5K Events" },
      { id: "2", countryCode: "AU", countryName: "Australia", eventCount: "1.8K Events" },
      { id: "3", countryCode: "SG", countryName: "Singapore", eventCount: "1.2K Events" },
      { id: "4", countryCode: "IN", countryName: "India", eventCount: "3.1K Events" },
      { id: "5", countryCode: "KR", countryName: "South Korea", eventCount: "1.5K Events" },
      { id: "6", countryCode: "NZ", countryName: "New Zealand", eventCount: "890 Events" },
      { id: "7", countryCode: "TH", countryName: "Thailand", eventCount: "1.1K Events" },
      { id: "8", countryCode: "PH", countryName: "Philippines", eventCount: "950 Events" },
    ],
  },
  {
    continent: "Europe",
    events: [
      { id: "9", countryCode: "GB", countryName: "United Kingdom", eventCount: "4.2K Events" },
      { id: "10", countryCode: "DE", countryName: "Germany", eventCount: "3.5K Events" },
      { id: "11", countryCode: "FR", countryName: "France", eventCount: "3.8K Events" },
      { id: "12", countryCode: "IT", countryName: "Italy", eventCount: "2.1K Events" },
      { id: "13", countryCode: "ES", countryName: "Spain", eventCount: "2.4K Events" },
      { id: "14", countryCode: "NL", countryName: "Netherlands", eventCount: "1.9K Events" },
      { id: "15", countryCode: "SE", countryName: "Sweden", eventCount: "1.3K Events" },
      { id: "16", countryCode: "CH", countryName: "Switzerland", eventCount: "1.5K Events" },
    ],
  },
  {
    continent: "Africa",
    events: [
      { id: "17", countryCode: "ZA", countryName: "South Africa", eventCount: "1.2K Events" },
      { id: "18", countryCode: "EG", countryName: "Egypt", eventCount: "890 Events" },
      { id: "19", countryCode: "NG", countryName: "Nigeria", eventCount: "1.5K Events" },
      { id: "20", countryCode: "KE", countryName: "Kenya", eventCount: "780 Events" },
      { id: "21", countryCode: "MA", countryName: "Morocco", eventCount: "650 Events" },
      { id: "22", countryCode: "GH", countryName: "Ghana", eventCount: "540 Events" },
    ],
  },
  {
    continent: "North America",
    events: [
      { id: "23", countryCode: "US", countryName: "United States", eventCount: "8.5K Events" },
      { id: "24", countryCode: "CA", countryName: "Canada", eventCount: "3.2K Events" },
      { id: "25", countryCode: "MX", countryName: "Mexico", eventCount: "1.8K Events" },
    ],
  },
  {
    continent: "South America",
    events: [
      { id: "26", countryCode: "BR", countryName: "Brazil", eventCount: "2.5K Events" },
      { id: "27", countryCode: "AR", countryName: "Argentina", eventCount: "1.3K Events" },
      { id: "28", countryCode: "CL", countryName: "Chile", eventCount: "890 Events" },
      { id: "29", countryCode: "CO", countryName: "Colombia", eventCount: "1.1K Events" },
      { id: "30", countryCode: "PE", countryName: "Peru", eventCount: "720 Events" },
    ],
  },
];

export const loadCategories = (): Promise<Category[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(categoriesData);
    }, 2000);
  });
};

export const loadFeaturedCalendars = (): Promise<FeaturedCalendar[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(featuredCalendarsData);
    }, 2000);
  });
};

export const loadLocalEvents = (): Promise<LocalEventsByContinent[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(localEventsByContinent);
    }, 2000);
  });
};
