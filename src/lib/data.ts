export const CONTACT = {
  phoneDisplay: "(214) 702-8369",
  phoneHref: "tel:2147028369",
  email: "wheelcleandfw@gmail.com",
  area: "Dallas / Fort Worth Metroplex",
};

export const SERVICE_CITIES = [
  "Addison",
  "Carrollton",
  "Cockrell Hill",
  "Dallas",
  "Farmers Branch",
  "Garland",
  "Glenn Heights",
  "Irving",
  "Mesquite",
  "Plano",
  "Richardson",
  "Rockwall",
  "Rowlett",
  "University Park",
];

export type Tier = {
  id: string;
  name: string;
  price: number;
  oldPrice?: number;
  duration: string;
  blurb: string;
  features: string[];
  popular?: boolean;
};

export const TIERS: Tier[] = [
  {
    id: "essential",
    name: "The Essential",
    price: 59,
    duration: "~30 min",
    blurb: "The perfect everyday clean to keep your chair fresh and rolling smooth.",
    features: [
      "Complete frame wash, wipe & dry",
      "Tires/casters wash & dry",
			"Footplate wash & dry",
      "Wheel hub & spokes clean",
      "Thorough sanitization",
    ],
  },
  {
    id: "standard",
    name: "The Standard",
    price: 59,
    oldPrice: 79,
    duration: "~45 min",
    blurb: "Our most thorough clean — for that 'brand new chair' look & feel. HOLIDAY LAUNCH SPECIAL $59",
    features: [
      "Everything in the Essential, plus:",
      "Full Detailing Service: Frame/tread/components using tools and compressed air",
      "Deep caster clearance (wound hair/fur/debris extraction)",
			"Oil polish for shine and protection",
      "Thorough sanitization",
    ],
    popular: true,
  },
  {
    id: "heavy-duty",
    name: "The Heavy Duty",
    price: 109,
    duration: "~60 min",
    blurb:
      "For chairs with significant grime, dirt, mud, or debris.",
    features: [
      "Everything in the Standard, plus:",
      "A second deep-clean pass over the full frame & tire treads",
      "Grime, dust & substance removal",
      "Thorough sanitization",
    ],
  },
];

export type AddOn = {
  id: string;
  name: string;
  price: number;
  description: string;
  note?: string;
};

export const ADDONS: AddOn[] = [
  {
    id: "oil-treatment",
    name: "Oil Treatment",
    price: 5,
    description:
      "All-natural, skin-safe oil applied to hinges, pivot points (like armrests and joysticks), and caster bearings for a noticeably smoother roll. Oil also applied over metal and plastic surfaces for added shine and protection.",
  },
  {
    id: "cushion-cleaning",
    name: "Cushion Cleaning",
    price: 25,
    description: "Full cushion vacuum, wipe-down, steam-clean and sanitize.",
    note: "Requires client to be out of chair.",
  },
	{
		id: "scent-profile",
    name: "Scent Profiles",
    price: 15,
    description: "Choose from available scent profiles to give your chair or device a fresh scent upgrade.",
    note: "Check for availability of scent profiles",
  },
];

export const DEVICES = [
  {
    id: "manual",
    name: "Manual Wheelchairs",
    description: "Standard and lightweight folding or rigid frames, power-assist, hospital chairs, and more.",
  },
  {
    id: "power",
    name: "Power Wheelchairs",
    description: "All power wheelchairs, including head/chin control, pediatric, and lightweight.",
  },
  {
    id: "scooter",
    name: "Mobility Scooters",
    description: "Motorized scooters are thoroughly cleaned and sanitized",
  },
  {
    id: "sports",
    name: "Sports Wheelchairs",
    description: "Sports wheelchair including rugby, basketball, tennis, racing, and more",
  },
	{
    id: "handcycle",
    name: "Handcycles",
    description: "We will thoroughly clean and detail your handcycle, ensuring all electronics are kept free of water and cleaning product.",
  },
  {
    id: "walker",
    name: "Walkers",
    description: "Frames, wheels and grip pads cleaned for a steadier stride.",
  },
  {
    id: "canes",
    name: "Canes & More",
    description: "Canes, crutches and other mobility aids — ask us about yours.",
  },
] as const;

export const STEPS = [
  {
    number: "1",
    title: "Choose Your Cleaning Tier",
    description:
      "Select a base Tier for your cleaning: Essential | Standard | Heavy Duty",
  },
  {
    number: "2",
    title: "Choose Your Add-Ons",
    description:
      "Smooth it out with an oil treatment, refresh your upholstery, or request a custom service for whatever else your device needs.",
  },
  {
    number: "3",
    title: "Schedule",
    description:
      "After booking, a technician will arrive promptly to your scheduled time and location. We take ~30-60 minutes to get your chair or device looking and feeling fresh again.",
  },
];

export const TESTIMONIALS = [
  {
    name: "RK Sinha",
    location: "Rowlett | Google Review",
    text: "WheelCleanDFW made my power chair look brand new right in my driveway. Easy process and great cleaning",
    rating: 5,
  },
  {
    name: "Elena R.",
    location: "Plano",
    text: "Very happy with the service!",
    rating: 5,
  },
  {
    name: "David K.",
    location: "Arlington",
    text: "Prompt, respectful, and thorough. Having a clean wheelchair makes such a big difference inside our home.",
    rating: 5,
  },
];

export const FAQS = [
  {
    question: "Do I have to get out of my wheelchair?",
    answer:
      "You are NOT required to transfer out of your wheelchair for any base tier cleaning. Our technician is able to work while you're seated. The only exception is the optional cushion cleaning, which needs you out of the chair briefly.",
  },
{
    question: "How soon can I book?",
    answer:
      "You can book a cleaning service at least 1 day in advance.",
  },
  {
    question: "What products do you use?",
    answer:
      "We use skin-safe, non-toxic, eco-friendly materials for all of our cleanings — safe for you, safe for kids and pets, and safe for your equipment. Please contact us for complete products list.",
  },
  {
    question: "How long does a cleaning take?",
    answer:
      "It depends on the tier: the Essential runs about 30 minutes, the Standard about 45, and the Heavy Duty about 60. Add-ons may increase service time.",
  },
  {
    question: "What areas do you serve?",
    answer:
      `We're fully mobile and serve the ${CONTACT.area}. Our service area includes ${SERVICE_CITIES.slice(0, 14).join(", ")}, and more. A $25 travel fee is required for all bookings outside of the service area. Just provide your service address when you schedule.`,
  },
	{
    question: "Do you come to hospitals?",
    answer:
      "Yes! Our technicians travel to hospitals, nursing homes, offices, rehab facilities, as well as residential areas.",
  },
  {
    question: "What if I need a specific service?",
    answer:
      "Tell us what you need done on your wheelchair or mobility device and we'll do our very best to meet it. Custom requests are always welcome.",
  },
  {
    question: "How do I schedule?",
    answer:
      `Call or text ${CONTACT.phoneDisplay}, use the scheduling widget on the homepage, or submit the scheduling form. We'll reach out ASAP to set up your on-site cleaning.`,
  },
	{
    question: "What payment methods do you accept?",
    answer:
      "We currently accept credit/debit, ACH transfer, Apple Pay, Venmo, Zelle, Cash or Check. Payment is collected after service is completed.",
  },
];
