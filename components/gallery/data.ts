import { images } from "@/components/home/data";

export type GalleryItem = {
  src: string;
  title: string;
  category: "Resort" | "Rooms" | "Dining" | "Nature";
  date: string;
};

export const allGalleryItems: GalleryItem[] = [
  { src: images.hero, title: "Charlson Resort Exterior", category: "Resort", date: "Dec 2026" },
  { src: images.mountain, title: "Munnar Tea Hills", category: "Nature", date: "Nov 2026" },
  { src: images.resort, title: "Mountain Deck & Lawns", category: "Resort", date: "Nov 2026" },
  { src: images.room1, title: "Deluxe Mountain Room", category: "Rooms", date: "Oct 2026" },
  { src: images.room2, title: "Premium Valley Suite", category: "Rooms", date: "Oct 2026" },
  { src: images.room3, title: "Luxury Family Villa", category: "Rooms", date: "Sep 2026" },
  { src: images.dining, title: "All-Day Dining", category: "Dining", date: "Sep 2026" },
  { src: images.tea, title: "Tea Lounge & Terrace", category: "Dining", date: "Aug 2026" },
  { src: images.experience, title: "Western Ghats Mist", category: "Nature", date: "Aug 2026" },
  { src: images.attraction1, title: "Tea Plantation Trails", category: "Nature", date: "Jul 2026" },
  { src: images.attraction2, title: "Valley Viewpoints", category: "Nature", date: "Jul 2026" },
  { src: images.attraction3, title: "Highland Waterfalls", category: "Nature", date: "Jun 2026" },
];

export const categories = ["All", "Resort", "Rooms", "Dining", "Nature"] as const;
