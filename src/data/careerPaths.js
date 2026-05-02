export const careerPaths = {
  neet: {
    id: "neet",
    title: "Medical Path",
    subtitle: "MBBS, BDS, Nursing & Allied Health",
    icon: "health_and_safety",
    color: "on-tertiary-container",
    bgColor: "tertiary-fixed",
    description:
      "India has 660+ medical colleges offering over 1 lakh MBBS seats. With NEET as the single entrance, your preparation strategy is everything.",
    examples: [
      "AIIMS, New Delhi",
      "CMC Vellore",
      "JIPMER Puducherry",
      "Armed Forces Medical College",
    ],
    stats: { colleges: "660+", avgFees: "₹5L–₹25L/yr", duration: "5.5 years" },
  },
  jee: {
    id: "jee",
    title: "Engineering Path",
    subtitle: "B.Tech, B.E. & Integrated Programs",
    icon: "engineering",
    color: "secondary",
    bgColor: "secondary-fixed",
    description:
      "From IITs and NITs to top private universities, engineering remains India's most diverse career launchpad with 200+ specializations.",
    examples: [
      "IIT Bombay",
      "IIT Delhi",
      "NIT Trichy",
      "BITS Pilani",
    ],
    stats: { colleges: "3500+", avgFees: "₹2L–₹20L/yr", duration: "4 years" },
  },
  abroad: {
    id: "abroad",
    title: "Study Abroad",
    subtitle: "USA, UK, Canada, Australia & More",
    icon: "flight_takeoff",
    color: "on-secondary-fixed-variant",
    bgColor: "secondary-fixed",
    description:
      "International education opens doors to global careers, cultural exposure, and world-class research opportunities.",
    examples: [
      "MIT (USA)",
      "Oxford (UK)",
      "University of Toronto (Canada)",
      "Monash University (Australia)",
    ],
    stats: { countries: "15+", avgFees: "₹15L–₹45L/yr", duration: "3–4 years" },
  },
  other: {
    id: "other",
    title: "Alternate Paths",
    subtitle: "Commerce, Law, Design, Arts & More",
    icon: "palette",
    color: "surface-tint",
    bgColor: "primary-fixed",
    description:
      "Not every brilliant career needs NEET or JEE. Commerce, Law, Design, Psychology, and Creative Arts offer incredible prospects.",
    examples: [
      "NLSIU Bangalore (Law)",
      "NID Ahmedabad (Design)",
      "SRCC Delhi (Commerce)",
      "FTII Pune (Film)",
    ],
    stats: { fields: "50+", avgFees: "₹1L–₹15L/yr", duration: "3–5 years" },
  },
};

export const howItWorks = [
  {
    step: 1,
    icon: "edit_note",
    title: "Fill the Assessment",
    description:
      "Answer simple questions about your academics, interests, and preferences. Takes just 5 minutes.",
  },
  {
    step: 2,
    icon: "insights",
    title: "Get Your Path Preview",
    description:
      "Instantly see which career directions match your profile — Medicine, Engineering, Abroad, or more.",
  },
  {
    step: 3,
    icon: "call",
    title: "Talk to a Counsellor",
    description:
      "A MaxRay expert calls you within 24 hours with a full profile review and personalized advice.",
  },
];
