import type { DoodleName, Tone } from '../components/ui/Doodle';
type Svc = {
  id: string;
  short: string;
  name: string;
  icon: DoodleName;
  tone: Tone;
  usd: number;
  bdt: number;
  days: string;
  summary: string;
  tools: string[];
  includes: [string, DoodleName][];
  examples: { tab: string; input: string; output: string; result: string }[];
};

export const services: Svc[] = [
  {
    id: 'chat',
    short: 'Chat',
    name: 'Website & WhatsApp concierge',
    icon: 'chat',
    tone: 'blue',
    usd: 200,
    bdt: 23000,
    days: '4–7 days',
    summary: 'Answers routine questions. Hands real leads to you.',
    tools: ['OpenAI / Claude', 'Your FAQs', 'Web / WhatsApp'],
    includes: [
      ['Branded chat', 'chat'],
      ['Tested answers', 'check'],
      ['Lead handoff', 'bolt'],
    ],
    examples: [
      {
        tab: 'Price',
        input: 'Price of a business site?',
        output: 'Business Hub starts at $350. 50% to start, 50% after preview.',
        result: 'Answers from your price sheet',
      },
      {
        tab: 'Handoff',
        input: 'Urgent. Can a human help?',
        output: 'Done. Your team has the details. WhatsApp or email?',
        result: 'Routed to a real person',
      },
    ],
  },
  {
    id: 'workflow',
    short: 'Flow',
    name: 'Lead & document automation',
    icon: 'bolt',
    tone: 'yellow',
    usd: 250,
    bdt: 28000,
    days: '5–10 days',
    summary: 'Moves repetitive admin between your tools.',
    tools: ['n8n / Make', 'AI extraction', 'Sheets / Notion'],
    includes: [
      ['2–4 tools linked', 'layers'],
      ['Draft replies', 'mail'],
      ['Approval step', 'shield'],
    ],
    examples: [
      {
        tab: 'Lead',
        input: 'Sarah wants a clinic site with booking. $350–600.',
        output: 'Type: Clinic + booking\nFit: Strong\nNext: send drafted reply',
        result: 'Logged + reply drafted',
      },
      {
        tab: 'Invoice',
        input: 'INV-2048.pdf',
        output: 'Vendor: Apex Packaging\nTotal: $1,420\nMath: ✓ passed',
        result: 'Fields extracted for review',
      },
    ],
  },
  {
    id: 'voice',
    short: 'Voice',
    name: 'AI receptionist & scheduler',
    icon: 'mic',
    tone: 'coral',
    usd: 350,
    bdt: 40000,
    days: '7–10 days',
    summary: 'Takes calls and books slots. Escalates to a person.',
    tools: ['Vapi', 'ElevenLabs', 'Cal.com / Calendar'],
    includes: [
      ['Call script + voice', 'mic'],
      ['Live booking', 'calendar'],
      ['Summary to phone', 'phone'],
    ],
    examples: [
      {
        tab: 'Clinic',
        input: 'Cleaning slot Thursday afternoon?',
        output: 'Thu 3:30 PM is free. Book it?',
        result: 'Held only after confirmation',
      },
      {
        tab: 'Restaurant',
        input: 'Table for six, 8 PM. Parking?',
        output: 'Parking is behind. Table for six requested.',
        result: 'Staff notified',
      },
    ],
  },
  {
    id: 'content',
    short: 'Content',
    name: 'Catalog, SEO & localization',
    icon: 'globe',
    tone: 'mint',
    usd: 200,
    bdt: 23000,
    days: '4–7 days',
    summary: 'Turns notes into product copy and translations.',
    tools: ['AI vision', 'SEO fields', 'BN / AR / EN'],
    includes: [
      ['Brand tone guide', 'pencil'],
      ['Copy + SEO fields', 'tag'],
      ['Review before publish', 'eye'],
    ],
    examples: [
      {
        tab: 'Copy',
        input: 'Leather weekender, brass zips. ৳6,500',
        output: 'Heritage Leather Weekender\nFull-grain · 16″ laptop sleeve',
        result: 'Editable draft, never auto-published',
      },
      {
        tab: 'Bengali',
        input: 'Order by 4 PM for same-day Dhaka dispatch.',
        output: 'বিকেল ৪টার মধ্যে অর্ডার করলে ঢাকায় সেম-ডে ডেলিভারি।',
        result: 'Localized for review',
      },
    ],
  },
];
