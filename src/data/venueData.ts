export const VENUE_INFO = {
  name: "The Royal Palace Garden",
  monogram: "RPG",
  tagline: "Where Timeless Indian Traditions Meet Royal Celebrations",
  city: "Sehore, Madhya Pradesh",
  address:
    "Station Road, near Moti Baba Mandir, Subeshnagar, Sehore, Madhya Pradesh 466001",
  shortAddress: "Station Road, Near Moti Baba Mandir, Subeshnagar, Sehore",
  landmark: "Walking distance / 2 minutes from Sehore Railway Station",
  phoneDisplay: "+91 98260 75826",
  phoneLocal: "098260 75826",
  phoneRaw: "919826075826",
  hours: "Open Daily, 7:00 AM – 11:00 PM",
  rating: "4.4",
  reviewCount: "180+",
  ratingBadge: "★ 4.4 / 5 Rated by 180+ Families in Sehore",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=The+Royal+Palace+Garden+Station+Road+near+Moti+Baba+Mandir+Subeshnagar+Sehore+Madhya+Pradesh+466001",
  premisesNote:
    "Family-friendly, strictly alcohol-free premises dedicated to dignified traditional celebrations.",
};

export interface CorePillar {
  id: string;
  number: string;
  title: string;
  description: string;
  highlight: string;
}

export const CORE_PILLARS: CorePillar[] = [
  {
    id: "connectivity",
    number: "01",
    title: "Prime Station Road Connectivity",
    description:
      "Located minutes from Sehore Railway Station and Moti Baba Mandir, making arrival effortless for outstation relatives and elderly elders alike.",
    highlight: "2 Mins from Sehore Station",
  },
  {
    id: "multi-stage",
    number: "02",
    title: "Multi-Stage Versatility",
    description:
      "Dedicated multiple ceremonial stages let your Haldi, Mehndi, Sangeet, Baraat welcome, and Reception flow seamlessly with zero teardown delays.",
    highlight: "Parallel Ritual Hosting",
  },
  {
    id: "all-in-one",
    number: "03",
    title: "All-in-One Heritage Estate",
    description:
      "A cohesive estate uniting an expansive starlit marriage lawn, covered dining sheds, a ~9,000 sq. ft. weather-proof banquet hall, and on-site guest rooms.",
    highlight: "Lawn + 9,000 Sq. Ft. Hall",
  },
  {
    id: "vendor-freedom",
    number: "04",
    title: "Custom Vendor Freedom",
    description:
      "Entrust your feast to our seasoned in-house culinary team or freely invite your family's preferred wedding planners, decorators, and caterers.",
    highlight: "In-House or Outside Vendors",
  },
];

export interface VenueSpace {
  id: string;
  tabLabel: string;
  name: string;
  subtitle: string;
  capacity: string;
  area: string;
  setting: string;
  bestFor: string;
  description: string;
  image: string;
  imageAlt: string;
  amenities: string[];
}

