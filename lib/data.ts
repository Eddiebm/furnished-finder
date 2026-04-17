export type Property = {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  beds: number;
  baths: number;
  rent: number;
  utilities: string;
  link: string;
  email: string;
  active: boolean;
};

export type StaffMember = {
  id: string;
  name: string;
  phone: string;
  email: string;
  role: "cleaning" | "welcome" | "both";
  propertyIds: string[]; // which properties they serve
  active: boolean;
};

export type Inquiry = {
  id: string;
  propertyId: string;
  from: string;
  email: string;
  phone?: string;
  message: string;
  receivedAt: string;
  status: "new" | "replied" | "intake" | "approved" | "declined";
  frankDraft?: string;
  moveIn?: string;
  duration?: string;
  occupants?: number;
  purpose?: string;
};

export type Tenant = {
  id: string;
  propertyId: string;
  name: string;
  email: string;
  phone: string;
  moveIn: string;
  moveOut: string;
  rent: number;
  status: "pending" | "active" | "departed";
  leagueSigned: boolean;
  creditCleared: boolean;
  securityPaid: boolean;
  staffAlerted: boolean;
};

export const PROPERTIES: Property[] = [
  {
    id: "prop-1",
    name: "Florissant Comfort Home",
    address: "Florissant, MO",
    city: "Florissant",
    state: "MO",
    beds: 3,
    baths: 2,
    rent: 2000,
    utilities: "Utilities + internet included (cap $150)",
    link: "https://www.furnishedfinder.com/property/304446_1",
    email: "aunticomfortoasis@gmail.com",
    active: true,
  },
  {
    id: "prop-2",
    name: "Ohio Ave St. Louis",
    address: "Ohio Ave, St. Louis, MO 63118",
    city: "St. Louis",
    state: "MO",
    beds: 4,
    baths: 2,
    rent: 2895,
    utilities: "Utilities + internet included (cap $150)",
    link: "https://www.furnishedfinder.com/property/401550_1",
    email: "ayiteybm@gmail.com",
    active: true,
  },
  {
    id: "prop-3",
    name: "Tower Grove East",
    address: "Tower Grove East, St. Louis, MO",
    city: "St. Louis",
    state: "MO",
    beds: 3,
    baths: 1,
    rent: 2300,
    utilities: "Utilities + internet included (cap $150)",
    link: "https://www.furnishedfinder.com/property/304446_1",
    email: "sybildobbs@gmail.com",
    active: true,
  },
];

export const STAFF: StaffMember[] = [
  {
    id: "staff-1",
    name: "Eddie Bannerman-Menson",
    phone: "+14055106989",
    email: "eddie@bannermanmenson.com",
    role: "both",
    propertyIds: ["prop-1", "prop-2", "prop-3"],
    active: true,
  },
];

export const DEMO_INQUIRIES: Inquiry[] = [
  {
    id: "inq-1",
    propertyId: "prop-1",
    from: "Sarah Johnson",
    email: "sarah.j@gmail.com",
    phone: "314-555-0192",
    message: "Hi, I'm interested in the Florissant property. Is it available for May 1st? I'll need it for about 3 months for a work assignment.",
    receivedAt: "2026-04-05T10:23:00Z",
    status: "new",
    frankDraft: `Hi Sarah,

Thank you for reaching out about our Florissant property! Great news — it is available.

Here's a quick overview:
📍 Florissant, MO | 3 Bed / 2 Bath
💰 $2,000/month (utilities + internet included, cap $150)
🔗 Full listing: furnishedfinder.com/property/304446_1

To make sure this is the perfect fit, I have a few quick questions:
1. What is your desired move-in date?
2. How long will you need the property?
3. How many occupants will be staying?
4. What is the purpose of your stay? (work, relocation, travel, etc.)

Looking forward to hearing from you!

Best,
The Bannerman-Menson Team`,
  },
  {
    id: "inq-2",
    propertyId: "prop-3",
    from: "Marcus Williams",
    email: "mwilliams@outlook.com",
    message: "Looking for furnished housing near Tower Grove Park area for my family. 2 adults, 1 child. Budget around $2,500/mo.",
    receivedAt: "2026-04-05T08:45:00Z",
    status: "new",
    frankDraft: `Hi Marcus,

Thank you for your interest in our Tower Grove East property! It sounds like a great fit for your family.

Here's what we have available:
📍 Tower Grove East, St. Louis, MO | 3 Bed / 1 Bath
💰 $2,300/month (utilities + internet included, cap $150)
🔗 Full listing: furnishedfinder.com/property/304446_1

A few quick questions to get started:
1. What is your ideal move-in date?
2. How long are you looking to stay?
3. Will it be 3 occupants total (2 adults + 1 child)?
4. What brings you to the Tower Grove area?

We'd love to have your family — let us know and we'll get the process started!

Best,
The Bannerman-Menson Team`,
  },
];
