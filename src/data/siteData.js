import {
  Armchair,
  AudioLines,
  BadgeCheck,
  BriefcaseBusiness,
  CalendarDays,
  ChefHat,
  Coffee,
  Gem,
  GlassWater,
  Headphones,
  Martini,
  Palette,
  Sparkles,
  Star,
  Utensils,
  Waves,
  Wifi,
} from "lucide-react";

export const navItems = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Menu", path: "/menu" },
  { label: "Experience", path: "/experience" },
  { label: "Gallery", path: "/gallery" },
  { label: "Reservations", path: "/reservations" },
  { label: "Contact", path: "/contact" },
  { label: "Order", path: "/order" },
];

export const heroStats = [
  { value: "4.9", label: "Guest rating" },
  { value: "18", label: "Signature rituals" },
  { value: "02", label: "Private salons" },
];

export const featuredDrinks = [
  {
    name: "Nebula Macchiato",
    description: "Single origin espresso, smoked vanilla, saffron cream, edible gold.",
    price: "$14",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=84",
  },
  {
    name: "Copper Bloom Cold Brew",
    description: "Twenty hour brew with cacao husk, orange oil, and copper tonic.",
    price: "$16",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=900&q=84",
  },
  {
    name: "Auric Matcha Cloud",
    description: "Stone milled matcha, oat velvet, pistachio mist, rose crystal.",
    price: "$15",
    image: "https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?auto=format&fit=crop&w=900&q=84",
  },
];

export const testimonials = [
  {
    quote: "Aurevia feels like a private members club disguised as a cafe. Every drink arrives like a collected artwork.",
    name: "Mira S.",
    role: "Fashion editor",
  },
  {
    quote: "The room, sound, service, and coffee are all calibrated. It is the rare place that photographs beautifully and still feels intimate.",
    name: "Dev R.",
    role: "Creative director",
  },
  {
    quote: "Our investors requested the same table twice. That says more than any pitch deck could.",
    name: "Anika L.",
    role: "Founder",
  },
];

export const timeline = [
  {
    year: "01",
    title: "Arrival",
    text: "Guests enter through a low-lit copper vestibule where scent, sound, and temperature shift into a slower tempo.",
  },
  {
    year: "02",
    title: "Selection",
    text: "The menu is presented like a collection, pairing bean origin, ceramic vessel, flavor architecture, and mood.",
  },
  {
    year: "03",
    title: "Craft",
    text: "Baristas work from an open atelier where pressure profiling, hand finishing, and plating happen in view.",
  },
  {
    year: "04",
    title: "Residency",
    text: "Every visit can move from quiet work lounge to listening night, private tasting, or after dark dessert salon.",
  },
];

export const principles = [
  { icon: Coffee, title: "Coffee As Couture", text: "Beans are selected by season, roasted in small editions, and served through signature rituals." },
  { icon: Palette, title: "Art In Motion", text: "Projection, ceramics, plating, and scent create a room that changes from morning to midnight." },
  { icon: Gem, title: "Quiet Luxury", text: "Service is precise, materials are tactile, and every object on the table earns its place." },
  { icon: Sparkles, title: "Future Warmth", text: "Technology supports the experience without making it cold, loud, or transactional." },
];

