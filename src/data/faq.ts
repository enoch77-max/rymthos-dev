import type { DoodleName, Tone } from '../components/ui/Doodle';

/**
 * `a` is the short on-page answer. `long` is the complete answer used in the
 * FAQPage structured data, where search engines and AI answer engines quote
 * from — more specific text there earns more featured-snippet and citation
 * opportunities without lengthening the page.
 */
export const FAQ_ITEMS: { q: string; a: string; long: string; icon: DoodleName; tone: Tone }[] = [
  {
    q: 'What does the starting price cover?',
    a: 'You work directly with the builder: no account managers, no hand-offs. Testing and docs are still included.',
    long: 'The starting price covers the design, development, testing, and handover of the features listed in your package. You work directly with the engineer building your project. We agree on the price of any extras before we begin.',
    icon: 'coin',
    tone: 'yellow',
  },
  {
    q: 'How does the payment schedule work?',
    a: '50% starts the build. 50% is due after you approve the live preview. Extra scope is quoted first.',
    long: 'Scope and a fixed quote are agreed in writing first. 50% is paid to start the build and reserves your slot; the remaining 50% is due only after you review the working preview on a live staging link. Any additional scope is quoted separately before it begins.',
    icon: 'wallet',
    tone: 'blue',
  },
  {
    q: 'What tasks can you automate with AI?',
    a: 'Answer FAQs, qualify leads, read documents, draft replies and book slots. One clear workflow, human-reviewed.',
    long: 'An assistant can answer questions using your approved content, extract fields from documents, draft replies, or book calendar slots. We build in a review step so your team decides what goes out to customers.',
    icon: 'ai',
    tone: 'lilac',
  },
  {
    q: 'Are there any ongoing costs?',
    a: 'None. Hosting, domains and AI usage stay in your own accounts at provider prices.',
    long: 'Hosting, domains, AI usage, and payment processing can have recurring costs. You pay those providers at their published rates, with no markup from us. We flag expected running costs before the build.',
    icon: 'shield',
    tone: 'mint',
  },
  {
    q: 'Will I own the source code?',
    a: 'Yes. Source code, docs and accounts are handed over after final payment.',
    long: 'Yes. After final payment you receive the full source repository, deployment details, automation workflows and documentation. Provider accounts (hosting, domain, AI, payments) remain in your name wherever the service allows it.',
    icon: 'key',
    tone: 'coral',
  },
  {
    q: 'What happens after launch?',
    a: 'Bugs fixed free for 30 days. Optional care after that. New features are quoted before they start.',
    long: 'Defects within the agreed scope are fixed free for 30 days. After that you can manage everything yourself or choose an optional care plan (Shield from $20/month, Growth from $60/month). New features are always scoped and priced separately, so there are no surprise charges.',
    icon: 'rocket',
    tone: 'red',
  },
];
