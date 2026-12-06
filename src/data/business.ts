import type { ImageMetadata } from "astro";

import storefrontExterior from "../assets/shop/storefront-exterior.jpg";
import interiorRedChair from "../assets/shop/interior-red-chair.jpg";
import interiorStationsWide from "../assets/shop/interior-stations-wide.jpg";
import interiorFrontWaiting from "../assets/shop/interior-front-waiting.jpg";
import exteriorParkingLot from "../assets/shop/exterior-parking-lot.jpg";
import storefrontWindowDoor from "../assets/shop/storefront-window-door.jpg";
import cutTaperSide from "../assets/shop/cut-taper-side.jpg";
import cutTaperFront from "../assets/shop/cut-taper-front.jpg";
import interiorFiveChairs from "../assets/shop/interior-five-chairs.jpg";
import barberChairPortrait from "../assets/shop/barber-chair-portrait.jpg";

export const SHOP_IMAGES = {
  storefrontExterior,
  interiorRedChair,
  interiorStationsWide,
  interiorFrontWaiting,
  exteriorParkingLot,
  storefrontWindowDoor,
  cutTaperSide,
  cutTaperFront,
  interiorFiveChairs,
  barberChairPortrait,
} as const;

export const BUSINESS = {
  name: "Hollins Barber Shop",
  legalName: "Hollins Barber Shop Inc.",
  shortName: "Hollins Barber",
  tagline: "Classic Neighborhood Barbershop · Est. Heritage on Williamson Rd",
  street: "7545 Williamson Rd",
  city: "Roanoke",
  state: "VA",
  zip: "24019",
  fullAddress: "7545 Williamson Rd, Roanoke, VA 24019",
  plusCode: "83X2+7C Roanoke, Virginia",
  lat: 37.34819,
  lng: -79.94891,
  phoneDisplay: "(540) 366-9574",
  phoneHref: "tel:+15403669574",
  phoneE164: "+15403669574",
  rating: "4.8",
  reviewCount: 160,
  classicCutPrice: "$20",
  paymentPolicy: "Cash Only",
  walkInPolicy: "Walk-Ins Welcome · Take a Number on the Wall",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Hollins+Barber+Shop+7545+Williamson+Rd+Roanoke+VA+24019",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=7545+Williamson+Rd%2C+Roanoke%2C+VA+24019",
  osmEmbedUrl:
    "https://www.openstreetmap.org/export/embed.html?bbox=-79.9540%2C37.3452%2C-79.9438%2C37.3512&layer=mapnik&marker=37.34819%2C-79.94891",
} as const;

export interface HoursRow {
  dayIndex: number; // 0 = Sun ... 6 = Sat
  label: string;
  hours: string;
  closed?: boolean;
}

export const HOURS_ROWS: HoursRow[] = [
  { dayIndex: 1, label: "Monday", hours: "Closed", closed: true },
  { dayIndex: 2, label: "Tuesday", hours: "8:00 AM – 5:00 PM" },
  { dayIndex: 3, label: "Wednesday", hours: "8:00 AM – 5:00 PM" },
  { dayIndex: 4, label: "Thursday", hours: "8:00 AM – 5:00 PM" },
  { dayIndex: 5, label: "Friday", hours: "8:00 AM – 5:00 PM" },
  { dayIndex: 6, label: "Saturday", hours: "8:00 AM – 12:00 PM" },
  { dayIndex: 0, label: "Sunday", hours: "Closed", closed: true },
];

export interface ServiceItem {
  id: string;
  name: string;
  category: "cuts" | "grooming" | "family";
  tag: string;
  price: string;
  note: string;
  description: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "classic-cut",
    name: "Classic Barber Cut",
    category: "cuts",
    tag: "Shop Standard",
    price: "$20",
    note: "Cash only · No appointment needed",
    description:
      "Honest, unhurried clipper and scissor work tailored to your style, finished with a clean neckline and careful mirror check before you step out of the chair.",
  },
  {
    id: "taper-side-part",
    name: "Taper & Side-Part Cut",
    category: "cuts",
    tag: "Roanoke Favorite",
    price: "$20",
    note: "Clean blend · Easy grow-out",
    description:
      "Crisp low or medium tapered sides blended smoothly into a neat combed side part or scissor-shaped top—built to look sharp all month long.",
  },
  {
    id: "flat-top-crew",
    name: "Flat Top & Regulation Crew",
    category: "cuts",
    tag: "Old-School Craft",
    price: "In-Shop Board",
    note: "Cash only · Classic clipper skill",
    description:
      "True traditional barbershop precision—level flat tops, high-and-tight military cuts, and crisp crew cuts done by veteran hands who still master the classics.",
  },
  {
    id: "kids-youth-cut",
    name: "Kids’ & Youth Haircut",
    category: "family",
    tag: "Good for Kids",
    price: "Family Friendly",
    note: "Patient barbers · Vintage red chairs",
    description:
      "From first haircuts with a lollipop to picky middle-school tapers, our barbers take their time so every kid leaves smiling and parents stay regulars for life.",
  },
  {
    id: "beard-mustache",
    name: "Beard & Mustache Trim",
    category: "grooming",
    tag: "Clean Finish",
    price: "In-Shop Board",
    note: "Ask at the chair · Cash only",
    description:
      "Even beard shaping, cheek and neck tidy-ups, and clean mustache trimming—available on its own or paired right alongside your regular haircut.",
  },
  {
    id: "bangs-neck-cleanup",
    name: "Bangs & Neck Clean-Up",
    category: "grooming",
    tag: "Quick Tidy",
    price: "In-Shop Board",
    note: "Walk in anytime Tue–Sat",
    description:
      "A fast, tidy tune-up around the ears, sideburns, collar, or bangs to keep your cut looking neat between full visits.",
  },
];