export const VENUE_SPACES: VenueSpace[] = [
  {
    id: "grand-lawn",
    tabLabel: "Grand Marriage Lawn",
    name: "The Grand Marriage Lawn",
    subtitle: "Open-Air Starlit Celebrations",
    capacity: "350 – 400+ Guests",
    area: "Expansive Manicured Lawn",
    setting: "Open-Air Garden",
    bestFor: "Royal Baraat, Pheras Under the Stars & Receptions",
    description:
      "A sweeping emerald lawn framed by warm fairy-light canopies and grand floral arches. Thoughtfully proportioned for majestic Baraat processions, elevated Jaimala stages, sacred evening Pheras, and unforgettable open-air receptions.",
    image: "/images/hero-palace-lawn.jpg",
    imageAlt:
      "The Grand Marriage Lawn illuminated at dusk with golden fairy lights and royal floral mandap",
    amenities: [
      "350–400+ Floating Capacity",
      "Grand Baraat Entry Gate",
      "Custom Mandap & Jaimala Setup",
      "Ambient Fairy-Light Canopy Ready",
      "Power Backup & Acoustic Zones",
    ],
  },
  {
    id: "imperial-hall",
    tabLabel: "Imperial Banquet Hall",
    name: "The Imperial Banquet Hall",
    subtitle: "9,000 Sq. Ft. Weather-Proof Grandeur",
    capacity: "300 – 400 Guests",
    area: "~9,000 Sq. Ft. Ground Floor",
    setting: "Indoor Hall",
    bestFor: "Receptions, Engagements, Sangeet & Corporate Conferences",
    description:
      "An expansive ground-floor indoor hall spanning approximately 9,000 sq. ft., offering complete year-round comfort regardless of monsoon showers or summer warmth. Effortlessly transforms from chandelier-lit wedding receptions to formal corporate gatherings.",
    image: "/images/space-banquet-hall.jpg",
    imageAlt:
      "The Imperial Banquet Hall featuring grand crystal chandeliers, gold accents, and royal reception stage",
    amenities: [
      "~9,000 Sq. Ft. Pillar-Friendly Span",
      "Ground-Floor Wheelchair Accessible",
      "All-Weather Comfort",
      "Dedicated Elevated Stage",
      "Customizable Seating & Lighting",
    ],
  },
  {
    id: "multi-stage-pavilion",
    tabLabel: "Multi-Stage & Dining Pavilion",
    name: "Multi-Stage & Covered Dining Pavilion",
    subtitle: "Uninterrupted Ceremonies & Dining",
    capacity: "250 – 350 Seated / Buffet",
    area: "Multiple Stages + Covered Sheds",
    setting: "Semi-Covered Estate Zone",
    bestFor: "Haldi, Mehndi, Daytime Rituals & Smooth Buffet Service",
    description:
      "Engineered for the real rhythm of Indian family weddings: dedicated auxiliary ceremonial stages let decorators prepare your evening reception while your daytime Haldi, Mehndi, and covered-shed dining run without a single pause.",
    image: "/images/space-haldi-pavilion.jpg",
    imageAlt:
      "Sunlit Haldi and Mehndi ceremony pavilion with marigold drapes and covered dining sheds",
    amenities: [
      "Multiple Dedicated Ceremony Stages",
      "Spacious Weather-Shielded Dining Sheds",
      "Separate Live Counter & Chaat Bays",
      "Dedicated Kitchen & Catering Prep Zone",
      "Zero Teardown Delays Between Rituals",
    ],
  },
  {
    id: "royal-suites",
    tabLabel: "Guest Suites & Parking",
    name: "Royal Guest Suites & Parking",
    subtitle: "Hospitality, Comfort & Arrival Ease",
    capacity: "Bridal, Groom & Family Stays",
    area: "On-Site Rooms + Free Self-Parking",
    setting: "Estate Hospitality Wing",
    bestFor: "Bridal Makeup, Groom Prep & Outstation Family Convenience",
    description:
      "Restful on-site rooms give the bride, groom, and immediate elders private sanctuary just steps from the mandap. Paired with complimentary on-site parking for ~20 cars and 50+ two-wheelers plus wheelchair-accessible ground entry.",
    image: "/images/space-royal-suites.jpg",
    imageAlt:
      "Heritage bridal and family guest suite with carved teakwood furniture and warm silk furnishings",
    amenities: [
      "On-Site Bridal & Family Rooms",
      "Free Self-Parking (~20 Cars)",
      "50+ Two-Wheeler Parking Bay",
      "Wheelchair-Accessible Ground Entry",
      "2 Mins Walk to Sehore Railway Station",
    ],
  },
];

export interface CateringTier {
  id: string;
  tabLabel: string;
  title: string;
  priceTag: string;
  priceNote: string;
  badge: string;
  summary: string;
  image: string;
  courses: {
    heading: string;
    items: string[];
  }[];
}

