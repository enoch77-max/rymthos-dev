import type { BuildKind } from './builder';

export type BusinessId = 'restaurant' | 'salon' | 'clinic' | 'boutique' | 'fitness' | 'consultancy';

export interface BusinessItem {
  name: string;
  detail: string;
  price: string;
}

export interface BusinessQuestion {
  /** Customer's message, as they would type it. */
  ask: string;
  /** Assistant reply. `{name}` is replaced with the business name. */
  reply: string;
  /** What the assistant did behind the scenes, shown as a small outcome line. */
  outcome: string;
}

export interface BusinessProfile {
  id: BusinessId;
  label: string;
  /** Default business name, used until the visitor types their own. */
  defaultName: string;
  tagline: string;
  photo: string;
  photoAlt: string;
  palette: {
    ink: string;
    accent: string;
    accentInk: string;
    soft: string;
    paper: string;
  };
  serif: boolean;
  /** Public-facing website. */
  web: {
    nav: [string, string, string];
    headline: string;
    sub: string;
    cta: string;
    secondary: string;
    hours: string;
    highlights: [string, string, string];
  };
  /** The customer-facing app flow. */
  app: {
    title: string;
    itemsLabel: string;
    items: [BusinessItem, BusinessItem, BusinessItem];
    whenLabel: string;
    slots: [string, string, string, string];
    confirm: string;
    confirmed: string;
    reminder: string;
  };
  /** Assistant conversation. */
  assistant: {
    customer: string;
    questions: [BusinessQuestion, BusinessQuestion, BusinessQuestion];
  };
  /** Owner dashboard. */
  dash: {
    greeting: string;
    metrics: {
      today: [[string, string], [string, string], [string, string], [string, string]];
      week: [[string, string], [string, string], [string, string], [string, string]];
    };
    listTitle: string;
    rows: [string, string, string][];
    assistantLine: string;
  };
  /** Which builder package this type maps to. */
  kind: BuildKind;
  /** Starting price shown in the summary. */
  from: { usd: number; bdt: number };
}

