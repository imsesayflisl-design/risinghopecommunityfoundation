import { link } from "fs";

export const BRAND = {
  name: "Rising Hope Community Foundation",
  motto: "Help the Needy",
  aim: "Support Vulnerable Families",
  objectives: ["Relief", "Care", "Empowerment"],
  contact: {
    phone: "+23277998036",
    email: "risinghopecommunityfoundation@gmail.com",
    address: "H2 Main Motor Road, Freetown,Sierra Leone",
  },
  donations: {
    orangeMoney: "+23275604696",
    afrimoney: "+23277998036",

  },
  social: {
    facebook: "https://www.facebook.com/share/1CeRfn4TUw/?mibextid=wwXIfr",
    
  },
} as const;

export const NAV = [
  { name: "Home", href: "#" },
  { name: "Campaigns", href: "#campaigns" },
  { name: "About", href: "#about" },
  { name: "Blog", href: "#blog" },
  { name: "Contact", href: "#contact" },
] as const;

export const HERO = {
  headline: "Hope rises when we help each other",
  body:
    "Rising Hope Community Foundation works alongside vulnerable families in Sierra Leone. Through relief, care, and empowerment, we help families meet today's needs and build tomorrow's strength with dignity.",
  button: "Donate Now",
} as const;

export const DIFFERENCE_CARDS = [
  {
    id: "relief",
    title: "Relief",
    body: "Emergency food, shelter and supplies when families face crisis.",
    icon: "relief",
  },
  {
    id: "care",
    title: "Care",
    body: "Health, nutrition and psychosocial support for children and elders.",
    icon: "care",
  },
  {
    id: "empowerment",
    title: "Empowerment",
    body: "Skills training and income support so families can earn with dignity.",
    icon: "empowerment",
  },
  {
    id: "community",
    title: "Community",
    body: "Neighbourhood networks that look out for one another, together.",
    icon: "community",
  },
] as const;

export const ABOUT = {
  title: "Supporting Vulnerable Families",
  body:
    "Founded in Sierra Leone, Rising Hope Community Foundation works side by side with vulnerable families. We believe support should strengthen, not define — so every programme is designed with the people it serves. We deliver relief when it is needed most, care that restores dignity, and empowerment that lasts.",
  learnMore: "Learn More",
  watchVideo: "Watch Video",
} as const;

export const CAMPAIGNS = [
  {
    id: "food-relief",
    title: "Food Relief",
    image: "/images/food.jpeg",
    alt: "Food relief supplies for families",
    raised: "$1,500",
    target: "$3,000",
    body: "Monthly food parcels for families facing hunger across our communities.",
  },
  {
    id: "mobility-support",
    title: "Mobility Support",
    image: "/images/campaign-mobility.webp",
    alt: "Mobility support equipment for people with disabilities",
    raised: "[AMOUNT RAISED]",
    target: "[TARGET]",
    body: "Wheelchairs, crutches and transport support for people with disabilities.",
  },
  {
    id: "skills-training",
    title: "Skills Training",
    image: "/images/campaign-skills.webp",
    alt: "Skills training session for community members",
    raised: "[AMOUNT RAISED]",
    target: "[TARGET]",
    body: "Vocational training so parents can earn a steady income for their families.",
  },
] as const;

export const VOLUNTEER = {
  title: "Meet Our Donors",
  description:
    "Join our us supporting vulnerable families across Sierra Leone.",
  counters: [
    { label: "Volu", value: "ZALA Petrol Station" },
    { label: "Families supported", value: "[NUMBER]" },
    { label: "Active campaigns", value: "[NUMBER]" },
  ],
} as const;

export const FOOTER = {
  description:
    "Rising Hope Community Foundation works with vulnerable families across Sierra Leone through relief, care, and empowerment.",
} as const;