export const CATERING_TIERS: CateringTier[] = [
  {
    id: "shahi-breakfast",
    tabLabel: "Shahi Breakfast",
    title: "Shahi Breakfast & Welcome Refreshments",
    priceTag: "Starting ~₹60 – ₹100",
    priceNote: "per plate (indicative)",
    badge: "Morning Rituals & Baraat Welcome",
    summary:
      "Warm Malwa hospitality to greet early-morning wedding guests, Haldi gatherings, and Baraat arrivals with freshly prepared local favorites and aromatic beverages.",
    image: "/images/story-hospitality-detail.jpg",
    courses: [
      {
        heading: "Signature Morning Classics",
        items: [
          "Indori Poha with Ratlami Sev, Jeeravan & Crispy Jalebi",
          "South Indian Platter: Steamed Idli, Medu Vada & Tangy Sambar",
          "Tawa Stuffed Parathas (Aloo, Paneer, Gobhi) with Fresh Curd & Pickle",
        ],
      },
      {
        heading: "Welcome Beverages & Refreshers",
        items: [
          "Kulhad Masala Chai & Elaichi Filter Coffee",
          "Kesar Badam Thandai & Rose Sherbet Welcome Mocktails",
          "Seasonal Fresh Fruit Counters & Chilled Nimbu Shikanji",
        ],
      },
    ],
  },
  {
    id: "royal-veg",
    tabLabel: "Royal Vegetarian Feast",
    title: "Royal Vegetarian Feast",
    priceTag: "Starting ~₹500",
    priceNote: "per plate (indicative)",
    badge: "Most Popular for Weddings",
    summary:
      "An abundant, celebratory multi-course North Indian & festive Malwa Thali spread crafted for traditional family weddings, engagements, and auspicious celebrations.",
    image: "/images/catering-royal-feast.jpg",
    courses: [
      {
        heading: "Welcome Chaat & Starters",
        items: [
          "Live Banarasi Chaat, Dahi Bhalla & Golgappa Counter",
          "Paneer Tikka Angara, Hara Bhara Kabab & Crispy Corn",
          "Two Seasonal Welcome Mocktails & Tomato Basil Shorba",
        ],
      },
      {
        heading: "Shahi Main Course & Breads",
        items: [
          "Shahi Paneer Lababdar, Malai Kofta & Seasonal Subzi",
          "Slow-Simmered Dal Makhani, Tadka Dal & Kashmiri Pulao",
          "Assorted Tandoori Roti, Butter Naan, Lachha Paratha & Boondi Raita",
        ],
      },
      {
        heading: "Royal Indian Desserts",
        items: [
          "Warm Moong Dal Halwa & Kesar Rasmalai",
          "Live Jalebi with Rabri & Vanilla / Butterscotch Ice Cream",
        ],
      },
    ],
  },
  {
    id: "grand-nonveg",
    tabLabel: "Grand Non-Veg & Custom",
    title: "Grand Non-Vegetarian & Custom Banquet",
    priceTag: "Starting ~₹650",
    priceNote: "per plate (indicative)",
    badge: "Bespoke Mughlai & Tandoor",
    summary:
      "A regal fusion banquet blending classic Mughlai gravies, charcoal-grilled tandoor delicacies, aromatic biryanis, and full vegetarian counterparts served in separate dedicated counters.",
    image: "/images/catering-royal-feast.jpg",
    courses: [
      {
        heading: "Tandoor & Kebab Selection",
        items: [
          "Murgh Malai Tikka, Seekh Kebab & Tandoori Platter",
          "Parallel Veg Starters: Achari Paneer Tikka & Crispy Veg Salt-n-Pepper",
        ],
      },
      {
        heading: "Mughlai & Regional Mains",
        items: [
          "Royal Dum Biryani with Burani Raita & Murgh Rogan Josh / Butter Chicken",
          "Complete Parallel Vegetarian Royal Thali & Assorted Indian Breads",
        ],
      },
      {
        heading: "Shahi Finishes",
        items: [
          "Shahi Tukda with Saffron Rabri, Hot Gulab Jamun & Paan Counter",
          "Custom Regional Specialties Tailored to Your Family's Preferences",
        ],
      },
    ],
  },
  {
    id: "space-only",
    tabLabel: "Pure Space Rental",
    title: "Pure Space Rental (Bring Your Own Vendors)",
    priceTag: "Flexible Slots",
    priceNote: "Hourly • Half-Day • Full-Day",
    badge: "100% Vendor Freedom",
    summary:
      "Prefer your trusted family halwai, wedding planner, or bespoke floral decorator? Reserve our lawn, 9,000 sq. ft. banquet hall, stages, and rooms with complete creative independence.",
    image: "/images/space-banquet-hall.jpg",
    courses: [
      {
        heading: "Flexible Booking Formats",
        items: [
          "Hourly Bookings for Intimate Ceremonies, Tilak & Corporate Meets",
          "Half-Day Morning or Evening Slots for Haldi, Mehndi & Ring Ceremonies",
          "Full-Day Exclusive Estate Access for Grand Weddings & Receptions",
        ],
      },
      {
        heading: "Included Estate Infrastructure",
        items: [
          "Full Access to Chosen Lawn / Banquet Hall / Covered Dining Sheds",
          "Outside Caterers & Outside Decorators Welcome with Dedicated Prep Bays",
          "Free On-Site Parking, On-Site Family Rooms & Housekeeping Support",
        ],
      },
    ],
  },
];

