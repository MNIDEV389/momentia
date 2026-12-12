export const SITE = {
  name: 'THE MOMENTIA',
  short: 'The Momentia',
  tagline: 'We Create Moments That Remain.',
  description:
    'Bespoke home and private-venue celebrations in quiet luxury — custom florals, artisanal cake, and candid portraits staged 80 minutes before your first guest arrives. Greater Noida West, Delhi NCR.',
  phoneDisplay: '+91 93437 79264',
  phoneDial: 'tel:9343779264',
  phoneLocal: '9343779264',
  whatsappNumber: '919343779264',
  address: 'Sector 16B, Greater Noida West, Delhi NCR',
  hours: 'Daily, 9:30 AM – 8:30 PM IST',
  startingPrice: '₹8,983',
  quoteConfirmation:
    'Date noted — your dedicated coordinator from our Greater Noida West studio will share your custom mood board on WhatsApp within 24 hours.',
} as const;

export function waLink(message?: string): string {
  const base = `https://wa.me/${SITE.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const IMAGES = {
  momentia_emblem: '/images/momentia_emblem.webp',
  blossom_corner_branch: '/images/blossom_corner_branch.webp',
  decor_memory_wall: '/images/decor_memory_wall.webp',
  blossom_editorial_hero: '/images/blossom_editorial_hero.webp',
  blossom_detail_florals: '/images/blossom_detail_florals.webp',
  decor_dessert_table: '/images/decor_dessert_table.webp',
  blossom_detail_cake: '/images/blossom_detail_cake.webp',
  card_birthdays: '/images/card_birthdays.webp',
  card_anniversaries: '/images/card_anniversaries.webp',
  card_baby_showers: '/images/card_baby_showers.webp',
  card_milestones: '/images/card_milestones.webp',
  wedding_hero: '/images/wedding_hero.webp',
  corp_awards_launch: '/images/corp_awards_launch.webp',
  decor_family_reunion: '/images/decor_family_reunion.webp',
  corp_dinner_hero: '/images/corp_dinner_hero.webp',
  proposal_setup: '/images/proposal_setup.webp',
  promise_venue: '/images/promise_venue.webp',
  promise_coordinator: '/images/promise_coordinator.webp',
  promise_surprise: '/images/promise_surprise.webp',
  blossom_hero_family: '/images/blossom_hero_family.webp',
  decor_balloon_arch: '/images/decor_balloon_arch.webp',
  decor_kids_fantasy: '/images/decor_kids_fantasy.webp',
  decor_godh_bharai: '/images/decor_godh_bharai.webp',
  decor_terrace_brunch: '/images/decor_terrace_brunch.webp',
  decor_baby_cradle: '/images/decor_baby_cradle.webp',
  blossom_detail_table: '/images/blossom_detail_table.webp',
  wedding_haldi_mehendi: '/images/wedding_haldi_mehendi.webp',
  wedding_sangeet_reception: '/images/wedding_sangeet_reception.webp',
} as const;

export const ENQUIRY_OCCASIONS = [
  'Birthdays',
  'Anniversaries',
  'Baby Showers',
  'Family Celebrations',
  'Weddings',
  'Corporate Events',
  'Dinner Parties',
  'Housewarming',
  'Festive Celebrations',
  'Proposals',
] as const;

export const HIGHLIGHT_CARDS = [
  {
    id: 'birthdays',
    category: 'birthdays',
    title: 'Birthdays',
    blurb: 'Custom themes, bakes & family portraits.',
    href: '/events/birthdays',
    image: IMAGES.card_birthdays,
    alt: 'Birthdays celebration with family and cake',
  },
  {
    id: 'anniversaries',
    category: 'anniversaries',
    title: 'Anniversaries',
    blurb: 'Candlelit tables, memory walls & jubilees.',
    href: '/events/anniversaries',
    image: IMAGES.card_anniversaries,
    alt: 'Candlelit anniversary table',
  },
  {
    id: 'baby-showers',
    category: 'baby-showers',
    title: 'Baby Showers',
    blurb: 'Godh Bharai rituals & gentle pastel teas.',
    href: '/events/baby-showers',
    image: IMAGES.card_baby_showers,
    alt: 'Pastel baby shower morning tea',
  },
  {
    id: 'family',
    category: 'family',
    title: 'Family',
    blurb: 'Reunion lunches, housewarmings & tributes.',
    href: '/events/family-celebrations',
    image: IMAGES.card_milestones,
    alt: 'Multi-generational family gathering',
  },
] as const;

export const LOOKBOOK_COLUMNS = [
  [
    {
      kicker: '01 · Ceremonies',
      title: 'Weddings',
      blurb: 'Mandaps, haldi, mehendi & heritage home receptions.',
      href: '/events/weddings',
      image: IMAGES.wedding_hero,
      alt: 'Intimate weddings and engagements',
      ratio: 'portrait' as const,
    },
    {
      kicker: '04 · New Beginnings',
      title: 'Housewarming',
      blurb: 'Botanical foyers and warm welcome tables.',
      href: '/events/family-celebrations',
      image: IMAGES.blossom_detail_florals,
      alt: 'Botanical housewarming florals',
      ratio: 'landscape' as const,
    },
  ],
  [
    {
      kicker: '02 · Executive Hosting',
      title: 'Corporate Events',
      blurb: 'Offsites, launches, awards & founder dinners.',
      href: '/events/corporate-dinners',
      image: IMAGES.corp_awards_launch,
      alt: 'Corporate events and launches',
      ratio: 'landscape' as const,
    },
    {
      kicker: '05 · Seasonal',
      title: 'Festive Celebrations',
      blurb: 'Diwali, Eid, Christmas & multi-generational hosting.',
      href: '/events/family-celebrations',
      image: IMAGES.decor_family_reunion,
      alt: 'Festive family hosting',
      ratio: 'portrait' as const,
    },
  ],
  [
    {
      kicker: '03 · Intimate Tables',
      title: 'Dinner Parties',
      blurb: 'Candlelit linen tables at home or private venue.',
      href: '/events/corporate-dinners',
      image: IMAGES.corp_dinner_hero,
      alt: 'Private dinner parties',
      ratio: 'portrait' as const,
    },
    {
      kicker: '06 · Milestones',
      title: 'Proposals',
      blurb: 'Private floral arches and golden-hour glow.',
      href: '/events/weddings',
      image: IMAGES.proposal_setup,
      alt: 'Private floral proposal setup',
      ratio: 'landscape' as const,
    },
  ],
] as const;

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Share Your Date',
    description:
      'Tell us the occasion, guest count, and the room or terrace you have in mind.',
    image: IMAGES.promise_venue,
    alt: 'Coordinator reviewing a living room floorplan sketch and floral styling',
    caption: '01 · Space & Floorplan Sketch',
  },
  {
    step: '02',
    title: '24-Hour Mood Board',
    description:
      'Receive a tailored floral palette, linen swatches, and transparent single-sheet quote.',
    image: IMAGES.blossom_detail_florals,
    alt: 'Fresh floral palette and linen swatches prepared for a home celebration',
    caption: '02 · Linen & Floral Swatches',
  },
  {
    step: '03',
    title: 'Styled 80 Minutes Early',
    description:
      'Taper candles lit, fresh stems misted, artisanal cake chilled, and keepsake staged before arrival.',
    image: IMAGES.promise_coordinator,
    alt: 'Coordinator lighting beeswax candles and adjusting fresh florals in an Indian home',
    caption: '03 · Beeswax Candles Lit at T-80 Min',
  },
  {
    step: '04',
    title: 'You Celebrate Unhurried',
    description:
      'Host your family with zero vendor calls, followed by a quiet, spotless pack-down.',
    image: IMAGES.blossom_hero_family,
    alt: 'Family gathering for an unhurried candlelit toast at home',
    caption: '04 · Unhurried Family Toast',
  },
] as const;

export interface GalleryItem {
  id: string;
  category: 'birthdays' | 'anniversaries' | 'baby-showers' | 'family';
  categoryLabel: string;
  title: string;
  image: string;
  alt: string;
  featured?: boolean;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'pastel-balloon-arch',
    category: 'birthdays',
    categoryLabel: 'Birthdays',
    title: 'Pastel Balloon & Floral Arch',
    image: IMAGES.decor_balloon_arch,
    alt: 'Pastel organic balloon arch',
    featured: true,
  },
  {
    id: 'kids-storybook',
    category: 'birthdays',
    categoryLabel: 'Birthdays',
    title: 'Kids Storybook Setup',
    image: IMAGES.decor_kids_fantasy,
    alt: 'Kids storybook birthday setup',
  },
  {
    id: 'floral-dessert-table',
    category: 'birthdays',
    categoryLabel: 'Birthdays',
    title: 'Floral Dessert Table',
    image: IMAGES.decor_dessert_table,
    alt: 'Tiered floral buttercream dessert table',
  },
  {
    id: 'memory-wall-tapers',
    category: 'anniversaries',
    categoryLabel: 'Anniversaries',
    title: 'Memory Wall & Tapers',
    image: IMAGES.decor_memory_wall,
    alt: 'Candlelit anniversary photo wall',
  },
  {
    id: 'candlelit-dinner',
    category: 'anniversaries',
    categoryLabel: 'Anniversaries',
    title: 'Candlelit Dinner',
    image: IMAGES.card_anniversaries,
    alt: 'Couple at candlelit anniversary table',
  },
  {
    id: 'godh-bharai-swing',
    category: 'baby-showers',
    categoryLabel: 'Baby Showers',
    title: 'Godh Bharai Swing',
    image: IMAGES.decor_godh_bharai,
    alt: 'Traditional Godh Bharai floral swing',
  },
  {
    id: 'terrace-brunch-canopy',
    category: 'family',
    categoryLabel: 'Family',
    title: 'Sunlit Terrace Brunch Canopy',
    image: IMAGES.decor_terrace_brunch,
    alt: 'Sunlit terrace brunch canopy',
    featured: true,
  },
  {
    id: 'floral-baby-cradle',
    category: 'baby-showers',
    categoryLabel: 'Baby Showers',
    title: 'Floral Baby Cradle',
    image: IMAGES.decor_baby_cradle,
    alt: 'Floral wooden baby cradle',
  },
  {
    id: 'family-reunion',
    category: 'family',
    categoryLabel: 'Family',
    title: 'Family Reunion',
    image: IMAGES.decor_family_reunion,
    alt: 'Multi-generational family embracing',
  },
];

export interface FaqEntry {
  id: string;
  category: 'pricing' | 'decor' | 'cake' | 'team';
  question: string;
  answer: string;
}

export const GLOBAL_FAQS: FaqEntry[] = [
  {
    id: 'faq-1',
    category: 'pricing',
    question: '1. What is included in a Momentia celebration?',
    answer:
      'Custom floral decor, artisanal cake, candid photos, signature surprise, and one dedicated coordinator.',
  },
  {
    id: 'faq-2',
    category: 'pricing',
    question: '2. Why are there no fixed package tiers?',
    answer:
      'Every home and gathering is unique, so we tailor the setup to your space and guest count.',
  },
  {
    id: 'faq-3',
    category: 'decor',
    question: '3. When is setup finished before guests arrive?',
    answer:
      'Everything is styled, lit, and camera-tested 80 minutes before guest arrival.',
  },
  {
    id: 'faq-4',
    category: 'decor',
    question: '4. Can you style inside apartments or terraces?',
    answer:
      'Yes, we tailor arches, seating, and lighting to living rooms, balconies, and terraces.',
  },
  {
    id: 'faq-5',
    category: 'decor',
    question: '5. Do you handle pack-down afterwards?',
    answer:
      'Yes, our team quietly clears all props and backdrops after the celebration.',
  },
  {
    id: 'faq-6',
    category: 'cake',
    question: '6. Are eggless custom cakes available?',
    answer:
      'Yes, all artisanal buttercream and botanical cakes are available eggless.',
  },
  {
    id: 'faq-7',
    category: 'cake',
    question: '7. Can you arrange a private venue and catering?',
    answer:
      'Yes, private dining rooms, gardens, and custom menus are optional.',
  },
  {
    id: 'faq-8',
    category: 'team',
    question: '8. Do we work with one dedicated coordinator?',
    answer:
      'Yes, one accountable lead handles planning, vendors, and on-site timing.',
  },
  {
    id: 'faq-9',
    category: 'team',
    question: '9. What is the signature surprise?',
    answer:
      'A personal keepsake reveal—such as family letters or framed portraits—staged quietly.',
  },
  {
    id: 'faq-10',
    category: 'team',
    question: '10. How far in advance should we book?',
    answer:
      'One to three weeks ahead gives us time for custom florals and keepsakes.',
  },
];

export interface OccasionConfig {
  slug: string;
  breadcrumbLabel: string;
  eyebrow: string;
  headlineBefore: string;
  headlineAccent: string;
  headlineAfter: string;
  subtitle: string;
  heroCta: string;
  heroImage: string;
  heroAlt: string;
  gridHeadingBefore: string;
  gridHeadingAccent: string;
  cards: {
    title: string;
    description: string;
    image: string;
    alt: string;
  }[];
  croStripText: string;
  bandImage: string;
  bandAlt: string;
  bandBefore: string;
  bandAccent: string;
  bandAfter: string;
  middleSection:
    | {
        type: 'spec-sheet';
        eyebrow: string;
        heading: string;
        image: string;
        imageAlt: string;
        items: { num: string; title: string; detail: string }[];
      }
    | {
        type: 'banner';
        kicker: string;
        heading: string;
        body: string;
        image: string;
        imageAlt: string;
      }
    | {
        type: 'two-card';
        leftKicker: string;
        leftTitle: string;
        leftBody: string;
        rightKicker: string;
        rightTitle: string;
        rightBody: string;
      };
  galleryHeadingBefore: string;
  galleryHeadingAccent: string;
  galleryHeadingAfter: string;
  galleryImages: {
    topLeft: { src: string; alt: string };
    midLeftA: { src: string; alt: string };
    midLeftB: { src: string; alt: string };
    featureRight: { src: string; alt: string };
  };
  faqTitle: string;
  faqs: { q: string; a: string }[];
  formTitle: string;
  formDefaultOccasion: (typeof ENQUIRY_OCCASIONS)[number];
  formCta: string;
  showStartingPrice: boolean;
  exploreLinks: { label: string; href: string }[];
}

export const OCCASIONS_DATA: Record<string, OccasionConfig> = {
  birthdays: {
    slug: 'birthdays',
    breadcrumbLabel: 'Birthdays',
    eyebrow: 'Intimate birthdays · home and venue',
    headlineBefore: 'Another year, beautifully ',
    headlineAccent: 'kept.',
    headlineAfter: '',
    subtitle: 'Custom decor, artisanal cake, candid photos & surprise staged cleanly.',
    heroCta: 'Plan My Celebration',
    heroImage: IMAGES.card_birthdays,
    heroAlt: 'Happy Indian family gathered around a glowing birthday cake',
    gridHeadingBefore: 'Six birthday ',
    gridHeadingAccent: 'moods',
    cards: [
      {
        title: 'First Birthday',
        description: 'Pastel balloon arches and soft ivory cake.',
        image: IMAGES.decor_balloon_arch,
        alt: 'First Birthday pastel balloon arch',
      },
      {
        title: 'Kids Fantasy',
        description: 'Storybook backdrops and playful cloud props.',
        image: IMAGES.decor_kids_fantasy,
        alt: 'Kids Fantasy storybook birthday setup',
      },
      {
        title: 'Pastel Garden',
        description: 'Blush roses for sunlit afternoon teas.',
        image: IMAGES.blossom_detail_florals,
        alt: 'Pastel Garden floral arrangement',
      },
      {
        title: 'Milestone 50 & 60',
        description: 'Warm candlelight and heirloom portrait tables.',
        image: IMAGES.card_milestones,
        alt: 'Milestone 50 and 60 family dinner',
      },
      {
        title: 'Surprise Evening',
        description: 'Fairy lights and a hidden photographer.',
        image: IMAGES.decor_dessert_table,
        alt: 'Surprise Evening dessert table',
      },
      {
        title: 'Terrace Brunch',
        description: 'Breezy canopies and fresh morning florals.',
        image: IMAGES.decor_terrace_brunch,
        alt: 'Terrace Brunch linen canopy',
      },
    ],
    croStripText: 'Love one of these styles?',
    bandImage: IMAGES.decor_dessert_table,
    bandAlt: 'Styled birthday dessert table with floral cake and candles',
    bandBefore: 'Artisanal bakes & ',
    bandAccent: 'candles',
    bandAfter: ' lit.',
    middleSection: {
      type: 'spec-sheet',
      eyebrow: 'Atelier Spec Sheet · Ready 80 Minutes Early',
      heading: 'What we take care of',
      image: IMAGES.blossom_detail_cake,
      imageAlt: 'Botanical buttercream birthday cake detail',
      items: [
        { num: '01', title: 'Bespoke Decor', detail: 'Proportioned balloon arches, linen plinths & fresh florals.' },
        { num: '02', title: 'Artisanal Cake', detail: 'Eggless botanical buttercream tiers made to order.' },
        { num: '03', title: 'Candid Photos', detail: 'Discreet photographer capturing natural family moments.' },
        { num: '04', title: 'One Coordinator', detail: 'Single accountable lead from arrival to pack-down.' },
        { num: '05', title: 'Surprise Reveal', detail: 'Linen keepsake book or framed childhood triptych.' },
        { num: '06', title: 'Table & Dining', detail: 'Taper candles, printed menus & clean wrap-up.' },
      ],
    },
    galleryHeadingBefore: 'Birthday ',
    galleryHeadingAccent: 'moments',
    galleryHeadingAfter: ' gallery',
    galleryImages: {
      topLeft: { src: IMAGES.decor_balloon_arch, alt: 'Pastel balloon arch in living room' },
      midLeftA: { src: IMAGES.blossom_detail_cake, alt: 'Ivory floral buttercream cake' },
      midLeftB: { src: IMAGES.decor_kids_fantasy, alt: 'Toddler birthday with parents' },
      featureRight: { src: IMAGES.card_birthdays, alt: 'Family blowing birthday candles' },
    },
    faqTitle: 'Birthday FAQs',
    faqs: [
      { q: 'Can you style inside our home?', a: 'Yes, we tailor every setup to your living room or terrace.' },
      { q: 'How far ahead should we book?', a: 'One to three weeks gives us time for custom florals and cake.' },
      { q: 'Do you offer eggless custom cakes?', a: 'Yes, all flavours are available eggless and made to order.' },
    ],
    formTitle: 'Plan a Birthday',
    formDefaultOccasion: 'Birthdays',
    formCta: 'Plan My Celebration',
    showStartingPrice: true,
    exploreLinks: [
      { label: 'Anniversaries', href: '/events/anniversaries' },
      { label: 'Baby Showers', href: '/events/baby-showers' },
      { label: 'Family Celebrations', href: '/events/family-celebrations' },
    ],
  },

  anniversaries: {
    slug: 'anniversaries',
    breadcrumbLabel: 'Anniversaries',
    eyebrow: 'Intimate anniversaries · home and venue',
    headlineBefore: 'Still ',
    headlineAccent: 'choosing',
    headlineAfter: ' each other.',
    subtitle: 'Candlelit tables, silver & golden jubilees, and wax-sealed tributes.',
    heroCta: 'Plan My Celebration',
    heroImage: IMAGES.card_anniversaries,
    heroAlt: 'Candlelit anniversary table for two',
    gridHeadingBefore: 'Six anniversary ',
    gridHeadingAccent: 'settings',
    cards: [
      {
        title: 'Candlelit Dinner',
        description: 'Beeswax tapers and blush roses at home.',
        image: IMAGES.card_anniversaries,
        alt: 'Candlelit Dinner',
      },
      {
        title: 'Silver 25th',
        description: 'Cream florals and framed wedding memories.',
        image: IMAGES.blossom_detail_table,
        alt: 'Silver 25th Jubilee table',
      },
      {
        title: 'Golden 50th',
        description: 'Heirloom arches and multi-generational dining.',
        image: IMAGES.card_milestones,
        alt: 'Golden 50th family dinner',
      },
      {
        title: 'Vow Renewal',
        description: 'Blossom canopy and cotton-paper vow cards.',
        image: IMAGES.blossom_detail_florals,
        alt: 'Vow Renewal floral canopy',
      },
      {
        title: 'Memory Wall',
        description: 'Linen ribbons, photos, and warm fairy lights.',
        image: IMAGES.decor_memory_wall,
        alt: 'Memory Wall with fairy lights',
      },
      {
        title: 'Rooftop Surprise',
        description: 'Twilight terrace canopy and acoustic playlist.',
        image: IMAGES.promise_venue,
        alt: 'Rooftop Surprise twilight canopy',
      },
    ],
    croStripText: 'Plan an evening just for the two of you—or the whole family.',
    bandImage: IMAGES.decor_memory_wall,
    bandAlt: 'Romantic anniversary memory wall with warm fairy lights',
    bandBefore: 'Every year framed in ',
    bandAccent: 'warm',
    bandAfter: ' light.',
    middleSection: {
      type: 'banner',
      kicker: 'Ready 80 Minutes Before',
      heading: 'Keepsakes crafted around your years',
      body: 'Wax-sealed letters from family, restored wedding portraits, and acoustic cues.',
      image: IMAGES.promise_surprise,
      imageAlt: 'Wax-sealed anniversary keepsake letters',
    },
    galleryHeadingBefore: 'Anniversary ',
    galleryHeadingAccent: 'evenings',
    galleryHeadingAfter: ' gallery',
    galleryImages: {
      topLeft: { src: IMAGES.decor_memory_wall, alt: 'Anniversary ribbon memory wall' },
      midLeftA: { src: IMAGES.blossom_detail_table, alt: 'Ivory linen anniversary table' },
      midLeftB: { src: IMAGES.promise_surprise, alt: 'Wax-sealed anniversary letters' },
      featureRight: { src: IMAGES.card_anniversaries, alt: 'Candlelit couple dinner' },
    },
    faqTitle: 'Anniversary FAQs',
    faqs: [
      { q: 'Can we plan a quiet dinner for two?', a: 'Yes, many couples host on their balcony or dining room.' },
      { q: 'Can you arrange a private venue?', a: 'Yes, we arrange private dining rooms and catering.' },
      { q: 'How do you keep a surprise secret?', a: 'Everything is staged 80 minutes before your partner arrives.' },
    ],
    formTitle: 'Plan Your Anniversary',
    formDefaultOccasion: 'Anniversaries',
    formCta: 'Plan My Celebration',
    showStartingPrice: true,
    exploreLinks: [
      { label: 'Birthdays', href: '/events/birthdays' },
      { label: 'Baby Showers', href: '/events/baby-showers' },
      { label: 'Family Celebrations', href: '/events/family-celebrations' },
    ],
  },

  'baby-showers': {
    slug: 'baby-showers',
    breadcrumbLabel: 'Baby Showers',
    eyebrow: 'Baby showers · home and venue',
    headlineBefore: 'Tiny feet. ',
    headlineAccent: 'Big',
    headlineAfter: ' love.',
    subtitle: 'Godh Bharai rituals, pastel high teas, and gentle florals styled around the mother-to-be.',
    heroCta: 'Plan My Celebration',
    heroImage: IMAGES.card_baby_showers,
    heroAlt: 'Smiling expectant mother in pastel baby shower',
    gridHeadingBefore: 'Six baby shower ',
    gridHeadingAccent: 'themes',
    cards: [
      {
        title: 'Traditional Godh Bharai',
        description: 'Mogra garlands and cushioned brass seating.',
        image: IMAGES.decor_godh_bharai,
        alt: 'Traditional Godh Bharai floral swing',
      },
      {
        title: 'Blossom Garden',
        description: 'Cherry blossoms and botanical cake styling.',
        image: IMAGES.blossom_detail_florals,
        alt: 'Blossom Garden morning tea',
      },
      {
        title: 'Little Cloud Blue',
        description: 'Soft blue balloons and ivory buttercream.',
        image: IMAGES.decor_balloon_arch,
        alt: 'Little Cloud Blue balloons',
      },
      {
        title: 'Blush Cradle',
        description: 'Floral wooden cradle and cotton blessing cards.',
        image: IMAGES.decor_baby_cradle,
        alt: 'Blush Cradle centerpiece',
      },
      {
        title: 'Teddy Picnic',
        description: 'Plush throws and pastel sweet tables.',
        image: IMAGES.decor_kids_fantasy,
        alt: 'Teddy Picnic low seating',
      },
      {
        title: 'Floral Swing',
        description: 'Blossom-draped backdrop for family portraits.',
        image: IMAGES.decor_terrace_brunch,
        alt: 'Floral Swing backdrop',
      },
    ],
    croStripText: "Designed for the mother-to-be's comfort.",
    bandImage: IMAGES.decor_baby_cradle,
    bandAlt: 'Floral wooden baby cradle surrounded by pastel balloons',
    bandBefore: 'Soft florals, ',
    bandAccent: 'gentle',
    bandAfter: ' light.',
    middleSection: {
      type: 'two-card',
      leftKicker: 'Signature Surprise',
      leftTitle: 'Letters for the baby to read one day',
      leftBody: 'Handmade cotton blessing cards tucked into a keepsake linen box.',
      rightKicker: 'Ready 80 Minutes Before',
      rightTitle: 'Seating, cake & portraits ready',
      rightBody: 'Mother-to-be rests calmly while every garland and frame is finished.',
    },
    galleryHeadingBefore: 'Baby shower ',
    galleryHeadingAccent: 'gallery',
    galleryHeadingAfter: '',
    galleryImages: {
      topLeft: { src: IMAGES.decor_godh_bharai, alt: 'Godh Bharai floral swing' },
      midLeftA: { src: IMAGES.decor_baby_cradle, alt: 'Pastel floral wooden cradle' },
      midLeftB: { src: IMAGES.blossom_detail_cake, alt: 'Eggless botanical shower cake' },
      featureRight: { src: IMAGES.card_baby_showers, alt: 'Mother-to-be laughing with family' },
    },
    faqTitle: 'Baby Shower FAQs',
    faqs: [
      { q: 'Can you blend Godh Bharai with pastels?', a: 'Yes, we pair mogra and brass with soft ivory linen.' },
      { q: 'Do you arrange high-tea catering?', a: 'Yes, vegetarian high-tea or lunch menus are available.' },
      { q: 'Are florals fragrance-gentle?', a: 'Yes, we use mild blooms and unscented beeswax candles.' },
    ],
    formTitle: 'Plan a Baby Shower',
    formDefaultOccasion: 'Baby Showers',
    formCta: 'Plan My Celebration',
    showStartingPrice: true,
    exploreLinks: [
      { label: 'Birthdays', href: '/events/birthdays' },
      { label: 'Anniversaries', href: '/events/anniversaries' },
      { label: 'Family Celebrations', href: '/events/family-celebrations' },
    ],
  },

  'family-celebrations': {
    slug: 'family-celebrations',
    breadcrumbLabel: 'Family',
    eyebrow: 'Family gatherings · home and venue',
    headlineBefore: 'Everyone home. ',
    headlineAccent: 'All',
    headlineAfter: ' at once.',
    subtitle: 'Reunions, housewarmings, retirements & homecomings styled with warmth.',
    heroCta: 'Plan My Celebration',
    heroImage: IMAGES.decor_family_reunion,
    heroAlt: 'Multi-generational Indian family embracing in sunlit home',
    gridHeadingBefore: 'Six family ',
    gridHeadingAccent: 'occasions',
    cards: [
      {
        title: 'Reunion Lunch',
        description: 'Long linen tables and seasonal florals.',
        image: IMAGES.card_milestones,
        alt: 'Reunion Lunch floral table',
      },
      {
        title: 'Festive Evening',
        description: 'Fairy lights and fresh florals.',
        image: IMAGES.decor_memory_wall,
        alt: 'Festive Evening fairy lights',
      },
      {
        title: 'Housewarming',
        description: 'Botanical foyer and welcome table.',
        image: IMAGES.blossom_detail_florals,
        alt: 'Housewarming entrance florals',
      },
      {
        title: 'Retirement',
        description: 'Memory board and celebration cake.',
        image: IMAGES.promise_surprise,
        alt: 'Retirement tribute table',
      },
      {
        title: 'Graduation',
        description: 'Pastel tablescape and proud portraits.',
        image: IMAGES.decor_dessert_table,
        alt: 'Graduation dessert table',
      },
      {
        title: 'Homecoming',
        description: 'Warm welcome styling at the door.',
        image: IMAGES.decor_family_reunion,
        alt: 'Homecoming family embrace',
      },
    ],
    croStripText: 'Hosting every generation under one roof?',
    bandImage: IMAGES.decor_terrace_brunch,
    bandAlt: 'Sunlit terrace brunch table with Indian family',
    bandBefore: 'One long table, ',
    bandAccent: 'every',
    bandAfter: ' generation.',
    middleSection: {
      type: 'two-card',
      leftKicker: 'Signature Surprise',
      leftTitle: 'A tribute table for the person of the hour',
      leftBody: 'Printed timeline photos and a wax-sealed book of gratitude notes.',
      rightKicker: 'Ready 80 Minutes Before',
      rightTitle: 'Space, cake & portraits ready',
      rightBody: 'Unhurried embraces at the door while we handle every detail.',
    },
    galleryHeadingBefore: 'Family ',
    galleryHeadingAccent: 'gatherings',
    galleryHeadingAfter: ' gallery',
    galleryImages: {
      topLeft: { src: IMAGES.card_milestones, alt: 'Family reunion dinner table' },
      midLeftA: { src: IMAGES.decor_terrace_brunch, alt: 'Terrace brunch canopy' },
      midLeftB: { src: IMAGES.blossom_hero_family, alt: 'Elders and grandchildren smiling' },
      featureRight: { src: IMAGES.decor_family_reunion, alt: 'Multi-generational family embracing' },
    },
    faqTitle: 'Family Gathering FAQs',
    faqs: [
      { q: 'Can you style indoor rooms and courtyards?', a: 'Yes, we adapt seating and florals to any home space.' },
      { q: 'Do you arrange full lunch or dinner catering?', a: 'Yes, custom family menus are available on request.' },
      { q: 'Are multi-generational portraits included?', a: 'Yes, candid and posed family portraits are part of every event.' },
    ],
    formTitle: 'Plan a Family Celebration',
    formDefaultOccasion: 'Family Celebrations',
    formCta: 'Plan My Celebration',
    showStartingPrice: true,
    exploreLinks: [
      { label: 'Birthdays', href: '/events/birthdays' },
      { label: 'Anniversaries', href: '/events/anniversaries' },
      { label: 'Baby Showers', href: '/events/baby-showers' },
    ],
  },

  weddings: {
    slug: 'weddings',
    breadcrumbLabel: 'Weddings',
    eyebrow: 'Intimate weddings · mandap and rituals',
    headlineBefore: 'Two hearts. One ',
    headlineAccent: 'beautiful',
    headlineAfter: ' day.',
    subtitle: 'Intimate mandaps, ritual florals, and candid photography shaped around your family.',
    heroCta: 'Plan My Wedding',
    heroImage: IMAGES.wedding_hero,
    heroAlt: 'Indian wedding couple under pastel blush and ivory floral mandap',
    gridHeadingBefore: 'Six wedding ',
    gridHeadingAccent: 'ceremonies',
    cards: [
      {
        title: 'Engagement',
        description: 'Blush floral arches and ring ceremony seating.',
        image: IMAGES.proposal_setup,
        alt: 'Engagement floral arch and ring ceremony seating',
      },
      {
        title: 'Haldi',
        description: 'Sunlit marigolds, brass urli, and low cushions.',
        image: IMAGES.wedding_haldi_mehendi,
        alt: 'Sunlit Haldi marigold and brass vessel decor',
      },
      {
        title: 'Mehendi',
        description: 'Cushioned courtyard swings and pastel drapes.',
        image: IMAGES.decor_godh_bharai,
        alt: 'Mehendi courtyard swing and floral drapes',
      },
      {
        title: 'Sangeet',
        description: 'Warm fairy lights and acoustic stage florals.',
        image: IMAGES.decor_memory_wall,
        alt: 'Sangeet evening fairy lights and lounge',
      },
      {
        title: 'Wedding',
        description: 'Ivory mandaps styled for home or garden.',
        image: IMAGES.wedding_hero,
        alt: 'Intimate ivory and blush wedding mandap',
      },
      {
        title: 'Reception',
        description: 'Candlelit long tables and botanical centerpieces.',
        image: IMAGES.wedding_sangeet_reception,
        alt: 'Candlelit wedding reception dinner table',
      },
    ],
    croStripText: 'Planning one ritual or the whole weekend?',
    bandImage: IMAGES.wedding_sangeet_reception,
    bandAlt: 'Candlelit wedding reception table with ivory roses',
    bandBefore: 'Every ritual styled with ',
    bandAccent: 'quiet',
    bandAfter: ' grace.',
    middleSection: {
      type: 'spec-sheet',
      eyebrow: 'Atelier Spec Sheet · Ready 80 Minutes Early',
      heading: 'What we take care of',
      image: IMAGES.wedding_haldi_mehendi,
      imageAlt: 'Marigold and jasmine haldi courtyard styling',
      items: [
        { num: '01', title: 'Mandap & Rituals', detail: 'Architectural floral mandaps scaled for homes & villas.' },
        { num: '02', title: 'Fresh Florals', detail: 'Marigolds, mogra, brass urulis & hand-tied garlands.' },
        { num: '03', title: 'Guest Seating', detail: 'Low bolster lounges, linen drapes & shaded canopies.' },
        { num: '04', title: 'One Coordinator', detail: 'Single lead managing rituals, lighting & sound.' },
        { num: '05', title: 'Hospitality Touch', detail: 'Welcome itr, floral gajras & custom ceremony cards.' },
        { num: '06', title: 'Clean Pack-Down', detail: 'Quiet overnight or post-ceremony restoration.' },
      ],
    },
    galleryHeadingBefore: 'Setups to ',
    galleryHeadingAccent: 'inspire',
    galleryHeadingAfter: ' you',
    galleryImages: {
      topLeft: { src: IMAGES.wedding_haldi_mehendi, alt: 'Sunlit haldi and mehendi courtyard' },
      midLeftA: { src: IMAGES.wedding_sangeet_reception, alt: 'Candlelit reception dinner table' },
      midLeftB: { src: IMAGES.proposal_setup, alt: 'Engagement floral arch' },
      featureRight: { src: IMAGES.wedding_hero, alt: 'Pastel floral wedding mandap' },
    },
    faqTitle: 'Wedding FAQs',
    faqs: [
      { q: 'Can you style intimate home weddings?', a: 'Yes, we design mandaps and seating for courtyards, terraces, and private villas.' },
      { q: 'Can we book just Haldi or Engagement?', a: 'Yes, book a single ceremony or the full multi-day celebration.' },
      { q: 'Do you arrange private venues and catering?', a: 'Yes, boutique gardens, dining rooms, and custom menus are optional.' },
    ],
    formTitle: 'Plan a Wedding',
    formDefaultOccasion: 'Weddings',
    formCta: 'Plan My Wedding',
    showStartingPrice: false,
    exploreLinks: [
      { label: 'Anniversaries', href: '/events/anniversaries' },
      { label: 'Family Celebrations', href: '/events/family-celebrations' },
      { label: 'Corporate & Dinners', href: '/events/corporate-dinners' },
    ],
  },

  'corporate-dinners': {
    slug: 'corporate-dinners',
    breadcrumbLabel: 'Corporate & Dinners',
    eyebrow: 'Corporate events · private dinners',
    headlineBefore: 'Evenings ',
    headlineAccent: 'worth',
    headlineAfter: ' gathering for.',
    subtitle: 'Private dinners, team milestones & launches styled effortlessly from welcome to toast.',
    heroCta: 'Enquire for Your Event',
    heroImage: IMAGES.corp_dinner_hero,
    heroAlt: 'Refined private dinner party and corporate celebration around a long linen table',
    gridHeadingBefore: 'Six hosted ',
    gridHeadingAccent: 'formats',
    cards: [
      {
        title: 'Dinner Parties',
        description: 'Linen-draped tables, tapers, and curated florals.',
        image: IMAGES.corp_dinner_hero,
        alt: 'Private dinner party with linen and tapers',
      },
      {
        title: 'Annual Celebrations',
        description: 'Warm team dining and custom floral backdrops.',
        image: IMAGES.wedding_sangeet_reception,
        alt: 'Annual celebration dinner evening',
      },
      {
        title: 'Team Offsites',
        description: 'Sunlit terrace lounges and relaxed grazing tables.',
        image: IMAGES.decor_terrace_brunch,
        alt: 'Sunlit team offsite terrace lounge',
      },
      {
        title: 'Product Launches',
        description: 'Clean botanical displays and welcome reception styling.',
        image: IMAGES.corp_awards_launch,
        alt: 'Product launch floral backdrop and glass table',
      },
      {
        title: 'Award Nights',
        description: 'Intimate stage lighting and formal table settings.',
        image: IMAGES.blossom_detail_table,
        alt: 'Award night formal place setting',
      },
      {
        title: 'Festive Office Parties',
        description: 'Seasonal florals, dessert bars, and evening glow.',
        image: IMAGES.decor_dessert_table,
        alt: 'Festive office party dessert bar',
      },
    ],
    croStripText: 'Hosting clients or your whole team?',
    bandImage: IMAGES.corp_awards_launch,
    bandAlt: 'Corporate celebration lounge with ivory floral backdrop',
    bandBefore: 'Hosted ',
    bandAccent: 'effortlessly',
    bandAfter: ' from welcome to toast.',
    middleSection: {
      type: 'spec-sheet',
      eyebrow: 'Atelier Spec Sheet · Ready 80 Minutes Early',
      heading: 'What we take care of',
      image: IMAGES.corp_dinner_hero,
      imageAlt: 'Candlelit executive dinner tablescape',
      items: [
        { num: '01', title: 'Tablescapes', detail: 'Linen runners, brass taper holders & architectural florals.' },
        { num: '02', title: 'Brand Subtlety', detail: 'Monogrammed menus & place cards without loud banners.' },
        { num: '03', title: 'Lighting & Mood', detail: 'Warm ambient dimmers & acoustic-ready lounge zones.' },
        { num: '04', title: 'One Coordinator', detail: 'Dedicated producer synced with your EA or host.' },
        { num: '05', title: 'Gifting & Keepsakes', detail: 'Curated departure favours placed at each setting.' },
        { num: '06', title: 'Seamless Wrap', detail: 'Rapid post-dinner strike with zero disruption.' },
      ],
    },
    galleryHeadingBefore: 'Setups to ',
    galleryHeadingAccent: 'inspire',
    galleryHeadingAfter: ' you',
    galleryImages: {
      topLeft: { src: IMAGES.corp_awards_launch, alt: 'Corporate launch floral backdrop' },
      midLeftA: { src: IMAGES.blossom_detail_table, alt: 'Linen place setting with florals' },
      midLeftB: { src: IMAGES.decor_terrace_brunch, alt: 'Terrace offsite lounge' },
      featureRight: { src: IMAGES.corp_dinner_hero, alt: 'Private dinner party long table' },
    },
    faqTitle: 'Corporate & Dinner FAQs',
    faqs: [
      { q: 'Can you style inside our office or private dining room?', a: 'Yes, we transform boardrooms, terraces, and private dining rooms cleanly.' },
      { q: 'Do you handle venue and catering too?', a: 'Yes, private dining venues and curated menus are optional.' },
      { q: 'Can you match our brand palette?', a: 'Yes, florals, linens, and printed menus can reflect your brand palette.' },
    ],
    formTitle: 'Plan a Corporate Event or Dinner',
    formDefaultOccasion: 'Corporate Events',
    formCta: 'Enquire for Your Event',
    showStartingPrice: false,
    exploreLinks: [
      { label: 'Weddings', href: '/events/weddings' },
      { label: 'Anniversaries', href: '/events/anniversaries' },
      { label: 'Family Celebrations', href: '/events/family-celebrations' },
    ],
  },
};