export const BUSINESSES: BusinessProfile[] = [
  {
    id: 'restaurant',
    label: 'Restaurant',
    defaultName: 'Ember & Oak',
    tagline: 'Wood-fired cooking, open late.',
    photo: '/images/biz/restaurant.webp',
    photoAlt: 'A warm, candlelit dining room',
    palette: {
      ink: '#1b1410',
      accent: '#d9743a',
      accentInk: '#1b1410',
      soft: '#f3e6d8',
      paper: '#fbf6ee',
    },
    serif: true,
    web: {
      nav: ['Menu', 'Private dining', 'Find us'],
      headline: 'Dinner that feels like an occasion.',
      sub: 'Seasonal plates from a wood-fired kitchen. Walk in, or save your table in ten seconds.',
      cta: 'Book a table',
      secondary: 'See the menu',
      hours: 'Open tonight 5:00pm – 11:00pm',
      highlights: [
        'Tasting menu, Thursday to Sunday',
        'Private room for up to 14',
        'Walk-ins welcome at the bar',
      ],
    },
    app: {
      title: 'Reserve a table',
      itemsLabel: 'Party size',
      items: [
        { name: 'Table for 2', detail: 'Window or bar seating', price: 'No deposit' },
        { name: 'Table for 4', detail: 'Main dining room', price: 'No deposit' },
        { name: 'Private room', detail: 'Up to 14 guests', price: '$200 deposit' },
      ],
      whenLabel: 'Tonight',
      slots: ['6:00pm', '7:30pm', '8:15pm', '9:00pm'],
      confirm: 'Reserve table',
      confirmed: 'Your table is reserved.',
      reminder: 'We will text you a reminder two hours before.',
    },
    assistant: {
      customer: 'Priya',
      questions: [
        {
          ask: 'Hi! Do you have anything for 4 people tonight around 8?',
          reply:
            'We do — {name} has an 8:15pm table for four in the main dining room tonight. Shall I hold it for you? I just need a name and a mobile number.',
          outcome: 'Checked live availability and offered the next open slot',
        },
        {
          ask: 'Is the tasting menu on tonight? Any vegetarian options?',
          reply:
            'The tasting menu runs Thursday to Sunday, so yes, it is on tonight. There is a full vegetarian version — just mention it when you book and the kitchen will have it ready.',
          outcome: 'Answered from your menu and opening hours',
        },
        {
          ask: 'Can we bring a cake for a birthday?',
          reply:
            'Of course. There is no fee for bringing your own cake, and we are happy to plate it with candles. I have added a note to your reservation so the team knows.',
          outcome: 'Added a note to the booking for the floor team',
        },
      ],
    },
    dash: {
      greeting: 'Tonight at {name}',
      metrics: {
        today: [
          ['Covers booked', '86'],
          ['Revenue so far', '$3,420'],
          ['Tables open at 8pm', '3'],
          ['Messages answered', '14'],
        ],
        week: [
          ['Covers booked', '612'],
          ['Revenue', '$24,860'],
          ['Avg. spend per guest', '$41'],
          ['Messages answered', '97'],
        ],
      },
      listTitle: 'Reservations tonight',
      rows: [
        ['Lena Ortiz', 'Table for 2 · 6:00pm', 'Seated'],
        ['Hassan Ali', 'Table for 4 · 7:30pm', 'Confirmed'],
        ['Mira Chen', 'Private room · 8:00pm', 'Deposit paid'],
        ['Owen Pratt', 'Table for 2 · 9:00pm', 'Confirmed'],
      ],
      assistantLine:
        'Your assistant answered 14 messages today and took 6 reservations while the floor was busy.',
    },
    kind: 'website',
    from: { usd: 350, bdt: 40000 },
  },
  {
    id: 'salon',
    label: 'Salon & spa',
    defaultName: 'Studio Nadia',
    tagline: 'Hair, colour and calm.',
    photo: '/images/biz/salon.webp',
    photoAlt: 'A bright, modern salon with round mirrors',
    palette: {
      ink: '#2a1f26',
      accent: '#7a3b5e',
      accentInk: '#fff6f2',
      soft: '#f5e8e4',
      paper: '#fdf8f5',
    },
    serif: true,
    web: {
      nav: ['Services', 'Our team', 'Gift cards'],
      headline: 'Leave looking like yourself, only better.',
      sub: 'Cuts, colour and treatments by a small team who remember how you like it. Book online, any time.',
      cta: 'Book an appointment',
      secondary: 'View services',
      hours: 'Open today 9:00am – 7:00pm',
      highlights: [
        'Colour specialists on site',
        'Free consultation for new clients',
        'Late nights Thursday',
      ],
    },
    app: {
      title: 'Book an appointment',
      itemsLabel: 'Service',
      items: [
        { name: 'Cut & finish', detail: '60 min with Nadia or Elena', price: '$65' },
        { name: 'Colour & gloss', detail: '2 hours, includes blow-dry', price: '$140' },
        { name: 'Scalp treatment', detail: '45 min', price: '$55' },
      ],
      whenLabel: 'Thursday',
      slots: ['9:30am', '11:00am', '1:30pm', '4:00pm'],
      confirm: 'Confirm booking',
      confirmed: 'You are booked in.',
      reminder: 'We will remind you the day before. Reschedule any time from the app.',
    },
    assistant: {
      customer: 'Sofia',
      questions: [
        {
          ask: 'Hi, do you have any colour appointments this week?',
          reply:
            'Yes — {name} has colour slots on Thursday at 11:00am and 4:00pm, both with Elena. Colour and gloss takes about two hours. Would either of those suit you?',
          outcome: 'Found two open slots in the stylist’s calendar',
        },
        {
          ask: 'How much is a cut for long hair?',
          reply:
            'A cut and finish is $65 and takes about an hour, whatever your length. If you would like a colour refresh at the same time, we can book both together and save you a second visit.',
          outcome: 'Answered from your price list',
        },
        {
          ask: 'I need to move my Friday appointment to next week.',
          reply:
            'No problem. I have moved your cut and finish from Friday to next Tuesday at 1:30pm with the same stylist. You will get a new reminder the day before.',
          outcome: 'Rescheduled the booking and updated the reminder',
        },
      ],
    },
    dash: {
      greeting: 'Today at {name}',
      metrics: {
        today: [
          ['Appointments', '18'],
          ['Revenue so far', '$1,560'],
          ['Chairs free this afternoon', '2'],
          ['Messages answered', '22'],
        ],
        week: [
          ['Appointments', '104'],
          ['Revenue', '$9,820'],
          ['Rebooked before leaving', '68%'],
          ['Messages answered', '131'],
        ],
      },
      listTitle: 'Today’s schedule',
      rows: [
        ['Sofia Marchetti', 'Colour & gloss · 11:00am', 'In chair'],
        ['Mira Chen', 'Cut & finish · 1:30pm', 'Confirmed'],
        ['June Park', 'Scalp treatment · 2:30pm', 'Confirmed'],
        ['Dara Silva', 'Cut & finish · 4:00pm', 'Reminder sent'],
      ],
      assistantLine:
        'Your assistant filled two cancellations from the waitlist today without anyone picking up the phone.',
    },
    kind: 'mobile',
    from: { usd: 350, bdt: 40000 },
  },
  {
    id: 'clinic',
    label: 'Clinic',
    defaultName: 'Harbour Dental',
    tagline: 'Gentle, modern dentistry.',
    photo: '/images/biz/clinic.webp',
    photoAlt: 'A calm, modern clinic treatment room',
    palette: {
      ink: '#13262b',
      accent: '#176b5f',
      accentInk: '#f0fffb',
      soft: '#e3f1ef',
      paper: '#f6fbfa',
    },
    serif: false,
    web: {
      nav: ['Treatments', 'New patients', 'Contact'],
      headline: 'Dental care that respects your time.',
      sub: 'Same-week appointments, clear prices and reminders that actually arrive. New patients welcome.',
      cta: 'Book a visit',
      secondary: 'See our prices',
      hours: 'Open today 8:00am – 6:00pm',
      highlights: [
        'Emergency slots held every morning',
        'Transparent prices, no surprises',
        'Free parking behind the clinic',
      ],
    },
    app: {
      title: 'Book a visit',
      itemsLabel: 'Appointment',
      items: [
        { name: 'Check-up & clean', detail: '40 min with the hygienist', price: '$95' },
        { name: 'New patient exam', detail: '60 min, includes X-rays', price: '$120' },
        { name: 'Emergency visit', detail: 'Same day, 30 min', price: '$80' },
      ],
      whenLabel: 'Tomorrow',
      slots: ['8:30am', '10:00am', '2:15pm', '4:45pm'],
      confirm: 'Confirm appointment',
      confirmed: 'Your appointment is confirmed.',
      reminder:
        'Fill in your forms from your phone before you arrive, and we will remind you the day before.',
    },
    assistant: {
      customer: 'Daniel',
      questions: [
        {
          ask: 'I have a bad toothache. Can anyone see me today?',
          reply:
            'I am sorry to hear that. {name} keeps emergency slots every morning — there is one at 10:00am today. I can book it for you now; please bring a list of any medication you take.',
          outcome: 'Booked an emergency slot and flagged it to the front desk',
        },
        {
          ask: 'How much is a check-up and clean?',
          reply:
            'A check-up and clean is $95 and takes about 40 minutes with the hygienist. New patients start with a full exam including X-rays for $120.',
          outcome: 'Answered from your price list',
        },
        {
          ask: 'Do I need to bring anything to my first visit?',
          reply:
            'Just yourself and any insurance details. Your medical history form is already waiting in your app, so you can fill it in from the sofa rather than the waiting room.',
          outcome: 'Sent the new patient forms to their phone',
        },
      ],
    },
    dash: {
      greeting: 'Today at {name}',
      metrics: {
        today: [
          ['Patients booked', '24'],
          ['Revenue so far', '$2,180'],
          ['Emergency slots left', '1'],
          ['Messages answered', '31'],
        ],
        week: [
          ['Patients booked', '138'],
          ['Revenue', '$14,300'],
          ['Forms completed at home', '81%'],
          ['Messages answered', '176'],
        ],
      },
      listTitle: 'Today’s patients',
      rows: [
        ['Daniel Reyes', 'Emergency visit · 10:00am', 'Arrived'],
        ['Amara Cole', 'Check-up & clean · 11:00am', 'Forms done'],
        ['Theo Kim', 'New patient exam · 2:15pm', 'Confirmed'],
        ['Nia Singh', 'Check-up & clean · 4:45pm', 'Reminder sent'],
      ],
      assistantLine:
        'Your assistant booked 9 appointments and chased 3 unconfirmed ones today, so reception could focus on the people in the room.',
    },
    kind: 'webapp',
    from: { usd: 500, bdt: 55000 },
  },
  {
    id: 'boutique',
    label: 'Boutique',
    defaultName: 'Maison Lune',
    tagline: 'Considered pieces, small runs.',
    photo: '/images/biz/boutique.webp',
    photoAlt: 'A minimal clothing rail with new arrivals',
    palette: {
      ink: '#1f1d1a',
      accent: '#1f1d1a',
      accentInk: '#f7f3ec',
      soft: '#efe9df',
      paper: '#faf7f2',
    },
    serif: true,
    web: {
      nav: ['New in', 'Collections', 'Journal'],
      headline: 'New arrivals, made to be kept.',
      sub: 'Small-batch clothing and objects, chosen slowly. Free delivery over $120, easy returns within 30 days.',
      cta: 'Shop new arrivals',
      secondary: 'Our story',
      hours: 'Orders before 2pm ship the same day',
      highlights: ['Free delivery over $120', 'Returns within 30 days', 'Gift wrapping on request'],
    },
    app: {
      title: 'Your bag',
      itemsLabel: 'Add to bag',
      items: [
        { name: 'Linen overshirt', detail: 'Oat · Sizes XS–XL', price: '$140' },
        { name: 'Wool scarf', detail: 'Charcoal · One size', price: '$85' },
        { name: 'Ceramic mug set', detail: 'Set of 2', price: '$48' },
      ],
      whenLabel: 'Delivery',
      slots: ['Standard', 'Express', 'Collect in store', 'Gift wrap'],
      confirm: 'Place order',
      confirmed: 'Your order is on its way.',
      reminder: 'We will text you when it ships and again when it is out for delivery.',
    },
    assistant: {
      customer: 'Hana',
      questions: [
        {
          ask: 'Do you have the linen overshirt in a medium?',
          reply:
            'Yes — {name} has the linen overshirt in oat, size medium, in stock right now. It runs slightly relaxed, so if you prefer a closer fit a small would also work. Shall I add one to your bag?',
          outcome: 'Checked live stock and sizing notes',
        },
        {
          ask: 'If I order today, when will it arrive?',
          reply:
            'Orders placed before 2pm ship the same day. With standard delivery you would have it in two to three days; express is next day if you order in the next hour.',
          outcome: 'Answered from your shipping rules',
        },
        {
          ask: 'Can I return something I bought as a gift?',
          reply:
            'Absolutely. Gifts can be returned or exchanged within 30 days with the gift receipt — the recipient can start it from the link in the delivery text, no login needed.',
          outcome: 'Shared the returns policy and the self-serve link',
        },
      ],
    },
    dash: {
      greeting: 'Today at {name}',
      metrics: {
        today: [
          ['Orders', '42'],
          ['Revenue so far', '$3,980'],
          ['Items low in stock', '3'],
          ['Messages answered', '19'],
        ],
        week: [
          ['Orders', '268'],
          ['Revenue', '$23,640'],
          ['Returned', '4%'],
          ['Messages answered', '118'],
        ],
      },
      listTitle: 'Orders to pack',
      rows: [
        ['Hana Suzuki', 'Linen overshirt · Express', 'Packing'],
        ['Owen Pratt', 'Wool scarf · Gift wrap', 'New'],
        ['Lena Ortiz', 'Ceramic mug set · Standard', 'New'],
        ['Mira Chen', '2 items · Collect in store', 'Ready'],
      ],
      assistantLine:
        'Your assistant answered 19 sizing and delivery questions today — the kind that used to end in an abandoned bag.',
    },
    kind: 'store',
    from: { usd: 450, bdt: 50000 },
  },
  {
    id: 'fitness',
    label: 'Fitness studio',
    defaultName: 'Form Studio',
    tagline: 'Small classes, real progress.',
    photo: '/images/biz/fitness.webp',
    photoAlt: 'A bright studio lined with reformer machines',
    palette: {
      ink: '#161a17',
      accent: '#c7ef5b',
      accentInk: '#161a17',
      soft: '#e9f0dc',
      paper: '#f6f8f2',
    },
    serif: false,
    web: {
      nav: ['Classes', 'Memberships', 'Trainers'],
      headline: 'Classes of eight. Coaches who know your name.',
      sub: 'Reformer, strength and mobility in a studio that never feels crowded. First class is on us.',
      cta: 'Book a class',
      secondary: 'See the timetable',
      hours: 'First class today at 6:30am · Last at 7:30pm',
      highlights: [
        'Maximum 8 per class',
        'Freeze your membership any time',
        'Showers, towels and lockers included',
      ],
    },
    app: {
      title: 'Book a class',
      itemsLabel: 'Class',
      items: [
        { name: 'Reformer flow', detail: '50 min · 3 spots left', price: 'Included' },
        { name: 'Strength basics', detail: '45 min · 5 spots left', price: 'Included' },
        { name: 'Mobility reset', detail: '30 min · 2 spots left', price: 'Included' },
      ],
      whenLabel: 'Tomorrow',
      slots: ['6:30am', '7:30am', '12:15pm', '6:00pm'],
      confirm: 'Reserve my spot',
      confirmed: 'Your spot is saved.',
      reminder: 'Cancel up to 2 hours before and your credit comes straight back.',
    },
    assistant: {
      customer: 'Marcus',
      questions: [
        {
          ask: 'Is there space in the 6:30am reformer class tomorrow?',
          reply:
            'There are 3 spots left in tomorrow’s 6:30am reformer flow at {name}. Want me to reserve one for you? If it fills up, I can add you to the waitlist for 7:30am as a backup.',
          outcome: 'Checked class capacity and offered a backup',
        },
        {
          ask: 'How does the membership work if I travel a lot?',
          reply:
            'You can freeze your membership for any week you are away, as often as you like, straight from the app. Your credits pause and pick up again when you are back — nothing is lost.',
          outcome: 'Explained the freeze policy and where to do it',
        },
        {
          ask: 'I have never done reformer before. Which class should I start with?',
          reply:
            'Start with Strength basics or the Tuesday reformer intro — both are built for first-timers. Your first class is free, and the coach will set the machine up with you before you begin.',
          outcome: 'Recommended a beginner class and applied the free trial',
        },
      ],
    },
    dash: {
      greeting: 'Today at {name}',
      metrics: {
        today: [
          ['Class bookings', '71'],
          ['Revenue so far', '$1,240'],
          ['Spots left today', '9'],
          ['Messages answered', '26'],
        ],
        week: [
          ['Class bookings', '486'],
          ['Revenue', '$11,900'],
          ['Members active', '212'],
          ['Messages answered', '164'],
        ],
      },
      listTitle: 'Next classes',
      rows: [
        ['Reformer flow', '6:00pm · 7 of 8 booked', 'Nearly full'],
        ['Strength basics', '7:30pm · 5 of 8 booked', 'Open'],
        ['Mobility reset', 'Tomorrow 6:30am · 6 of 8', 'Open'],
        ['Reformer flow', 'Tomorrow 7:30am · 8 of 8', 'Waitlist'],
      ],
      assistantLine:
        'Your assistant moved 4 people off the waitlist today and reminded 11 members about tonight’s classes.',
    },
    kind: 'mobile',
    from: { usd: 350, bdt: 40000 },
  },
  {
    id: 'consultancy',
    label: 'Consultancy',
    defaultName: 'Bright & Co.',
    tagline: 'Advice you can act on.',
    photo: '/images/biz/consultancy.webp',
    photoAlt: 'A modern office meeting in progress',
    palette: {
      ink: '#15202e',
      accent: '#c9a45c',
      accentInk: '#15202e',
      soft: '#e9edf1',
      paper: '#f7f8fa',
    },
    serif: true,
    web: {
      nav: ['What we do', 'Clients', 'Insights'],
      headline: 'Clear advice for growing businesses.',
      sub: 'Accounting, planning and strategy from a team that explains things in plain language. Book a free first call.',
      cta: 'Book a free call',
      secondary: 'How we work',
      hours: 'Calls available Monday to Friday, 9am – 5pm',
      highlights: [
        'Fixed monthly fees, no hourly surprises',
        'Your own client portal',
        'Replies within one business day',
      ],
    },
    app: {
      title: 'Book a call',
      itemsLabel: 'What is it about?',
      items: [
        { name: 'Free first call', detail: '30 min · Get to know you', price: 'Free' },
        { name: 'Tax planning review', detail: '60 min with a senior adviser', price: '$220' },
        { name: 'Growth strategy session', detail: '90 min workshop', price: '$450' },
      ],
      whenLabel: 'This week',
      slots: ['Tue 10:00am', 'Tue 2:30pm', 'Wed 11:00am', 'Thu 3:00pm'],
      confirm: 'Book the call',
      confirmed: 'Your call is booked.',
      reminder: 'A calendar invite and video link are on their way to your inbox.',
    },
    assistant: {
      customer: 'Rachel',
      questions: [
        {
          ask: 'Hi, I run a small bakery. Do you work with businesses my size?',
          reply:
            'Yes — most of the businesses {name} works with have between two and twenty people, and food businesses are very familiar territory. The best first step is a free 30-minute call; would Tuesday at 10am or Wednesday at 11am suit?',
          outcome: 'Qualified the enquiry and offered two call times',
        },
        {
          ask: 'What do your monthly fees usually come to?',
          reply:
            'Most clients your size pay a fixed monthly fee between $250 and $600 depending on what you need covered. There are no hourly surprises — you will know the number before you sign anything.',
          outcome: 'Answered from your pricing guide',
        },
        {
          ask: 'Where do I upload my receipts and invoices?',
          reply:
            'Everything goes into your client portal — you can photograph receipts from your phone and they land in the right place. I have just sent the login link to your email.',
          outcome: 'Sent the portal invitation',
        },
      ],
    },
    dash: {
      greeting: 'This week at {name}',
      metrics: {
        today: [
          ['Calls booked', '6'],
          ['Invoices sent', '$8,400'],
          ['Documents waiting on clients', '4'],
          ['Messages answered', '17'],
        ],
        week: [
          ['Calls booked', '23'],
          ['Invoices sent', '$36,200'],
          ['New enquiries', '11'],
          ['Messages answered', '92'],
        ],
      },
      listTitle: 'Upcoming calls',
      rows: [
        ['Rachel Adeyemi', 'Free first call · Tue 10:00am', 'Confirmed'],
        ['Northgate Co.', 'Tax planning review · Tue 2:30pm', 'Prep done'],
        ['Hassan Ali', 'Growth strategy session · Wed', 'Deposit paid'],
        ['Kite Legal', 'Quarterly review · Thu 3:00pm', 'Confirmed'],
      ],
      assistantLine:
        'Your assistant qualified 11 new enquiries this week and booked 6 of them straight into the calendar.',
    },
    kind: 'webapp',
    from: { usd: 500, bdt: 55000 },
  },
];

export const BUSINESS_IDS = BUSINESSES.map((business) => business.id);

export function getBusiness(id: string | null | undefined): BusinessProfile {
  return BUSINESSES.find((business) => business.id === id) ?? BUSINESSES[0];
}

export const NAME_LIMIT = 28;

export function cleanName(value: string) {
  return value
    .replace(/\s+/g, ' ')
    .replace(/[<>{}]/g, '')
    .slice(0, NAME_LIMIT);
}

export function fill(template: string, name: string) {
  return template.replace(/\{name\}/g, name);
}

export const PIECES = [
  {
    id: 'website',
    label: 'Your website',
    copy: 'The first thing customers see. Built to make them book, order or call.',
  },
  {
    id: 'app',
    label: 'Your customers’ app',
    copy: 'Booking, ordering and reminders from their phone — no phone calls needed.',
  },
  {
    id: 'assistant',
    label: 'Your AI assistant',
    copy: 'Answers customers in seconds, day or night, using your real hours and prices.',
  },
  {
    id: 'dashboard',
    label: 'Your dashboard',
    copy: 'Everything happening in your business, on one screen you actually understand.',
  },
] as const;