export type GalleryCategory =
  | "All"
  | "Royal Mandap & Stage"
  | "Night Lighting"
  | "Banquet Hall"
  | "Floral Decor";

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  caption: string;
  image: string;
  span: "tall" | "wide" | "square";
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  "All",
  "Royal Mandap & Stage",
  "Night Lighting",
  "Banquet Hall",
  "Floral Decor",
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    title: "Twilight Royal Mandap & Grand Lawn",
    category: "Royal Mandap & Stage",
    caption:
      "Illuminated open-air marriage lawn dressed in ivory silk, marigolds, and warm fairy lights for 400+ guests.",
    image: "/images/hero-palace-lawn.jpg",
    span: "wide",
  },
  {
    id: "g2",
    title: "Jharokha Arch Floral Mandap",
    category: "Royal Mandap & Stage",
    caption:
      "Carved sandstone-inspired arch framing fresh jasmine mogra and burnt-orange marigold cascades.",
    image: "/images/story-arch-mandap.jpg",
    span: "tall",
  },
  {
    id: "g3",
    title: "Starlit Fairy-Light Garden Reception",
    category: "Night Lighting",
    caption:
      "Canopies of warm Edison bulbs and golden candelabras transforming evening dining into a royal affair.",
    image: "/images/gallery-night-lights.jpg",
    span: "square",
  },
  {
    id: "g4",
    title: "9,000 Sq. Ft. Imperial Banquet Hall",
    category: "Banquet Hall",
    caption:
      "Crystal chandeliers, Mughal wall moldings, and plush elevated reception seating for all-weather grandeur.",
    image: "/images/space-banquet-hall.jpg",
    span: "wide",
  },
  {
    id: "g5",
    title: "Jasmine & Rose Grand Entrance Tunnel",
    category: "Floral Decor",
    caption:
      "Mirror petal walkway and chandelier-lit floral arch welcoming the Baraat and wedding guests.",
    image: "/images/gallery-floral-decor.jpg",
    span: "square",
  },
  {
    id: "g6",
    title: "Daytime Haldi & Mehndi Pavilion",
    category: "Floral Decor",
    caption:
      "Saffron silk canopies, marigold curtains, and covered dining sheds keeping daytime rituals vibrant and shaded.",
    image: "/images/space-haldi-pavilion.jpg",
    span: "square",
  },
  {
    id: "g7",
    title: "Shahi Brass Lagan Buffet Presentation",
    category: "Banquet Hall",
    caption:
      "Authentic royal culinary hospitality presented in hammered brass and silver service ware.",
    image: "/images/catering-royal-feast.jpg",
    span: "square",
  },
  {
    id: "g8",
    title: "Heritage Bridal & Family Suites",
    category: "Night Lighting",
    caption:
      "Warm sconce-lit on-site heritage rooms ensuring relaxed preparation steps from the ceremony.",
    image: "/images/space-royal-suites.jpg",
    span: "square",
  },
];

export interface Testimonial {
  id: string;
  familyName: string;
  eventType: string;
  location: string;
  rating: number;
  quote: string;
  highlightTag: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    familyName: "Rajesh & Sunita Sharma",
    eventType: "Daughter's Royal Wedding",
    location: "Sehore & Bhopal Guests",
    rating: 5,
    quote:
      "Nearly 120 of our relatives arrived by train — being barely 2 minutes from Sehore Railway Station was a blessing. Having multiple stages meant our Sangeet, Jaimala, and Pheras ran smoothly without rushing our guests.",
    highlightTag: "2 Mins from Station",
  },
  {
    id: "t2",
    familyName: "Mahendra Singh Rajput",
    eventType: "Grand Reception (380 Guests)",
    location: "Subeshnagar, Sehore",
    rating: 5,
    quote:
      "Very spacious covered dining sheds and a massive indoor banquet hall at genuinely fair, transparent pricing. The management staff was polite, attentive, and supported our family decorator seamlessly.",
    highlightTag: "Spacious & Affordable",
  },
  {
    id: "t3",
    familyName: "Dr. Pradeep & Kavita Verma",
    eventType: "Engagement & Haldi Celebration",
    location: "Sehore, MP",
    rating: 5,
    quote:
      "The on-site rooms made bridal preparation completely stress-free for our family, and the parking area accommodated all our guests comfortably. Truly one of the finest alcohol-free family venues in Sehore.",
    highlightTag: "Helpful Staff & On-Site Rooms",
  },
  {
    id: "t4",
    familyName: "Anil Kumar Jain",
    eventType: "Silver Jubilee & Family Feast",
    location: "Ashta & Sehore",
    rating: 4,
    quote:
      "Loved the flexibility to bring our own Jain halwai while using the estate's covered dining pavilion and stage lighting. Clean grounds, easy Station Road landmark near Moti Baba Mandir, and warm hospitality.",
    highlightTag: "Outside Caterer Friendly",
  },
];

export const EVENT_TYPES = [
  "Wedding",
  "Reception",
  "Engagement / Ring Ceremony",
  "Haldi / Mehndi",
  "Birthday / Anniversary",
  "Corporate Event",
] as const;

export const SESSION_SLOTS = [
  "Full Day",
  "Morning / Day Function",
  "Evening / Night Function",
] as const;

export const GUEST_COUNTS = [
  "100–200",
  "200–350",
  "350–400+",
  "Custom",
] as const;

export const CATERING_PREFERENCES = [
  "In-House Catering",
  "Outside Caterer",
  "Space Only",
] as const;
