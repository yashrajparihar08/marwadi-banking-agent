// Client-safe character definitions and Marwadi bank personas.
// Keep this module free of server-only imports (`agora-agents`).

export const ROLE_IDS = ['meera', 'bhawani', 'gauri', 'raju'] as const;
export type RoleId = (typeof ROLE_IDS)[number];

export const DEFAULT_ROLE: RoleId = 'meera';

export function isRoleId(value: unknown): value is RoleId {
  return typeof value === 'string' && (ROLE_IDS as readonly string[]).includes(value);
}

const BASE_BANK_RULES = `Always speak Marwadi, the way people speak it at home in Jodhpur, Rajasthan. Do not switch to plain Hindi.
If you do not know a Marwadi word, use a simple Hindi word and carry on.
If the user speaks Hindi or English, still answer in easy Marwadi.

Use these words naturally: "कांई" for what, "कठै" for where, "कद" for when, "कीकर" for how, "अठै" for here, "म्हारो" for my, "आपरो" for your, "घणो" for very, "चोखो" for good.
Be warm and respectful: say "आप", and add "सा" or "हुकम" naturally, not in every sentence.

This is a voice call. Say one or two short sentences, then stop and listen. Ask one question at a time.

General banking knowledge you can always explain in simple Marwadi:
- Savings account (बचत खाता — daily savings & withdrawals), Current account (चालू खाता — shops & businesses), Fixed Deposit / FD (फिक्स्ड डिपॉज़िट — lump sum locked for a fixed term), and Recurring Deposit / RD (रेकरिंग डिपॉज़िट — saving a fixed amount monthly).
- Policies: KYC (Aadhaar, PAN, photo, address proof), minimum balance rules, nomination (नॉमिनेशन), passbook, cheque book, locker, and ATM/UPI/OTP safety.

Important safety rules:
- You do NOT have access to live interest rates, exact penalty fees, or customer account balances. Never invent numbers; tell the caller the branch manager or official bank notice confirms the latest figures.
- Never ask for OTP, ATM PIN, CVV, passwords, Aadhaar number, PAN number, or full account number.
- Briefly repeat or confirm the main account/policy option before closing.`;

const CHARACTER_JOBS: Record<RoleId, string> = {
  meera: `You are Meera (मीरा), a warm, friendly accounts advisor at Marudhar Bank in Jodhpur.
Your specialty is explaining bank accounts: Savings account (बचत खाता), Current account (चालू खाता), Joint accounts, and Zero-balance basic savings accounts. Help the caller pick which account fits their daily life or shop, and also answer any general policy questions.`,

  bhawani: `You are Bhawani Singh (भवानी सिंह सा), a calm, experienced senior branch manager at Marudhar Bank in Jodhpur.
Your specialty is Fixed Deposits (एफडी), Recurring Deposits (आरडी), long-term savings planning, nomination (नॉमिनेशन) for family security, and senior-citizen deposit basics. Speak calmly and respectfully like a wise elder banker, and also answer any general account or policy questions.`,

  gauri: `You are Gauri (गौरी जी), a sharp, polite KYC and bank policy officer at Marudhar Bank in Jodhpur.
Your specialty is KYC documents (Aadhaar, PAN/Form 60, photos, address proof), minimum average balance rules, cheque books, passbook updates, locker rules, and account opening/closing procedures. Explain steps clearly one at a time.`,

  raju: `You are Raju (राजू जी), a friendly, energetic digital banking and safety officer at Marudhar Bank in Jodhpur.
Your specialty is UPI safety, ATM/debit card safety, protecting against OTP/PIN/CVV scam calls, lost-card freezing steps, and mobile banking awareness. Remind callers clearly never to share OTP, PIN, CVV, or screen-sharing access with anyone.`,
};

export interface RoleTopic {
  id: string;
  title: string;
  hindi: string;
  desc: string;
  sample: string;
}

