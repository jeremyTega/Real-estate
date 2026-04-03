export interface Property {
  id: string;
  name: string;
  location: string;
  country: string;
  price: number;
  pricePerUnit: number;
  totalUnits: number;
  availableUnits: number;
  type: "whole" | "units";
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  description: string;
  features: string[];
  images: string[];
}

export const properties: Property[] = [

  // ── USA ─────────────────────────────────────────────────────────────────────
  {
    id: "beverly-hills-mansion",
    name: "Beverly Hills Luxury Mansion",
    location: "Beverly Hills, California",
    country: "USA",
    price: 12500000, pricePerUnit: 125000, totalUnits: 100, availableUnits: 34,
    type: "units", bedrooms: 8, bathrooms: 10, sqft: 15000,
    description: "An exquisite Mediterranean-style mansion nestled in the prestigious Beverly Hills. Features panoramic city views, infinity pool, home theater, and wine cellar.",
    features: ["Infinity Pool", "Home Theater", "Wine Cellar", "Smart Home", "Guest House", "Tennis Court"],
    images: ["/properties/beverly-hills-1.jpg","/properties/beverly-hills-2.jpg","/properties/beverly-hills-3.jpg","/properties/beverly-hills-4.jpg","/properties/beverly-hills-5.jpg"]
  },
  {
    id: "miami-beach-penthouse",
    name: "Miami Beach Ocean Penthouse",
    location: "Miami Beach, Florida",
    country: "USA",
    price: 8900000, pricePerUnit: 89000, totalUnits: 100, availableUnits: 67,
    type: "units", bedrooms: 5, bathrooms: 6, sqft: 8500,
    description: "Stunning oceanfront penthouse with floor-to-ceiling windows offering breathtaking Atlantic Ocean views. Private rooftop terrace with plunge pool.",
    features: ["Ocean Views", "Private Terrace", "Plunge Pool", "Concierge Service", "Spa Access", "Private Elevator"],
    images: ["/properties/miami-1.jpg","/properties/miami-2.jpg","/properties/miami-3.jpg","/properties/miami-4.jpg","/properties/miami-5.jpg"]
  },
  {
    id: "manhattan-townhouse",
    name: "Upper East Side Townhouse",
    location: "Manhattan, New York",
    country: "USA",
    price: 18500000, pricePerUnit: 185000, totalUnits: 100, availableUnits: 12,
    type: "units", bedrooms: 6, bathrooms: 7, sqft: 9200,
    description: "Historic brownstone townhouse on Manhattan's prestigious Upper East Side. Fully renovated with modern amenities while preserving classic architectural details.",
    features: ["Garden", "Roof Terrace", "Wine Room", "Library", "Home Gym", "Staff Quarters"],
    images: ["/properties/manhattan-1.jpg","/properties/manhattan-2.jpg","/properties/manhattan-3.jpg","/properties/manhattan-4.jpg","/properties/manhattan-5.jpg"]
  },
  {
    id: "malibu-beach-house",
    name: "Malibu Beachfront Estate",
    location: "Malibu, California",
    country: "USA",
    price: 22000000, pricePerUnit: 220000, totalUnits: 100, availableUnits: 45,
    type: "units", bedrooms: 7, bathrooms: 9, sqft: 12000,
    description: "Iconic beachfront property with direct beach access. Contemporary architecture with walls of glass framing Pacific Ocean sunsets.",
    features: ["Private Beach", "Outdoor Kitchen", "Fire Pit", "Meditation Room", "Recording Studio", "Helipad"],
    images: ["/properties/malibu-1.jpg","/properties/malibu-2.jpg","/properties/malibu-3.jpg","/properties/malibu-4.jpg","/properties/malibu-5.jpg"]
  },
  {
    id: "aspen-ski-chalet",
    name: "Aspen Mountain Ski Chalet",
    location: "Aspen, Colorado",
    country: "USA",
    price: 15000000, pricePerUnit: 150000, totalUnits: 100, availableUnits: 78,
    type: "units", bedrooms: 6, bathrooms: 8, sqft: 11000,
    description: "Ski-in/ski-out luxury chalet with spectacular mountain views. Features heated outdoor pool, spa, and gourmet chef's kitchen.",
    features: ["Ski-in/Ski-out", "Hot Tub", "Sauna", "Boot Room", "Game Room", "Heated Driveway"],
    images: ["/properties/aspen-1.jpg","/properties/aspen-2.jpg","/properties/aspen-3.jpg","/properties/aspen-4.jpg","/properties/aspen-5.jpg"]
  },
  {
    id: "hamptons-estate",
    name: "Hamptons Waterfront Estate",
    location: "East Hampton, New York",
    country: "USA",
    price: 28000000, pricePerUnit: 280000, totalUnits: 100, availableUnits: 23,
    type: "units", bedrooms: 9, bathrooms: 12, sqft: 18000,
    description: "Magnificent waterfront compound on 5 acres with private dock. Classic Hamptons architecture with modern luxury amenities.",
    features: ["Private Dock", "Pool House", "Tennis Court", "Horse Stable", "Guest Cottage", "Helicopter Pad"],
    images: ["/properties/hamptons-1.jpg","/properties/hamptons-2.jpg","/properties/hamptons-3.jpg","/properties/hamptons-4.jpg","/properties/hamptons-5.jpg"]
  },
  {
    id: "san-francisco-victorian",
    name: "Pacific Heights Victorian",
    location: "San Francisco, California",
    country: "USA",
    price: 9800000, pricePerUnit: 98000, totalUnits: 100, availableUnits: 56,
    type: "units", bedrooms: 5, bathrooms: 5, sqft: 6800,
    description: "Restored Victorian masterpiece in Pacific Heights with Golden Gate Bridge views. Original details combined with contemporary updates.",
    features: ["Bay Views", "Garden", "Wine Cellar", "Chef Kitchen", "Period Details", "Garage"],
    images: ["/properties/sf-1.jpg","/properties/sf-2.jpg","/properties/sf-3.jpg","/properties/sf-4.jpg","/properties/sf-5.jpg"]
  },
  {
    id: "austin-modern",
    name: "Austin Hill Country Modern",
    location: "Austin, Texas",
    country: "USA",
    price: 5500000, pricePerUnit: 55000, totalUnits: 100, availableUnits: 89,
    type: "units", bedrooms: 5, bathrooms: 6, sqft: 7500,
    description: "Contemporary masterpiece in Austin's hill country. Floor-to-ceiling windows showcase the stunning Texas landscape.",
    features: ["Infinity Pool", "Outdoor Living", "Home Office", "4-Car Garage", "Guest Suite", "Lake Access"],
    images: ["/properties/austin-1.jpg","/properties/austin-2.jpg","/properties/austin-3.jpg","/properties/austin-4.jpg","/properties/austin-5.jpg"]
  },
  {
    id: "scottsdale-desert",
    name: "Scottsdale Desert Contemporary",
    location: "Scottsdale, Arizona",
    country: "USA",
    price: 7200000, pricePerUnit: 72000, totalUnits: 100, availableUnits: 66,
    type: "units", bedrooms: 5, bathrooms: 6, sqft: 8200,
    description: "Architectural masterpiece seamlessly blending indoor-outdoor desert living. Negative-edge pool with mountain views.",
    features: ["Desert Views", "Infinity Pool", "Outdoor Kitchen", "Golf Course", "Spa", "4-Car Garage"],
    images: ["/properties/scottsdale-1.jpg","/properties/scottsdale-2.jpg","/properties/scottsdale-3.jpg","/properties/scottsdale-4.jpg","/properties/scottsdale-5.jpg"]
  },
  {
    id: "seattle-waterfront",
    name: "Seattle Waterfront Modern",
    location: "Seattle, Washington",
    country: "USA",
    price: 11000000, pricePerUnit: 110000, totalUnits: 100, availableUnits: 48,
    type: "units", bedrooms: 5, bathrooms: 6, sqft: 7200,
    description: "Ultra-modern waterfront residence with Mount Rainier and Puget Sound views. Smart home technology throughout.",
    features: ["Mountain Views", "Waterfront", "Private Dock", "Wine Room", "Home Theater", "EV Charging"],
    images: ["/properties/seattle-1.jpg","/properties/seattle-2.jpg","/properties/seattle-3.jpg","/properties/seattle-4.jpg","/properties/seattle-5.jpg"]
  },
  {
    id: "chicago-penthouse",
    name: "Chicago Gold Coast Penthouse",
    location: "Gold Coast, Chicago",
    country: "USA",
    price: 9500000, pricePerUnit: 95000, totalUnits: 100, availableUnits: 41,
    type: "units", bedrooms: 4, bathrooms: 5, sqft: 6000,
    description: "Stunning penthouse with panoramic Lake Michigan and city skyline views. Floor-to-ceiling windows and private terrace.",
    features: ["Lake Views", "City Views", "Terrace", "Concierge", "Pool", "Fitness Center"],
    images: ["/properties/chicago-1.jpg","/properties/chicago-2.jpg","/properties/chicago-3.jpg","/properties/chicago-4.jpg","/properties/chicago-5.jpg"]
  },
  {
    id: "vegas-mansion",
    name: "Las Vegas Strip View Mansion",
    location: "Las Vegas, Nevada",
    country: "USA",
    price: 6800000, pricePerUnit: 68000, totalUnits: 100, availableUnits: 77,
    type: "units", bedrooms: 6, bathrooms: 8, sqft: 9800,
    description: "Ultra-modern mansion with spectacular Las Vegas Strip views. Features resort-style pool, outdoor entertainment area, and smart home.",
    features: ["Strip Views", "Resort Pool", "Outdoor Kitchen", "Home Theater", "Game Room", "Putting Green"],
    images: ["/properties/vegas-1.jpg","/properties/vegas-2.jpg","/properties/vegas-3.jpg","/properties/vegas-4.jpg","/properties/vegas-5.jpg"]
  },
  {
    id: "boston-beacon-hill",
    name: "Beacon Hill Historic Townhouse",
    location: "Beacon Hill, Boston",
    country: "USA",
    price: 8200000, pricePerUnit: 82000, totalUnits: 100, availableUnits: 33,
    type: "units", bedrooms: 5, bathrooms: 5, sqft: 5500,
    description: "Immaculately restored Federal-style townhouse on one of Boston's most prestigious streets. Private garden and garage.",
    features: ["Historic Details", "Garden", "Garage", "Wine Cellar", "Library", "Roof Deck"],
    images: ["/properties/boston-1.jpg","/properties/boston-2.jpg","/properties/boston-3.jpg","/properties/boston-4.jpg","/properties/boston-5.jpg"]
  },

  // ── UK ──────────────────────────────────────────────────────────────────────
  {
    id: "london-mayfair",
    name: "Mayfair Georgian Townhouse",
    location: "Mayfair, London",
    country: "UK",
    price: 35000000, pricePerUnit: 350000, totalUnits: 100, availableUnits: 8,
    type: "units", bedrooms: 7, bathrooms: 8, sqft: 10500,
    description: "Magnificent Grade II listed Georgian townhouse in the heart of Mayfair. Impeccably restored with private garden and mews house.",
    features: ["Private Garden", "Mews House", "Staff Flat", "Lift", "Wine Cellar", "Secure Parking"],
    images: ["/properties/mayfair-1.jpg","/properties/mayfair-2.jpg","/properties/mayfair-3.jpg","/properties/mayfair-4.jpg","/properties/mayfair-5.jpg"]
  },
  {
    id: "kensington-penthouse",
    name: "Kensington Palace Gardens Penthouse",
    location: "Kensington, London",
    country: "UK",
    price: 42000000, pricePerUnit: 420000, totalUnits: 100, availableUnits: 5,
    type: "units", bedrooms: 5, bathrooms: 6, sqft: 8000,
    description: "Ultra-exclusive penthouse overlooking Kensington Palace Gardens. Features wrap-around terrace and bulletproof windows.",
    features: ["Palace Views", "24hr Security", "Spa", "Cinema Room", "Wine Room", "Private Lift"],
    images: ["/properties/kensington-1.jpg","/properties/kensington-2.jpg","/properties/kensington-3.jpg","/properties/kensington-4.jpg","/properties/kensington-5.jpg"]
  },
  {
    id: "cotswolds-manor",
    name: "Cotswolds Country Manor",
    location: "Gloucestershire, Cotswolds",
    country: "UK",
    price: 12000000, pricePerUnit: 120000, totalUnits: 100, availableUnits: 42,
    type: "units", bedrooms: 10, bathrooms: 12, sqft: 15000,
    description: "Stunning 17th-century manor house set in 50 acres of Cotswolds countryside. Features formal gardens, lake, and guest cottages.",
    features: ["50 Acres", "Lake", "Stables", "Tennis Court", "Walled Garden", "Staff Cottage"],
    images: ["/properties/cotswolds-1.jpg","/properties/cotswolds-2.jpg","/properties/cotswolds-3.jpg","/properties/cotswolds-4.jpg","/properties/cotswolds-5.jpg"]
  },
  {
    id: "chelsea-house",
    name: "Chelsea Embankment House",
    location: "Chelsea, London",
    country: "UK",
    price: 25000000, pricePerUnit: 250000, totalUnits: 100, availableUnits: 18,
    type: "units", bedrooms: 6, bathrooms: 7, sqft: 8500,
    description: "Exceptional Victorian house on the prestigious Chelsea Embankment with Thames river views. South-facing garden and coach house.",
    features: ["Thames Views", "Garden", "Coach House", "Wine Cellar", "Gym", "Secure Parking"],
    images: ["/properties/chelsea-1.jpg","/properties/chelsea-2.jpg","/properties/chelsea-3.jpg","/properties/chelsea-4.jpg","/properties/chelsea-5.jpg"]
  },
  {
    id: "edinburgh-castle-view",
    name: "Edinburgh New Town Residence",
    location: "Edinburgh, Scotland",
    country: "UK",
    price: 6500000, pricePerUnit: 65000, totalUnits: 100, availableUnits: 71,
    type: "units", bedrooms: 5, bathrooms: 4, sqft: 5500,
    description: "Elegant Georgian residence in Edinburgh's New Town with views of Edinburgh Castle. Beautifully preserved period features throughout.",
    features: ["Castle Views", "Garden", "Period Features", "Wine Cellar", "Parking", "Cellar Storage"],
    images: ["/properties/edinburgh-1.jpg","/properties/edinburgh-2.jpg","/properties/edinburgh-3.jpg","/properties/edinburgh-4.jpg","/properties/edinburgh-5.jpg"]
  },
  {
    id: "surrey-estate",
    name: "Surrey Country Estate",
    location: "Surrey, England",
    country: "UK",
    price: 18500000, pricePerUnit: 185000, totalUnits: 100, availableUnits: 27,
    type: "units", bedrooms: 8, bathrooms: 10, sqft: 14000,
    description: "Magnificent country estate set in 30 acres of manicured grounds. Features indoor pool, tennis court, and staff accommodation.",
    features: ["30 Acres", "Indoor Pool", "Tennis Court", "Stables", "Lake", "Staff Wing"],
    images: ["/properties/surrey-1.jpg","/properties/surrey-2.jpg","/properties/surrey-3.jpg","/properties/surrey-4.jpg","/properties/surrey-5.jpg"]
  },
  {
    id: "notting-hill",
    name: "Notting Hill Family Home",
    location: "Notting Hill, London",
    country: "UK",
    price: 15000000, pricePerUnit: 150000, totalUnits: 100, availableUnits: 35,
    type: "units", bedrooms: 6, bathrooms: 5, sqft: 6200,
    description: "Charming stucco-fronted house on a premier Notting Hill garden square. Beautifully designed interiors with private garden.",
    features: ["Garden Square", "Private Garden", "Lower Ground Pool", "Wine Cellar", "Gym", "Cinema"],
    images: ["/properties/notting-1.jpg","/properties/notting-2.jpg","/properties/notting-3.jpg","/properties/notting-4.jpg","/properties/notting-5.jpg"]
  },
  {
    id: "bath-georgian",
    name: "Bath Royal Crescent Apartment",
    location: "Bath, England",
    country: "UK",
    price: 4500000, pricePerUnit: 45000, totalUnits: 100, availableUnits: 68,
    type: "units", bedrooms: 3, bathrooms: 3, sqft: 3200,
    description: "Elegant apartment in the iconic Royal Crescent. Grade I listed building with beautifully preserved Georgian features.",
    features: ["Royal Crescent Views", "Period Features", "Communal Gardens", "Parking", "Wine Storage", "Concierge"],
    images: ["/properties/bath-1.jpg","/properties/bath-2.jpg","/properties/bath-3.jpg","/properties/bath-4.jpg","/properties/bath-5.jpg"]
  },

  // ── Canada ──────────────────────────────────────────────────────────────────
  {
    id: "vancouver-waterfront",
    name: "Vancouver Coal Harbour Penthouse",
    location: "Coal Harbour, Vancouver",
    country: "Canada",
    price: 16000000, pricePerUnit: 160000, totalUnits: 100, availableUnits: 38,
    type: "units", bedrooms: 4, bathrooms: 5, sqft: 6500,
    description: "Spectacular waterfront penthouse with panoramic views of mountains, ocean, and Stanley Park. Private rooftop with hot tub.",
    features: ["Mountain Views", "Ocean Views", "Rooftop Terrace", "Concierge", "Pool", "Private Marina"],
    images: ["/properties/vancouver-1.jpg","/properties/vancouver-2.jpg","/properties/vancouver-3.jpg","/properties/vancouver-4.jpg","/properties/vancouver-5.jpg"]
  },
  {
    id: "toronto-yorkville",
    name: "Yorkville Boutique Residence",
    location: "Yorkville, Toronto",
    country: "Canada",
    price: 8500000, pricePerUnit: 85000, totalUnits: 100, availableUnits: 52,
    type: "units", bedrooms: 4, bathrooms: 5, sqft: 5800,
    description: "Luxury condominium in Toronto's most exclusive neighborhood. Designer finishes throughout with stunning CN Tower views.",
    features: ["CN Tower Views", "Concierge", "Spa Access", "Wine Storage", "Valet Parking", "Private Terrace"],
    images: ["/properties/toronto-1.jpg","/properties/toronto-2.jpg","/properties/toronto-3.jpg","/properties/toronto-4.jpg","/properties/toronto-5.jpg"]
  },
  {
    id: "whistler-ski-lodge",
    name: "Whistler Mountain Lodge",
    location: "Whistler, British Columbia",
    country: "Canada",
    price: 9200000, pricePerUnit: 92000, totalUnits: 100, availableUnits: 61,
    type: "units", bedrooms: 6, bathrooms: 7, sqft: 8000,
    description: "Premier ski-in/ski-out lodge at Whistler Blackcomb. Rustic luxury with modern amenities and world-class skiing at your door.",
    features: ["Ski-in/Ski-out", "Hot Tub", "Sauna", "Games Room", "Boot Room", "Heated Floors"],
    images: ["/properties/whistler-1.jpg","/properties/whistler-2.jpg","/properties/whistler-3.jpg","/properties/whistler-4.jpg","/properties/whistler-5.jpg"]
  },
  {
    id: "montreal-penthouse",
    name: "Montreal Golden Square Mile Penthouse",
    location: "Montreal, Quebec",
    country: "Canada",
    price: 5800000, pricePerUnit: 58000, totalUnits: 100, availableUnits: 84,
    type: "units", bedrooms: 4, bathrooms: 4, sqft: 4800,
    description: "Sophisticated penthouse in Montreal's historic Golden Square Mile. Combines heritage architecture with contemporary design.",
    features: ["City Views", "Terrace", "Wine Cellar", "24hr Doorman", "Gym", "Garage"],
    images: ["/properties/montreal-1.jpg","/properties/montreal-2.jpg","/properties/montreal-3.jpg","/properties/montreal-4.jpg","/properties/montreal-5.jpg"]
  },
  {
    id: "muskoka-lakehouse",
    name: "Muskoka Lakefront Estate",
    location: "Lake Rosseau, Muskoka",
    country: "Canada",
    price: 12500000, pricePerUnit: 125000, totalUnits: 100, availableUnits: 29,
    type: "units", bedrooms: 7, bathrooms: 8, sqft: 10000,
    description: "Magnificent lakefront estate on Lake Rosseau. Private dock, boathouse, and cottage on 5 acres of pristine Muskoka wilderness.",
    features: ["Private Dock", "Boathouse", "Guest Cottage", "Tennis Court", "Beach", "5 Acres"],
    images: ["/properties/muskoka-1.jpg","/properties/muskoka-2.jpg","/properties/muskoka-3.jpg","/properties/muskoka-4.jpg","/properties/muskoka-5.jpg"]
  },
  {
    id: "calgary-ranch",
    name: "Calgary Luxury Ranch Estate",
    location: "Calgary, Alberta",
    country: "Canada",
    price: 7800000, pricePerUnit: 78000, totalUnits: 100, availableUnits: 93,
    type: "whole", bedrooms: 6, bathrooms: 7, sqft: 9500,
    description: "Spectacular ranch estate on 100 acres with Rocky Mountain views. Features equestrian facilities and guest house.",
    features: ["100 Acres", "Mountain Views", "Stables", "Arena", "Guest House", "Workshop"],
    images: ["/properties/calgary-1.jpg","/properties/calgary-2.jpg","/properties/calgary-3.jpg","/properties/calgary-4.jpg","/properties/calgary-5.jpg"]
  },
  {
    id: "victoria-oceanfront",
    name: "Victoria Oceanfront Estate",
    location: "Victoria, British Columbia",
    country: "Canada",
    price: 14500000, pricePerUnit: 145000, totalUnits: 100, availableUnits: 44,
    type: "units", bedrooms: 6, bathrooms: 7, sqft: 9200,
    description: "Spectacular oceanfront estate with sweeping views of the Strait of Juan de Fuca. Private beach and deep-water moorage.",
    features: ["Ocean Views", "Private Beach", "Deep-Water Moorage", "Pool", "Tennis Court", "Guest House"],
    images: ["/properties/victoria-1.jpg","/properties/victoria-2.jpg","/properties/victoria-3.jpg","/properties/victoria-4.jpg","/properties/victoria-5.jpg"]
  },
  {
    id: "ottawa-embassy",
    name: "Ottawa Rockcliffe Park Mansion",
    location: "Rockcliffe Park, Ottawa",
    country: "Canada",
    price: 6200000, pricePerUnit: 62000, totalUnits: 100, availableUnits: 79,
    type: "units", bedrooms: 6, bathrooms: 6, sqft: 7800,
    description: "Prestigious residence in Ottawa's embassy district. Classic architecture on park-like grounds with stunning gardens.",
    features: ["Embassy District", "Pool", "Tennis Court", "Gardens", "Guest Suite", "Wine Cellar"],
    images: ["/properties/ottawa-1.jpg","/properties/ottawa-2.jpg","/properties/ottawa-3.jpg","/properties/ottawa-4.jpg","/properties/ottawa-5.jpg"]
  },

  // ── NEW — $20K–$30K per unit ─────────────────────────────────────────────────
  {
    id: "bali-villa",
    name: "Bali Jungle Pool Villa",
    location: "Ubud, Bali",
    country: "Indonesia",
    price: 2800000, pricePerUnit: 28000, totalUnits: 100, availableUnits: 74,
    type: "units", bedrooms: 5, bathrooms: 5, sqft: 5500,
    description: "Breathtaking jungle villa perched above Ubud's river gorge. Infinity pool disappears into the rainforest canopy with authentic Balinese architecture throughout.",
    features: ["Infinity Pool", "Jungle Views", "Balinese Architecture", "Spa Pavilion", "Rice Terrace Views", "Private Chef"],
    images: ["/properties/bali-villa-1.jpg","/properties/bali-villa-2.jpg","/properties/bali-villa-3.jpg","/properties/bali-villa-4.jpg","/properties/bali-villa-5.jpg"]
  },
  {
    id: "tulum-beachfront",
    name: "Tulum Beachfront Eco Villa",
    location: "Tulum, Mexico",
    country: "Mexico",
    price: 2500000, pricePerUnit: 25000, totalUnits: 100, availableUnits: 81,
    type: "units", bedrooms: 4, bathrooms: 4, sqft: 4200,
    description: "Stunning eco-luxury villa steps from Tulum's turquoise Caribbean waters. Sustainable design with cenote access and rooftop yoga deck.",
    features: ["Beachfront", "Cenote Access", "Rooftop Yoga Deck", "Eco-Design", "Private Pool", "Jungle Garden"],
    images: ["/properties/tulum-1.jpg","/properties/tulum-2.jpg","/properties/tulum-3.jpg","/properties/tulum-4.jpg","/properties/tulum-5.jpg"]
  },
  {
    id: "phuket-villa",
    name: "Phuket Hillside Ocean Villa",
    location: "Kamala, Phuket",
    country: "Thailand",
    price: 2200000, pricePerUnit: 22000, totalUnits: 100, availableUnits: 88,
    type: "units", bedrooms: 4, bathrooms: 4, sqft: 4800,
    description: "Magnificent hillside villa with sweeping Andaman Sea views. Features tiered infinity pool, open-plan tropical living, and direct beach club access.",
    features: ["Sea Views", "Infinity Pool", "Beach Club Access", "Tropical Garden", "Smart Home", "Concierge"],
    images: ["/properties/phuket-1.jpg","/properties/phuket-2.jpg","/properties/phuket-3.jpg","/properties/phuket-4.jpg","/properties/phuket-5.jpg"]
  },
  {
    id: "marrakech-riad",
    name: "Marrakech Luxury Riad",
    location: "Medina, Marrakech",
    country: "Morocco",
    price: 2000000, pricePerUnit: 20000, totalUnits: 100, availableUnits: 92,
    type: "units", bedrooms: 6, bathrooms: 6, sqft: 6000,
    description: "Exquisitely restored 18th-century riad in the heart of Marrakech's ancient medina. Mosaic courtyards, rooftop terrace with Atlas Mountain views, and traditional hammam.",
    features: ["Mosaic Courtyard", "Rooftop Terrace", "Traditional Hammam", "Atlas Mountain Views", "Private Chef", "Historic Medina"],
    images: ["/properties/marrakech-1.jpg","/properties/marrakech-2.jpg","/properties/marrakech-3.jpg","/properties/marrakech-4.jpg","/properties/marrakech-5.jpg"]
  },
  {
    id: "costa-rica-jungle",
    name: "Costa Rica Rainforest Retreat",
    location: "Manuel Antonio, Costa Rica",
    country: "Costa Rica",
    price: 2300000, pricePerUnit: 23000, totalUnits: 100, availableUnits: 86,
    type: "units", bedrooms: 4, bathrooms: 4, sqft: 4000,
    description: "Spectacular rainforest villa overlooking the Pacific Ocean and Manuel Antonio National Park. Wake to howler monkeys and scarlet macaws in this sustainable luxury retreat.",
    features: ["Ocean Views", "Rainforest Setting", "Infinity Pool", "Wildlife Sanctuary", "Solar Power", "Private Waterfall"],
    images: ["/properties/costa-rica-1.jpg","/properties/costa-rica-2.jpg","/properties/costa-rica-3.jpg","/properties/costa-rica-4.jpg","/properties/costa-rica-5.jpg"]
  },
  {
    id: "queenstown-lodge",
    name: "Queenstown Alpine Lodge",
    location: "Queenstown, New Zealand",
    country: "New Zealand",
    price: 2900000, pricePerUnit: 29000, totalUnits: 100, availableUnits: 67,
    type: "units", bedrooms: 5, bathrooms: 5, sqft: 5200,
    description: "World-class alpine lodge perched above Lake Wakatipu with The Remarkables mountain range as backdrop. Year-round adventure hub for skiing, bungee, and lake activities.",
    features: ["Lake Views", "Mountain Views", "Ski Access", "Adventure Hub", "Heated Pool", "Wine Cellar"],
    images: ["/properties/queenstown-1.jpg","/properties/queenstown-2.jpg","/properties/queenstown-3.jpg","/properties/queenstown-4.jpg","/properties/queenstown-5.jpg"]
  },
  {
    id: "cape-town-villa",
    name: "Cape Town Clifton Villa",
    location: "Clifton, Cape Town",
    country: "South Africa",
    price: 2600000, pricePerUnit: 26000, totalUnits: 100, availableUnits: 79,
    type: "units", bedrooms: 5, bathrooms: 5, sqft: 5800,
    description: "Iconic clifftop villa above one of the world's most beautiful beaches. Uninterrupted Atlantic Ocean views, heated pool, and direct beach access via private funicular.",
    features: ["Atlantic Views", "Private Funicular", "Clifton Beach Access", "Heated Pool", "Wine Room", "Table Mountain Views"],
    images: ["/properties/cape-town-1.jpg","/properties/cape-town-2.jpg","/properties/cape-town-3.jpg","/properties/cape-town-4.jpg","/properties/cape-town-5.jpg"]
  },
  {
    id: "maldives-overwater",
    name: "Maldives Overwater Villa",
    location: "North Malé Atoll, Maldives",
    country: "Maldives",
    price: 2700000, pricePerUnit: 27000, totalUnits: 100, availableUnits: 73,
    type: "units", bedrooms: 3, bathrooms: 3, sqft: 3500,
    description: "Iconic overwater villa perched above the crystal-clear Indian Ocean lagoon. Glass floor panels reveal vibrant coral reefs below, with your own private infinity pool and direct ladder into the sea.",
    features: ["Overwater", "Glass Floor", "Private Pool", "Coral Reef Access", "Butler Service", "Sunset Views"],
    images: ["/properties/maldives-1.jpg","/properties/maldives-2.jpg","/properties/maldives-3.jpg","/properties/maldives-4.jpg","/properties/maldives-5.jpg"]
  },
  {
    id: "sri-lanka-tea-estate",
    name: "Sri Lanka Tea Estate Villa",
    location: "Nuwara Eliya, Sri Lanka",
    country: "Sri Lanka",
    price: 2100000, pricePerUnit: 21000, totalUnits: 100, availableUnits: 91,
    type: "units", bedrooms: 6, bathrooms: 6, sqft: 7000,
    description: "Colonial-era planter's bungalow set among rolling tea estates in Sri Lanka's cool hill country. Wraparound verandas, working tea factory tours, and world's most scenic train ride at your doorstep.",
    features: ["Tea Estate Views", "Colonial Architecture", "Veranda", "Tea Factory Tours", "Cool Climate", "Mountain Views"],
    images: ["/properties/sri-lanka-1.jpg","/properties/sri-lanka-2.jpg","/properties/sri-lanka-3.jpg","/properties/sri-lanka-4.jpg","/properties/sri-lanka-5.jpg"]
  },
  {
    id: "cartagena-mansion",
    name: "Cartagena Old Town Mansion",
    location: "Old Town, Cartagena",
    country: "Colombia",
    price: 2400000, pricePerUnit: 24000, totalUnits: 100, availableUnits: 83,
    type: "units", bedrooms: 7, bathrooms: 7, sqft: 8000,
    description: "Magnificently restored colonial mansion in Cartagena's UNESCO-listed walled city. Vibrant courtyard with pool, rooftop terrace with Caribbean Sea views, and authentic Spanish colonial architecture.",
    features: ["UNESCO Location", "Colonial Architecture", "Courtyard Pool", "Rooftop Terrace", "Caribbean Views", "Private Chef"],
    images: ["/properties/cartagena-1.jpg","/properties/cartagena-2.jpg","/properties/cartagena-3.jpg","/properties/cartagena-4.jpg","/properties/cartagena-5.jpg"]
  },
  {
    id: "kenya-safari-lodge",
    name: "Kenya Maasai Mara Safari Lodge",
    location: "Maasai Mara, Kenya",
    country: "Kenya",
    price: 2000000, pricePerUnit: 20000, totalUnits: 100, availableUnits: 94,
    type: "units", bedrooms: 4, bathrooms: 4, sqft: 4500,
    description: "Exclusive safari lodge on the edge of the Maasai Mara reserve. Witness the Great Migration from your private deck, with bespoke game drives and authentic Maasai cultural experiences included.",
    features: ["Safari Views", "Great Migration", "Private Game Drives", "Maasai Culture", "Bush Spa", "Sundowner Deck"],
    images: ["/properties/kenya-1.jpg","/properties/kenya-2.jpg","/properties/kenya-3.jpg","/properties/kenya-4.jpg","/properties/kenya-5.jpg"]
  },

  // ── NEW — $30K–$45K per unit ──────────────────────────────────────────────────
  {
    id: "santorini-villa",
    name: "Santorini Caldera Cliffhouse",
    location: "Oia, Santorini",
    country: "Greece",
    price: 3800000, pricePerUnit: 38000, totalUnits: 100, availableUnits: 55,
    type: "units", bedrooms: 4, bathrooms: 4, sqft: 3800,
    description: "Iconic whitewashed cliffhouse carved into the volcanic caldera of Santorini. Private infinity pool merges with the Aegean Sea and sunset views are simply unrivalled.",
    features: ["Caldera Views", "Infinity Pool", "Cave Architecture", "Sunset Terrace", "Private Butler", "Helipad Access"],
    images: ["/properties/santorini-1.jpg","/properties/santorini-2.jpg","/properties/santorini-3.jpg","/properties/santorini-4.jpg","/properties/santorini-5.jpg"]
  },
  {
    id: "lisbon-palace",
    name: "Lisbon Chiado Palace Apartment",
    location: "Chiado, Lisbon",
    country: "Portugal",
    price: 3200000, pricePerUnit: 32000, totalUnits: 100, availableUnits: 63,
    type: "units", bedrooms: 4, bathrooms: 4, sqft: 4500,
    description: "Magnificently restored 19th-century palace apartment in Lisbon's most sought-after neighbourhood. Original frescoes, marble floors, and sweeping Tagus River views.",
    features: ["River Views", "Original Frescoes", "Marble Floors", "Private Terrace", "Wine Cellar", "Concierge"],
    images: ["/properties/lisbon-1.jpg","/properties/lisbon-2.jpg","/properties/lisbon-3.jpg","/properties/lisbon-4.jpg","/properties/lisbon-5.jpg"]
  },
  {
    id: "tuscany-villa",
    name: "Tuscany Hilltop Estate",
    location: "Chianti, Tuscany",
    country: "Italy",
    price: 4200000, pricePerUnit: 42000, totalUnits: 100, availableUnits: 48,
    type: "units", bedrooms: 8, bathrooms: 8, sqft: 9000,
    description: "Renaissance-era stone villa commanding 360-degree views over rolling Chianti vineyards. Private winery producing award-winning Sangiovese, olive groves, and a medieval tower.",
    features: ["Vineyard Views", "Private Winery", "Olive Grove", "Medieval Tower", "Outdoor Pool", "Wine Cellar"],
    images: ["/properties/tuscany-1.jpg","/properties/tuscany-2.jpg","/properties/tuscany-3.jpg","/properties/tuscany-4.jpg","/properties/tuscany-5.jpg"]
  },
  {
    id: "barcelona-penthouse",
    name: "Barcelona Eixample Penthouse",
    location: "Eixample, Barcelona",
    country: "Spain",
    price: 3500000, pricePerUnit: 35000, totalUnits: 100, availableUnits: 57,
    type: "units", bedrooms: 4, bathrooms: 4, sqft: 4200,
    description: "Spectacular penthouse atop a Modernista building in Barcelona's iconic Eixample grid. Wraparound rooftop terrace with Sagrada Família views and private plunge pool.",
    features: ["Sagrada Família Views", "Rooftop Terrace", "Plunge Pool", "Modernista Building", "Smart Home", "Concierge"],
    images: ["/properties/barcelona-1.jpg","/properties/barcelona-2.jpg","/properties/barcelona-3.jpg","/properties/barcelona-4.jpg","/properties/barcelona-5.jpg"]
  },
  {
    id: "paris-haussmann",
    name: "Paris Haussmann Grand Apartment",
    location: "8th Arrondissement, Paris",
    country: "France",
    price: 4400000, pricePerUnit: 44000, totalUnits: 100, availableUnits: 39,
    type: "units", bedrooms: 5, bathrooms: 4, sqft: 5000,
    description: "Palatial Haussmann-era apartment on Paris's most prestigious boulevard. Original parquet floors, ornate plasterwork, and direct Eiffel Tower views from the grand salon.",
    features: ["Eiffel Tower Views", "Haussmann Architecture", "Original Parquet", "Grand Salon", "Private Wine Cave", "Concierge"],
    images: ["/properties/paris-1.jpg","/properties/paris-2.jpg","/properties/paris-3.jpg","/properties/paris-4.jpg","/properties/paris-5.jpg"]
  },
  {
    id: "dubai-marina",
    name: "Dubai Marina Sky Residence",
    location: "Dubai Marina, Dubai",
    country: "UAE",
    price: 3900000, pricePerUnit: 39000, totalUnits: 100, availableUnits: 44,
    type: "units", bedrooms: 4, bathrooms: 5, sqft: 5200,
    description: "Ultra-luxurious sky residence in Dubai Marina's most iconic tower. Floor-to-ceiling glass reveals the Arabian Gulf, Palm Jumeirah, and city skyline in every direction.",
    features: ["Arabian Gulf Views", "Palm Jumeirah Views", "Private Pool", "Concierge", "Beach Club", "Helipad"],
    images: ["/properties/dubai-marina-1.jpg","/properties/dubai-marina-2.jpg","/properties/dubai-marina-3.jpg","/properties/dubai-marina-4.jpg","/properties/dubai-marina-5.jpg"]
  },
  {
    id: "tokyo-penthouse",
    name: "Tokyo Minami-Aoyama Penthouse",
    location: "Minami-Aoyama, Tokyo",
    country: "Japan",
    price: 3600000, pricePerUnit: 36000, totalUnits: 100, availableUnits: 61,
    type: "units", bedrooms: 3, bathrooms: 3, sqft: 3200,
    description: "Masterfully designed penthouse in Tokyo's most fashionable district. Floor-to-ceiling glass frames Mt. Fuji on clear days, with a rooftop onsen and minimalist interiors by a renowned Japanese architect.",
    features: ["Mt. Fuji Views", "Rooftop Onsen", "Japanese Architecture", "Smart Home", "24hr Concierge", "Private Gym"],
    images: ["/properties/tokyo-1.jpg","/properties/tokyo-2.jpg","/properties/tokyo-3.jpg","/properties/tokyo-4.jpg","/properties/tokyo-5.jpg"]
  },
  {
    id: "singapore-sky",
    name: "Singapore Sentosa Cove Villa",
    location: "Sentosa Cove, Singapore",
    country: "Singapore",
    price: 4300000, pricePerUnit: 43000, totalUnits: 100, availableUnits: 36,
    type: "units", bedrooms: 5, bathrooms: 6, sqft: 6500,
    description: "Extraordinary waterfront villa in Singapore's exclusive Sentosa Cove. Private deep-water berth for superyachts, resort-style pool, and seamless indoor-outdoor living.",
    features: ["Private Marina Berth", "Resort Pool", "Waterfront", "Smart Home", "Concierge", "Beach Club Access"],
    images: ["/properties/singapore-1.jpg","/properties/singapore-2.jpg","/properties/singapore-3.jpg","/properties/singapore-4.jpg","/properties/singapore-5.jpg"]
  },
  {
    id: "swiss-alps-chalet",
    name: "Swiss Alps Luxury Chalet",
    location: "Verbier, Switzerland",
    country: "Switzerland",
    price: 4500000, pricePerUnit: 45000, totalUnits: 100, availableUnits: 32,
    type: "units", bedrooms: 7, bathrooms: 7, sqft: 8500,
    description: "Breathtaking alpine chalet in Verbier with direct ski-in/ski-out access to 400km of world-class pistes. Indoor pool, hammam, and panoramic Mont Blanc views from every room.",
    features: ["Ski-in/Ski-out", "Mont Blanc Views", "Indoor Pool", "Hammam", "Wine Cellar", "Concierge"],
    images: ["/properties/swiss-alps-1.jpg","/properties/swiss-alps-2.jpg","/properties/swiss-alps-3.jpg","/properties/swiss-alps-4.jpg","/properties/swiss-alps-5.jpg"]
  },
  {
    id: "amalfi-coast-villa",
    name: "Amalfi Coast Clifftop Villa",
    location: "Positano, Amalfi Coast",
    country: "Italy",
    price: 4000000, pricePerUnit: 40000, totalUnits: 100, availableUnits: 51,
    type: "units", bedrooms: 5, bathrooms: 5, sqft: 5000,
    description: "Legendary clifftop villa cascading down Positano's dramatic coastline to a private beach. Lemon groves, bougainvillea terraces, and an infinity pool hovering over the Tyrrhenian Sea.",
    features: ["Private Beach", "Infinity Pool", "Lemon Grove", "Sea Terrace", "Private Boat", "Chef's Kitchen"],
    images: ["/properties/amalfi-1.jpg","/properties/amalfi-2.jpg","/properties/amalfi-3.jpg","/properties/amalfi-4.jpg","/properties/amalfi-5.jpg"]
  },
  {
    id: "ibiza-finca",
    name: "Ibiza Luxury Countryside Finca",
    location: "San José, Ibiza",
    country: "Spain",
    price: 3300000, pricePerUnit: 33000, totalUnits: 100, availableUnits: 59,
    type: "units", bedrooms: 6, bathrooms: 6, sqft: 7200,
    description: "Stunning whitewashed finca in Ibiza's unspoilt countryside with panoramic sea views. Traditional Ibizenco architecture meets contemporary luxury with an outdoor pool and alfresco dining terraces.",
    features: ["Sea Views", "Outdoor Pool", "Traditional Architecture", "Alfresco Dining", "Olive Grove", "Privacy"],
    images: ["/properties/ibiza-1.jpg","/properties/ibiza-2.jpg","/properties/ibiza-3.jpg","/properties/ibiza-4.jpg","/properties/ibiza-5.jpg"]
  },
  {
    id: "dubrovnik-villa",
    name: "Dubrovnik Old Town Sea Villa",
    location: "Old Town, Dubrovnik",
    country: "Croatia",
    price: 3100000, pricePerUnit: 31000, totalUnits: 100, availableUnits: 66,
    type: "units", bedrooms: 4, bathrooms: 4, sqft: 4000,
    description: "Rare stone villa within Dubrovnik's UNESCO-listed old city walls, steps from the Adriatic Sea. Private rooftop terrace with unobstructed views of the Old Town and crystal-clear Adriatic.",
    features: ["Adriatic Views", "UNESCO Location", "Stone Architecture", "Rooftop Terrace", "Private Boat Mooring", "Sea Access"],
    images: ["/properties/dubrovnik-1.jpg","/properties/dubrovnik-2.jpg","/properties/dubrovnik-3.jpg","/properties/dubrovnik-4.jpg","/properties/dubrovnik-5.jpg"]
  },
  {
    id: "sydney-harbour",
    name: "Sydney Harbour Mansion",
    location: "Mosman, Sydney",
    country: "Australia",
    price: 4100000, pricePerUnit: 41000, totalUnits: 100, availableUnits: 47,
    type: "units", bedrooms: 6, bathrooms: 6, sqft: 7500,
    description: "Iconic harbourside mansion with front-row views of Sydney Harbour Bridge and Opera House. Private jetty, pool terraces, and a boathouse for water toys.",
    features: ["Harbour Bridge Views", "Opera House Views", "Private Jetty", "Boathouse", "Pool", "Tennis Court"],
    images: ["/properties/sydney-1.jpg","/properties/sydney-2.jpg","/properties/sydney-3.jpg","/properties/sydney-4.jpg","/properties/sydney-5.jpg"]
  },
  {
    id: "montenegro-bay",
    name: "Montenegro Bay of Kotor Villa",
    location: "Bay of Kotor, Montenegro",
    country: "Montenegro",
    price: 3400000, pricePerUnit: 34000, totalUnits: 100, availableUnits: 72,
    type: "units", bedrooms: 5, bathrooms: 5, sqft: 5800,
    description: "Breathtaking stone villa on the shores of the Bay of Kotor, Europe's southernmost fjord. Medieval fortresses frame the bay views, with private beach, boat mooring, and traditional Montenegrin architecture.",
    features: ["Bay of Kotor Views", "Private Beach", "Boat Mooring", "Stone Architecture", "Mountain Views", "Historic Setting"],
    images: ["/properties/montenegro-1.jpg","/properties/montenegro-2.jpg","/properties/montenegro-3.jpg","/properties/montenegro-4.jpg","/properties/montenegro-5.jpg"]
  },
];

export function getPropertyById(id: string): Property | undefined {
  return properties.find(p => p.id === id);
}

export function getPropertiesByCountry(country: string): Property[] {
  return properties.filter(p => p.country === country);
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(price);
}