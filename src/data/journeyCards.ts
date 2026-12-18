export interface CardVisual {
  url: string;
  alt: string;
}

export interface JourneyCard {
  id: number;
  stepNumber: string;
  stage: string;
  title: string;
  description: string;
  outcome: string;
  images: CardVisual[];
  biliImageUrl: string;
  biliImageAlt: string;
  biliCaption: string;
}

export const JOURNEY_CARDS: JourneyCard[] = [
  {
    id: 1,
    stepNumber: '01',
    stage: 'Goodbye 2026',
    title: 'Hey, 2026 has passed!',
    description:
      'What a year of momentum. Our turnover went up in 2026 as we built new partnerships through projects across conference rooms, backup systems, electroengineering, UPS systems, and networking.',
    outcome: 'Click or swipe to explore what we achieved together',
    images: [
      {
        url: '/src/assets/images/card_theme_conference_av_1797498052403.jpg',
        alt: 'Modern executive glass conference room with integrated video conferencing equipment',
      },
    ],
    biliImageUrl: '/src/assets/images/bili_wave_transparent.png',
    biliImageAlt: 'Bili mascot waving happily',
    biliCaption: 'Hey! 2026 flew by—ready to see what we built together?',
  },
  {
    id: 2,
    stepNumber: '02',
    stage: 'New Niches & Passive Projects',
    title: 'New industries and complete infrastructure',
    description:
      'We brought real added value to new niches including hospitality and investment companies, while successfully delivering end-to-end passive projects—from structured cabling to full network environments.',
    outcome: 'Active and passive infrastructure built to last',
    images: [
      {
        url: '/src/assets/images/card_theme_cabling_network_1797498053101.jpg',
        alt: 'Enterprise datacenter racks with structured fiber cabling and UPS power systems',
      },
      {
        url: '/src/assets/images/card_theme_hospitality_finance_1797498053771.jpg',
        alt: 'Modern hospitality atrium and investment tower lobby at twilight',
      },
    ],
    biliImageUrl: '/src/assets/images/bili_laptop_transparent.png',
    biliImageAlt: 'Bili mascot sitting with a laptop giving a thumbs-up',
    biliCaption: 'From cabling and UPS systems to hospitality & investment leaders.',
  },
  {
    id: 3,
    stepNumber: '03',
    stage: 'Top-Tier Alliances',
    title: 'Highest partnership levels with market leaders',
    description:
      'We remain a key player in the market with the highest partnership levels across HPE, Dell, Lenovo, Hitachi, Microsoft, Poly, Logitech, Vertiv, and APC.',
    outcome: 'Trusted global technology delivered locally',
    images: [
      {
        url: '/src/assets/images/card_theme_enterprise_systems_1797498053006.jpg',
        alt: 'Enterprise compute racks and business workstations inside a modern tech lab',
      },
    ],
    biliImageUrl: '/src/assets/images/bili_fly_transparent.png',
    biliImageAlt: 'Bili mascot flying dynamically',
    biliCaption: 'Top-tier alliances powering every deployment at full speed.',
  },
  {
    id: 4,
    stepNumber: '04',
    stage: 'Looking to 2027',
    title: 'Ready to scale even further in 2027',
    description:
      'With growing turnover, stronger technical teams, and proven deployments across power, AV, compute, and networking, we are stepping into 2027 ready for even bigger shared milestones.',
    outcome: 'Here is to everything we will build next',
    images: [
      {
        url: '/src/assets/images/card_theme_hospitality_finance_1797498053771.jpg',
        alt: 'Illuminated architectural lobby decorated for the winter holiday season',
      },
      {
        url: '/src/assets/images/card_theme_conference_av_1797498052403.jpg',
        alt: 'Connected conference space overlooking winter city lights',
      },
    ],
    biliImageUrl: '/src/assets/images/bili_point_transparent.png',
    biliImageAlt: 'Bili mascot winking and pointing enthusiastically',
    biliCaption: 'Next stop: 2027! Even bigger projects are right ahead.',
  },
  {
    id: 5,
    stepNumber: '05',
    stage: 'With Gratitude',
    title: 'Thank you for being an amazing partner!',
    description:
      'A sincere thank you to all of our partners, distributors, and vendors for standing with us through every project in 2026. Wishing you a healthy, prosperous, and successful 2027!',
    outcome: 'Swipe this final card for the New Year celebration',
    images: [
      {
        url: '/src/assets/images/card_theme_conference_av_1797498052403.jpg',
        alt: 'Conference room AV project',
      },
      {
        url: '/src/assets/images/card_theme_cabling_network_1797498053101.jpg',
        alt: 'Structured cabling and UPS project',
      },
      {
        url: '/src/assets/images/card_theme_enterprise_systems_1797498053006.jpg',
        alt: 'Enterprise compute and workstation deployment',
      },
      {
        url: '/src/assets/images/card_theme_hospitality_finance_1797498053771.jpg',
        alt: 'Hospitality and investment company infrastructure',
      },
    ],
    biliImageUrl: '/src/assets/images/bili_gift_transparent.png',
    biliImageAlt: 'Bili mascot hugging a New Year gift box with joyful curved eyes',
    biliCaption: 'Thank you to all partners, distributors, and vendors!',
  },
];

export const BILI_FINALE_COMPANION = {
  imageUrl: '/src/assets/images/bili_newyear_finale_transparent.png',
  imageAlt: 'Bili wearing a festive striped Santa hat and holding a golden New Year star trophy',
  caption: 'Happy New Year 2027! Cheers to our continued partnership.',
};
