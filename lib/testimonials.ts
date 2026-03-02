export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  review: string;
  property: string;
  unitsOwned: number;
  certificateDate: string;
  avatar: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Marcus Thompson",
    location: "New York, USA",
    rating: 5,
    review: "Trade Locker Estates transformed how I think about real estate investment. Owning 15 units in the Beverly Hills mansion has given me consistent returns and I received my ownership certificate within days. The process was seamless!",
    property: "Beverly Hills Luxury Mansion",
    unitsOwned: 15,
    certificateDate: "2024",
    avatar: "/avatars/marcus.jpg"
  },
  {
    id: "2",
    name: "Sarah Mitchell",
    location: "London, UK",
    rating: 5,
    review: "As a first-time property investor, I was nervous about the process. The team at Trade locker Estates made everything simple. I now own units in three different properties across the US and UK. My portfolio has never looked better!",
    property: "Mayfair Georgian Townhouse",
    unitsOwned: 8,
    certificateDate: "2024",
    avatar: "/avatars/sarah.jpg"
  },
  {
    id: "3",
    name: "David Chen",
    location: "Toronto, Canada",
    rating: 5,
    review: "The fractional ownership model is genius. I couldn't afford a whole luxury property, but now I own units in a Vancouver penthouse. The returns have exceeded my expectations and the certificate makes it official!",
    property: "Vancouver Coal Harbour Penthouse",
    unitsOwned: 12,
    certificateDate: "2024",
    avatar: "/avatars/david.jpg"
  },
  {
    id: "4",
    name: "Elizabeth Reynolds",
    location: "Miami, USA",
    rating: 5,
    review: "I've been investing with Trade locker Estates for 2 years now. The transparency, professionalism, and returns are unmatched. My Miami Beach penthouse units have appreciated 23% since purchase!",
    property: "Miami Beach Ocean Penthouse",
    unitsOwned: 20,
    certificateDate: "2023",
    avatar: "/avatars/elizabeth.jpg"
  },
  {
    id: "5",
    name: "James Okonkwo",
    location: "Toronto Canada",
    rating: 5,
    review: "International investing made easy! From Nigeria, I now own property units in London and New York. The certificates are legitimate and the customer service is exceptional. Highly recommended!",
    property: "Manhattan Upper East Side Townhouse",
    unitsOwned: 5,
    certificateDate: "2024",
    avatar: "/avatars/james.jpg"
  },
  {
    id: "6",
    name: "Victoria Bergström",
    location: "Stockholm, Sweden",
    rating: 5,
    review: "The Cotswolds manor units were perfect for my investment portfolio. The property is stunning and I visit during summers. Trade Locker Estates provides excellent property management and consistent dividends.",
    property: "Cotswolds Country Manor",
    unitsOwned: 10,
    certificateDate: "2024",
    avatar: "/avatars/victoria.jpg"
  },
  {
    id: "7",
    name: "Robert Anderson",
    location: "Sydney, Australia",
    rating: 5,
    review: "Investing from Australia into North American real estate seemed daunting until I found Trade locker Estates. Now I own units in Malibu and Whistler. The documentation and certificates are impeccable!",
    property: "Malibu Beachfront Estate",
    unitsOwned: 7,
    certificateDate: "2024",
    avatar: "/avatars/robert.jpg"
  },
  {
    id: "8",
    name: "Amara Patel",
    location: "Dubai, UAE",
    rating: 5,
    review: "The luxury properties in this portfolio are world-class. I purchased 25 units in the Kensington penthouse and the value has already increased significantly. Professional service from start to finish.",
    property: "Kensington Palace Gardens Penthouse",
    unitsOwned: 25,
    certificateDate: "2023",
    avatar: "/avatars/amara.jpg"
  },
  {
    id: "9",
    name: "Michael O'Brien",
    location: "Dublin, Ireland",
    rating: 5,
    review: "After researching many tokenized real estate platforms, Trade locker Estates stood out for their property quality and transparency. My Chelsea Embankment units are performing beautifully!",
    property: "Chelsea Embankment House",
    unitsOwned: 6,
    certificateDate: "2024",
    avatar: "/avatars/michael.jpg"
  },
  {
    id: "10",
    name: "Jennifer Walsh",
    location: "Boston, USA",
    rating: 5,
    review: "The Beacon Hill townhouse is exactly what I wanted - a piece of Boston history in my investment portfolio. The unit ownership model makes luxury real estate accessible. Outstanding experience!",
    property: "Beacon Hill Historic Townhouse",
    unitsOwned: 18,
    certificateDate: "2024",
    avatar: "/avatars/jennifer.jpg"
  }
];
