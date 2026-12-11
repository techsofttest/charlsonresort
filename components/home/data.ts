export const images = {
  hero: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=2400&q=90",
  mountain:
    "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1400&q=85",
  resort:
    "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1200&q=85",
  room1:
    "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1000&q=85",
  room2:
    "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1000&q=85",
  room3:
    "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=85",
  dining:
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1400&q=85",
  tea:
    "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?auto=format&fit=crop&w=1200&q=85",
  experience:
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=85",
  attraction1:
    "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=900&q=85",
  attraction2:
    "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=85",
  attraction3:
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=85",
  gallery1:
    "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=900&q=85",
  gallery2:
    "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=900&q=85",
  gallery3:
    "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=900&q=85",
  gallery4:
    "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=85",
  gallery5:
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=85",
};

export const rooms = [
  {
    name: "Deluxe Mountain Room",
    category: "A peaceful retreat",
    price: "₹4,500",
    guests: "2 Guests",
    beds: "1 King Bed",
    image: images.room1,
    description:
      "A thoughtfully designed room with warm interiors and beautiful mountain-inspired surroundings.",
    amenities: ["Mountain views", "King bed", "Private balcony"],
  },
  {
    name: "Premium Valley Suite",
    category: "Space to unwind",
    price: "₹6,500",
    guests: "3 Guests",
    beds: "1 King Bed",
    image: images.room2,
    description:
      "An expansive suite designed for slow mornings, intimate moments and uninterrupted relaxation.",
    amenities: ["Valley views", "Living area", "Private balcony"],
  },
  {
    name: "Luxury Family Villa",
    category: "Together in nature",
    price: "₹8,500",
    guests: "4 Guests",
    beds: "2 Beds",
    image: images.room3,
    description:
      "A spacious private escape for families, with carefully considered comforts and room to breathe.",
    amenities: ["Garden views", "Spacious interiors", "Family stay"],
  },
  {
    name: "Mist View Honeymoon Suite",
    category: "Romantic sanctuary",
    price: "₹9,500",
    guests: "2 Guests",
    beds: "1 King Bed",
    image: images.resort,
    description:
      "An intimate hilltop retreat with panoramic mist-covered valley views and a private sit-out.",
    amenities: ["Panoramic views", "Private sit-out", "King bed"],
  },
];

export const attractions = [
  {
    name: "Tea Plantation Trails",
    distance: "10 mins walk · Munnar",
    image: images.attraction1,
    description: "Walk through the iconic green landscapes of Munnar.",
  },
  {
    name: "Mountain Viewpoints",
    distance: "15 mins drive · Munnar",
    image: images.attraction2,
    description: "Discover breathtaking views across the Western Ghats.",
  },
  {
    name: "Nature & Waterfalls",
    distance: "25 mins drive · Munnar",
    image: images.attraction3,
    description: "Experience the natural beauty of the surrounding region.",
  },
  {
    name: "Eravikulam National Park",
    distance: "30 mins drive · Munnar",
    image: images.mountain,
    description: "Home to rolling grasslands and the Nilgiri tahr.",
  },
  {
    name: "Mattupetty Dam",
    distance: "35 mins drive · Munnar",
    image: images.experience,
    description: "Serene waters surrounded by forested hills.",
  },
  {
    name: "Top Station",
    distance: "45 mins drive · Munnar",
    image: images.hero,
    description: "Panoramic valley views above the clouds.",
  },
];

export const gallery = [
  images.gallery1,
  images.gallery2,
  images.gallery3,
  images.gallery4,
  images.gallery5,
];

export const testimonials = [
  {
    quote:
      "Waking up to the mist rolling over the tea hills from our balcony was unforgettable. The staff made us feel completely at home.",
    name: "Arjun & Meera Nair",
    location: "Kochi, Kerala",
  },
  {
    quote:
      "Quiet, spotless rooms and incredible Kerala breakfast every morning. Exactly the peaceful mountain break we needed.",
    name: "Priya Menon",
    location: "Bengaluru, India",
  },
  {
    quote:
      "Our family loved the villa—spacious, warm, and surrounded by greenery. The team even arranged a guided morning walk through the estate.",
    name: "Rohan Deshmukh",
    location: "Mumbai, India",
  },
  {
    quote:
      "Evening tea on the terrace overlooking the valley is something I'll never forget. Cannot wait to return next monsoon.",
    name: "Elena & Mark Thomas",
    location: "London, UK",
  },
];