export interface TraditionPillar {
  number: string;
  title: string;
  summary: string;
}

export const TRADITION_PILLARS: TraditionPillar[] = [
  {
    number: "01",
    title: "Pull a Ticket Off the Wall",
    summary:
      "No apps, no waiting weeks for a slot. Step through the 7545 glass door, grab the next paper number off the wall dispenser, and take a seat.",
  },
  {
    number: "02",
    title: "Five Chairs Moving Steady",
    summary:
      "With five vintage maroon leather chairs running side by side, even a busy morning line moves quickly—without any barber ever rushing your cut.",
  },
  {
    number: "03",
    title: "Honest Cash-Only Pricing",
    summary:
      "No card fees, no gimmicks, no surprise add-ons. Just $20 classic haircuts paid in cash—and neighbors still trust neighbors on Williamson Road.",
  },
  {
    number: "04",
    title: "Veterans Who Know Your Cut",
    summary:
      "From Mike and Ingrid to Neil, Ashley, and Ed, you get friendly conversation, familiar faces, and a shop proud to serve Hollins families for generations.",
  },
];

export interface BarberProfile {
  name: string;
  role: string;
  highlight: string;
  chairNote: string;
}

export const BARBERS: BarberProfile[] = [
  {
    name: "Mike",
    role: "Master Barber",
    highlight:
      "Praised by longtime Roanoke regulars and picky teens alike for taking his time and nailing the cut on the very first visit.",
    chairNote: "Station pictured in gallery",
  },
  {
    name: "Ingrid (Inger)",
    role: "Veteran Barber",
    highlight:
      "Welcoming, thorough, and known by Hollins newcomers and locals for spotless, consistent scissor and clipper work.",
    chairNote: "Warm neighborhood favorite",
  },
  {
    name: "Neil, Ashley & Ed",
    role: "Veteran Chair Crew",
    highlight:
      "Experienced, polite, and dependable—whether you wait for your favorite barber or take the next open chair, you’re in good hands.",
    chairNote: "Five vintage chairs running",
  },
];

export const AMENITIES = [
  "Walk-Ins Only (Take a Number)",
  "Cash Only ($20 Classic Cuts)",
  "Good for Kids & Families",
  "Wheelchair Accessible Entrance",
  "Accessible Free On-Site Parking",
  "Wheelchair Accessible Restroom",
] as const;

export interface GalleryPhoto {
  id: string;
  image: ImageMetadata;
  category: "chairs" | "crew" | "storefront";
  label: string;
  caption: string;
  alt: string;
}