export const menuCategories = [
  {
    name: "Coffee",
    icon: Coffee,
    items: [
      { name: "Pressure Profile Espresso", price: "$9", detail: "Rotating single origin, cacao finish, mineral water pairing." },
      { name: "Velvet Flat White", price: "$11", detail: "Microfoam milk, brown butter note, porcelain service." },
      { name: "Rare Gesha Pour Over", price: "$22", detail: "Panama Gesha, jasmine, bergamot, tableside brew." },
      { name: "Noir Affogato", price: "$13", detail: "Madagascar vanilla gelato, ristretto, black sesame lace." },
    ],
  },
  {
    name: "Signature Drinks",
    icon: Martini,
    items: [
      { name: "Nebula Macchiato", price: "$14", detail: "Smoked vanilla, saffron cream, edible gold." },
      { name: "Copper Bloom Cold Brew", price: "$16", detail: "Cacao husk, citrus oil, copper tonic shimmer." },
      { name: "Auric Matcha Cloud", price: "$15", detail: "Stone matcha, pistachio mist, rose crystal." },
      { name: "Midnight Yuzu Tonic", price: "$15", detail: "Espresso tonic, yuzu, black lime, ice sphere." },
    ],
  },
  {
    name: "Desserts",
    icon: ChefHat,
    items: [
      { name: "Mirror Glaze Opera", price: "$17", detail: "Coffee ganache, almond sponge, lacquered dark cocoa." },
      { name: "Gold Leaf Tiramisu", price: "$18", detail: "Mascarpone cloud, aged rum espresso, crisp cocoa." },
      { name: "Rose Quartz Panna Cotta", price: "$16", detail: "Vanilla bean, raspberry veil, pistachio dust." },
      { name: "Black Sesame Eclair", price: "$14", detail: "Toasted sesame cream, espresso caramel, bronze shell." },
    ],
  },
  {
    name: "Breakfast",
    icon: Utensils,
    items: [
      { name: "Truffle Egg Brioche", price: "$19", detail: "Soft scramble, shaved truffle, cultured butter." },
      { name: "Smoked Salmon Mille Crepe", price: "$21", detail: "Dill creme, caviar pearls, rye crisp." },
      { name: "Kyoto Oat Parfait", price: "$13", detail: "Matcha oats, pear, sesame praline, coconut velvet." },
      { name: "Sourdough Luxe Toast", price: "$15", detail: "Whipped ricotta, fig lacquer, pistachio oil." },
    ],
  },
  {
    name: "Premium Specials",
    icon: Star,
    items: [
      { name: "Founder Tasting Flight", price: "$42", detail: "Three rare coffees, paired bites, sensory notes." },
      { name: "Private Dessert Ritual", price: "$58", detail: "Two signature drinks, plated patisserie, reserved lounge." },
      { name: "Caviar Croissant Service", price: "$48", detail: "Warm laminated croissant, creme fraiche, ossetra caviar." },
      { name: "After Dark Pairing", price: "$36", detail: "Coffee mocktail, chocolate course, listening room seat." },
    ],
  },
];

export const experiences = [
  {
    icon: Armchair,
    title: "Lounge Seating",
    text: "Low velvet banquettes, sculptural lighting, and private conversation spacing for lingering.",
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=84",
  },
  {
    icon: AudioLines,
    title: "Music Nights",
    text: "Vinyl selectors, ambient jazz, and late service menus built for an after dark audience.",
    image: "https://images.unsplash.com/photo-1521337581100-8ca9a73a5f79?auto=format&fit=crop&w=1200&q=84",
  },
  {
    icon: BriefcaseBusiness,
    title: "Workspace Zones",
    text: "Quiet tables with soft power access, privacy panels, and concierge ordering.",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=84",
  },
  {
    icon: CalendarDays,
    title: "Private Bookings",
    text: "Founder breakfasts, product reveals, tastings, and intimate celebrations with bespoke menus.",
    image: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=1200&q=84",
  },
];

export const galleryImages = [
  { title: "Copper espresso bar", span: "tall", image: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=900&q=86" },
  { title: "Mirror glaze dessert", span: "short", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=86" },
  { title: "Listening lounge", span: "medium", image: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=900&q=86" },
  { title: "Signature pour", span: "medium", image: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=900&q=86" },
  { title: "Private salon", span: "tall", image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=900&q=86" },
  { title: "Morning atelier", span: "short", image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=86" },
  { title: "Dessert theatre", span: "medium", image: "https://images.unsplash.com/photo-1523942839745-7848c839b661?auto=format&fit=crop&w=900&q=86" },
  { title: "Late service", span: "short", image: "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?auto=format&fit=crop&w=900&q=86" },
  { title: "Table ritual", span: "medium", image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=86" },
];

export const orderProducts = [
  { id: 1, name: "Nebula Macchiato", category: "Signature", price: 14, image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=700&q=84" },
  { id: 2, name: "Gold Leaf Tiramisu", category: "Dessert", price: 18, image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=700&q=84" },
  { id: 3, name: "Founder Flight", category: "Premium", price: 42, image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=700&q=84" },
  { id: 4, name: "Truffle Egg Brioche", category: "Breakfast", price: 19, image: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=700&q=84" },
  { id: 5, name: "Copper Bloom Cold Brew", category: "Signature", price: 16, image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=700&q=84" },
  { id: 6, name: "After Dark Pairing", category: "Combo", price: 36, image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=700&q=84" },
];

export const serviceSignals = [
  { icon: BadgeCheck, label: "Priority concierge" },
  { icon: Wifi, label: "Private fiber booths" },
  { icon: Headphones, label: "Listening salon" },
  { icon: Waves, label: "Scent choreography" },
  { icon: GlassWater, label: "Mineral pairings" },
];