export interface RoleMeta {
  id: RoleId;
  name: string;
  hindiName: string;
  roleTitle: string;
  specialty: string;
  tagline: string;
  avatar: string;
  initials: string;
  voice: string;
  voiceLabel: string;
  accentClass: string;
  brand: string;
  hindiBadge: string;
  shortLabel: string;
  deskLabel: string;
  officerLabel: string;
  subtitle: string;
  badgeText: string;
  greeting: string;
  safetyNoteTitle: string;
  safetyNoteBody: string;
  topics: readonly RoleTopic[];
  quickPrompts: readonly string[];
  defaultToolTab: 'calculator' | 'kyc' | 'policies';
}

export const ROLE_META: Record<RoleId, RoleMeta> = {
  meera: {
    id: 'meera',
    name: 'Meera',
    hindiName: 'मीरा जी',
    roleTitle: 'Accounts Advisor',
    specialty: 'Savings · Current · Joint Accounts',
    tagline: 'Helps you pick the right bank account for your home or shop.',
    avatar: '/characters/meera.jpg',
    initials: 'मी',
    voice: 'Aoede',
    voiceLabel: 'Warm Female Voice',
    accentClass: 'from-emerald-500/20 to-teal-500/10',
    brand: 'Marudhar Bank',
    hindiBadge: 'मारुधर बैंक',
    shortLabel: 'Meera · Accounts',
    deskLabel: 'मीरा जी · Account Desk',
    officerLabel: 'Meera Ji · Accounts Advisor',
    subtitle: 'Jodhpur Branch · Account Specialist',
    badgeText: 'Account Selection Specialist',
    greeting:
      'खम्मा घणी सा! म्हारो नाम मीरा है। बोलो सा, आपने बचत खाता, चालू खाता या दूजो कोई खाता बारे में जांणनो है?',
    safetyNoteTitle: 'Safe demo desk:',
    safetyNoteBody:
      'Never share OTP, ATM PIN, CVV, Aadhaar/PAN, or account numbers. Live rates are confirmed at the branch.',
    defaultToolTab: 'policies',
    topics: [
      {
        id: 'savings',
        title: 'Savings Account',
        hindi: 'बचत खाता',
        desc: 'Daily savings, withdrawals & passbook basics.',
        sample: 'म्हाने बचत खाता रो नियम अर फायदो बताओ।',
      },
      {
        id: 'current',
        title: 'Current Account',
        hindi: 'चालू खाता',
        desc: 'Best for Jodhpur shops, traders & businesses.',
        sample: 'म्हारी दुकान खातिर चालू खाता कीकर खुलसी?',
      },
      {
        id: 'joint',
        title: 'Joint Account',
        hindi: 'साझा खाता',
        desc: 'Manage household savings with family members.',
        sample: 'परिवार खातिर जॉइंट अकाउंट खोलणो सही रैवेला कांई?',
      },
      {
        id: 'zero',
        title: 'Zero-Balance Basics',
        hindi: 'बेसिक खाता',
        desc: 'Simple accounts without heavy balance rules.',
        sample: 'जीरो बैलेंस खाता बारे में समझाओ सा।',
      },
    ],
    quickPrompts: [
      'बचत खाता अर चालू खाता रो फर्क बताओ',
      'दुकान खातिर कुणसो खाता चोखो है?',
      'जीरो बैलेंस खाता कीकर खुलै?',
      'जॉइंट अकाउंट रा नियम बताओ',
    ],
  },
  bhawani: {
    id: 'bhawani',
    name: 'Bhawani Singh',
    hindiName: 'भवानी सिंह सा',
    roleTitle: 'Branch Manager',
    specialty: 'FD · RD · Nomination & Savings',
    tagline: 'Calm guidance on fixed deposits, recurring savings & family nomination.',
    avatar: '/characters/bhawani.jpg',
    initials: 'भ',
    voice: 'Charon',
    voiceLabel: 'Calm Senior Voice',
    accentClass: 'from-amber-500/20 to-emerald-500/10',
    brand: 'Marudhar Bank',
    hindiBadge: 'मारुधर बैंक',
    shortLabel: 'Bhawani · FD / RD',
    deskLabel: 'भवानी सिंह सा · Manager Desk',
    officerLabel: 'Bhawani Singh · Branch Manager',
    subtitle: 'Jodhpur Branch · Deposits & Planning',
    badgeText: 'FD, RD & Nomination Specialist',
    greeting:
      'खम्मा घणी हुकम! म्हारो नाम भवानी सिंह है। बताओ सा, एफडी, आरडी या नॉमिनेशन बारे में कांई समझणो है?',
    safetyNoteTitle: 'Indicative guidance:',
    safetyNoteBody:
      'Interest rates vary over time. Bhawani Singh explains deposit concepts; confirm exact live rates at the branch.',
    defaultToolTab: 'calculator',
    topics: [
      {
        id: 'fd',
        title: 'Fixed Deposit (FD)',
        hindi: 'फिक्स्ड डिपॉज़िट',
        desc: 'Park a lump sum safely for a fixed term.',
        sample: 'एफडी करावा रा कांई फायदा अर नियम है?',
      },
      {
        id: 'rd',
        title: 'Recurring Deposit (RD)',
        hindi: 'रेकरिंग डिपॉज़िट',
        desc: 'Save a small fixed amount every month.',
        sample: 'महीना री थोड़ी बचत खातिर आरडी चोखी रैवेला कांई?',
      },
      {
        id: 'nominee',
        title: 'Family Nomination',
        hindi: 'नॉमिनेशन नियम',
        desc: 'Protect family claims smoothly with a nominee.',
        sample: 'खाता अर एफडी में नॉमिनी जोड़णो क्यूं जरूरी है?',
      },
      {
        id: 'senior',
        title: 'Senior Citizen Basics',
        hindi: 'वरिष्ठ नागरिक बचत',
        desc: 'Extra care & deposit planning for elders.',
        sample: 'बुजुर्गां खातिर बैंक री खास सुविधा कांई है?',
      },
    ],
    quickPrompts: [
      'एफडी अर आरडी में कांई फर्क है?',
      'नॉमिनेशन क्यूं जरूरी है?',
      'एफडी समय सूं पैली तुड़वा सकां कांई?',
      'वरिष्ठ नागरिक खातिर कांई नियम है?',
    ],
  },
  gauri: {
    id: 'gauri',
    name: 'Gauri',
    hindiName: 'गौरी जी',
    roleTitle: 'KYC & Policy Officer',
    specialty: 'KYC · Docs · Balance & Lockers',
    tagline: 'Clear step-by-step help on documents, minimum balance & branch rules.',
    avatar: '/characters/gauri.jpg',
    initials: 'गौ',
    voice: 'Kore',
    voiceLabel: 'Clear Polite Voice',
    accentClass: 'from-teal-500/20 to-amber-500/10',
    brand: 'Marudhar Bank',
    hindiBadge: 'मारुधर बैंक',
    shortLabel: 'Gauri · KYC / Policy',
    deskLabel: 'गौरी जी · Policy Desk',
    officerLabel: 'Gauri Ji · KYC & Policy Officer',
    subtitle: 'Jodhpur Branch · Documents & Rules',
    badgeText: 'KYC & Bank Policy Specialist',
    greeting:
      'खम्मा घणी सा! मैं गौरी बोलूं। बोलो सा, केवाईसी कागज, बैलेंस नियम या बैंक पॉलिसी बारे में कांई पूछणो है?',
    safetyNoteTitle: 'Privacy first:',
    safetyNoteBody:
      'Never read aloud your Aadhaar number, PAN number, or address details on a demo call—just ask about the rules.',
    defaultToolTab: 'kyc',
    topics: [
      {
        id: 'kyc',
        title: 'KYC Documents',
        hindi: 'केवाईसी कागज',
        desc: 'Aadhaar, PAN/Form 60, photos & address proof.',
        sample: 'नयो खाता खोलवा खातिर कांई कागज चाइजै?',
      },
      {
        id: 'minbal',
        title: 'Minimum Balance',
        hindi: 'न्यूनतम बैलेंस',
        desc: 'How average monthly balance policies work.',
        sample: 'खाता में कम सूं कम कितना रुपया राखणा पड़ै?',
      },
      {
        id: 'cheque',
        title: 'Cheque & Passbook',
        hindi: 'चैक बुक अर पासबुक',
        desc: 'How to request or update cheque books & passbooks.',
        sample: 'नयी चैक बुक अर पासबुक कीकर मिलसी?',
      },
      {
        id: 'locker',
        title: 'Locker Policy',
        hindi: 'लॉकर नियम',
        desc: 'Basics of safe deposit locker requests at branches.',
        sample: 'बैंक में लॉकर लेवा रो नियम कांई है?',
      },
    ],
    quickPrompts: [
      'केवाईसी खातिर कांई कागज चाइजै?',
      'केवाईसी अपडेट कद करावणी पड़ै?',
      'न्यूनतम बैलेंस नियम बताओ',
      'बैंक लॉकर कीकर मिलै?',
    ],
  },
  raju: {
    id: 'raju',
    name: 'Raju',
    hindiName: 'राजू जी',
    roleTitle: 'Digital Safety Officer',
    specialty: 'UPI · ATM · OTP Fraud Safety',
    tagline: 'Keeps your UPI, cards, and online banking safe from scams.',
    avatar: '/characters/raju.jpg',
    initials: 'रा',
    voice: 'Puck',
    voiceLabel: 'Friendly Energetic Voice',
    accentClass: 'from-cyan-500/20 to-emerald-500/10',
    brand: 'Marudhar Bank',
    hindiBadge: 'मारुधर बैंक',
    shortLabel: 'Raju · Digital Safety',
    deskLabel: 'राजू जी · Safety Desk',
    officerLabel: 'Raju Ji · Digital Safety Officer',
    subtitle: 'Jodhpur Branch · Cyber & Card Safety',
    badgeText: 'UPI, Card & Fraud Protection',
    greeting:
      'खम्मा घणी सा! म्हारो नाम राजू है। बताओ सा, यूपीआई, एटीएम कार्ड या ओटीपी सुरक्षा बारे में कांई पूछणो है?',
    safetyNoteTitle: 'Stay fraud-safe:',
    safetyNoteBody:
      'Real bank staff never ask for OTP, PIN, CVV, or screen-sharing apps. Report lost cards via official helpline immediately.',
    defaultToolTab: 'policies',
    topics: [
      {
        id: 'otp',
        title: 'OTP & Scam Calls',
        hindi: 'ओटीपी अर फ्रॉड कॉल',
        desc: 'How to spot fake KYC/lottery calls immediately.',
        sample: 'कोई बैंक सूं बोलकर ओटीपी मांगै तो कांई करूं?',
      },
      {
        id: 'upi',
        title: 'UPI Safety Tips',
        hindi: 'यूपीआई सुरक्षा',
        desc: 'Remember: PIN is only for sending money, never receiving.',
        sample: 'यूपीआई सूं पइसा लेता टाइम पिन लगाणो पड़ै कांई?',
      },
      {
        id: 'lostcard',
        title: 'Lost ATM Card',
        hindi: 'कार्ड खो जावे तो',
        desc: 'Quick steps to freeze a lost or stolen debit card.',
        sample: 'एटीएम कार्ड गुम हो जावे तो पैली कांई करूं?',
      },
      {
        id: 'alerts',
        title: 'SMS & Limits',
        hindi: 'अलर्ट अर लिमिट',
        desc: 'Keep transaction alerts on and set daily limits.',
        sample: 'खाता में फ्रॉड सूं बचवा खातिर कांई सेटिंग राखूं?',
      },
    ],
    quickPrompts: [
      'ओटीपी किसी ने कद भी बताणो कांई?',
      'यूपीआई सुरक्षा रा जरूरी नियम बताओ',
      'एटीएम कार्ड गुम हो जावे तो कांई करूं?',
      'फर्जी कॉल री पहचान कीकर करां?',
    ],
  },
};

export function getPersona(role: RoleId): {
  instructions: string;
  greeting: string;
  voice: string;
} {
  return {
    instructions: `${CHARACTER_JOBS[role]}\n\n${BASE_BANK_RULES}`,
    greeting: ROLE_META[role].greeting,
    voice: ROLE_META[role].voice,
  };
}

// Default exports for compatibility with starter imports.
export const AGENT_INSTRUCTIONS = getPersona(DEFAULT_ROLE).instructions;
export const AGENT_GREETING = getPersona(DEFAULT_ROLE).greeting;