// 9 photos organized into 3 balanced categories of 3 (zero ragged grid rows on All or filtered views)
export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "five-chairs",
    image: interiorFiveChairs,
    category: "chairs",
    label: "Five Vintage Chairs",
    caption: "Five classic maroon leather & chrome barber chairs lined up along Williamson Road.",
    alt: "Wide interior view of Hollins Barber Shop showing five vintage maroon leather barber chairs, mirrors, sinks, and framed prints",
  },
  {
    id: "mike-portrait",
    image: barberChairPortrait,
    category: "crew",
    label: "Barber Mike",
    caption: "Barber Mike at his station with a longtime regular in the classic flag barber cape.",
    alt: "Barber Mike in a blue barber shirt standing behind a smiling customer seated in a barber chair at Hollins Barber Shop",
  },
  {
    id: "storefront-wide",
    image: exteriorParkingLot,
    category: "storefront",
    label: "7545 Williamson Rd",
    caption: "Brick storefront, rotating barber pole, covered benches, and easy pull-in parking in Hollins.",
    alt: "Wide exterior view of Hollins Barber Shop Inc. at 7545 Williamson Rd showing brick facade, barber pole, wooden benches, and customer parking lot",
  },
  {
    id: "red-chair-action",
    image: interiorRedChair,
    category: "crew",
    label: "Kids’ Cuts & Number #36",
    caption: "Patient kids’ haircuts in vintage maroon chairs—spot the classic Take-a-Number board on the wall.",
    alt: "Interior view showing barbers cutting hair in vintage maroon leather barber chairs with number 36 displayed on the wooden station",
  },
  {
    id: "stations-at-work",
    image: interiorStationsWide,
    category: "chairs",
    label: "Busy Morning Floor",
    caption: "Multiple stations moving smoothly—old-school conversation, classic mirrors, and spotless cuts.",
    alt: "Interior view of multiple barber stations with barbers cutting customers' hair in classic gray capes",
  },
  {
    id: "window-signage",
    image: storefrontWindowDoor,
    category: "storefront",
    label: "Classic Window Lettering",
    caption: "Hand-painted Hollins Barber Shop Inc. script, neon OPEN sign, and posted Tue–Sat hours.",
    alt: "Close-up of Hollins Barber Shop Inc. storefront window, 7545 glass door, red-white-blue Barber Shop sign, OPEN sign, and wooden bench",
  },
  {
    id: "taper-side",
    image: cutTaperSide,
    category: "crew",
    label: "Clean Tapered Side Part",
    caption: "Fresh tapered side-part cut stepping right out onto the Williamson Road sidewalk.",
    alt: "Side-profile haircut result outdoors showing a young boy's clean tapered side-part fade from Hollins Barber Shop",
  },
  {
    id: "waiting-front",
    image: interiorFrontWaiting,
    category: "chairs",
    label: "Front Door & Waiting Chairs",
    caption: "Looking toward the 7545 front window, waiting seats, and a young customer enjoying his lollipop.",
    alt: "Interior view looking toward the front door and waiting seating at Hollins Barber Shop with a child seated in a maroon barber chair",
  },
  {
    id: "awning-benches",
    image: storefrontExterior,
    category: "storefront",
    label: "Benches & Curb Ramp",
    caption: "Shaded sidewalk benches and yellow wheelchair-accessible curb ramp right outside the door.",
    alt: "Exterior storefront of Hollins Barber Shop Inc. showing brick facade, covered awning, two wooden benches, and yellow curb ramp",
  },
];

export interface ReviewItem {
  author: string;
  tag: string;
  text: string;
}

// 6 verbatim 5-star reviews from verified Google Business Profile data (balanced 3x2 grid)
export const REVIEWS: ReviewItem[] = [
  {
    author: "Kristin Crider",
    tag: "Take-a-Number Regular",
    text: "This is a reliable, old school barbershop. No frills. Good people. Budget friendly. There is pretty much always a line, so take a number on the wall as soon as you walk in. But they are pretty quick without sacrificing quality. Just pay attention to their hours!",
  },
  {
    author: "Travis Nunley",
    tag: "$20 Cut · Barber Mike",
    text: "My step son is extremely picky about who does his hair. We couldn't find a barber in Roanoke or the surrounding areas that met my stepsons expectations.....until Hollins Barbershop! Mike cut his hair the first time and my step son will NOT go anywhere else now! They have another lifetime customer! They are good people. They seem to like their job. Great price for a hair cut ($20 plus a friendly tip of course). They are polite and friendly. They get the job done right!",
  },
  {
    author: "Larry Shaw",
    tag: "Cash-Only Hospitality",
    text: "Went to get a haircut on Saturday morning after work didn't know they don't take debit or credit cards not enough cach in my wallet the man said not a problem it happens all the time they cut my hair and I went back to pay after getting some cash thanks again, and I got a great haircut",
  },
  {
    author: "Steven Gregory",
    tag: "New to Hollins · Ingrid",
    text: "Just moved to Roanoke / Hollins on Monday 2 days ago .....Found Hollins Barbershop less than 1/2 a mile from my new house .....Met Ingrid & got my 1st Haircut in Virginia.....Place was friendly & I met the owner too .....Ingrid did an EXCELLENT JOB cutting my hair & I look forward to being a Loyal Customer......Happy I have my new Barbershop .....Steve Gregory",
  },
  {
    author: "Jerry Chisom",
    tag: "Lifetime Customer",
    text: "Mike and the crew are the best in the business! I highly recommend them to everyone looking for a great haircut. Every barber there takes their time, and makes sure you’re happy with your haircut before you leave. They have a lifetime customer with me! Keep up the great work Hollins Barber shop!",
  },
  {
    author: "Daniel Fittz",
    tag: "Verified 5-Star Review",
    text: "Great cut at a great price! Mike is an excellent barber and the atmosphere in the shop is friendly and inviting! Lucky find after my barber of 10+ years left town unexpectedly. I've recommended Hollins Barber Shop to several other guys. They're good to go!",
  },
];

export const FEATURED_QUOTE = {
  author: "John Waltman",
  text: "This has become my go to barbershop. Love the old time barbershop feel. I have never experienced a long wait. Everyone is super friendly. Highly recommend. Still great customer service. Everyone is highly professional. Never a bad haircut.",
} as const;
