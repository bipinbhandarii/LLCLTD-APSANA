import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js';
import {
  doc,
  getDocFromServer,
  getFirestore,
  serverTimestamp,
  setDoc,
} from 'https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js';

const FIREBASE_CONFIG = {
  projectId: 'flash-heading-7k58t',
  appId: '1:398286607157:web:27980bbf065599bf38b27c',
  apiKey: 'AIzaSyCkNojbrSEhj-GmrO9YDZ2CjVkAWecY8bk',
  authDomain: 'flash-heading-7k58t.firebaseapp.com',
  firestoreDatabaseId: 'ai-studio-globalbusinessfo-d3f08d8a-dc38-430b-912d-adb57721f83e',
  storageBucket: 'flash-heading-7k58t.firebasestorage.app',
  messagingSenderId: '398286607157',
};

const firebaseApp = initializeApp(FIREBASE_CONFIG);
const db = getFirestore(firebaseApp, FIREBASE_CONFIG.firestoreDatabaseId);

const OperationType = {
  CREATE: 'create',
  UPDATE: 'update',
  DELETE: 'delete',
  LIST: 'list',
  GET: 'get',
  WRITE: 'write',
};

function handleFirestoreError(error, operationType, path) {
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: null,
      email: null,
      emailVerified: null,
      isAnonymous: null,
      tenantId: null,
      providerInfo: [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

void testConnection();

const CATEGORY_LABELS = {
  'company-documents': 'Company Documents',
  'address-proof': 'Address Proof Documents',
  'digital-banks': 'Digital Business Accounts',
  'physical-banks': 'Traditional Physical Banks',
};

const CLIENT_COUNTRIES = [
  'India',
  'Pakistan',
  'Bangladesh',
  'United Arab Emirates',
  'Saudi Arabia',
  'United Kingdom',
  'United States',
  'Canada',
  'Australia',
  'Germany',
  'France',
  'Netherlands',
  'Spain',
  'Italy',
  'Turkey',
  'Malaysia',
  'Indonesia',
  'Singapore',
  'Philippines',
  'Nigeria',
  'Egypt',
  'Morocco',
  'South Africa',
  'Kenya',
  'Brazil',
  'Mexico',
  'Qatar',
  'Kuwait',
  'Oman',
  'Bahrain',
  'Sri Lanka',
  'Nepal',
  'Vietnam',
  'Thailand',
  'Japan',
  'South Korea',
  'Other Country',
];

const HERO_MEDIA = {
  US: {
    heroSrc: './assets/images/us_flag_hero_1795770118800.jpg',
    heroAlt: 'United States American flag waving in front of modern glass corporate skyscraper',
    deskSrc: './assets/images/us_flag_desk_1795770118474.jpg',
    deskAlt: 'United States flag on desk beside US LLC incorporation dossier',
  },
  UK: {
    heroSrc: './assets/images/uk_flag_hero_1795770119032.jpg',
    heroAlt: 'United Kingdom Union Jack flag waving in front of London financial district building',
    deskSrc: './assets/images/uk_flag_desk_1795770120026.jpg',
    deskAlt: 'United Kingdom Union Jack flag on desk beside UK LTD corporate records',
  },
};

const PACKAGES = {
  US: {
    jurisdiction: 'US',
    title: 'Non-Resident US LLC All-Inclusive',
    shortLabel: 'US LLC',
    priceDisplay: '$350',
    billingNote: 'Non-Resident all-inclusive fee',
    summary:
      'Built for Non-Resident founders, e-commerce operators, and SaaS teams requiring verified state filings, IRS CP-575 & 147C letters, commercial address documentation, and fintech or physical US banking.',
    items: [
      { id: 'us-doc-1', name: 'Articles of Organization', code: 'STATE FILING', category: 'company-documents', summary: 'Official stamped charter establishing your US Limited Liability Company with the Secretary of State.' },
      { id: 'us-doc-2', name: 'Certificate of Formation', code: 'CHARTER', category: 'company-documents', summary: 'Certified state formation certificate verifying legal entity registration and effective filing date.' },
      { id: 'us-doc-3', name: 'EIN Confirmation Letter (CP-575)', code: 'IRS CP-575', category: 'company-documents', summary: 'Primary IRS Employer Identification Number assignment notice used for US tax reporting and banking.' },
      { id: 'us-doc-4', name: 'EIN Verification Letter (147C)', code: 'IRS 147C', category: 'company-documents', summary: 'Official IRS verification letter confirming active EIN status when banks request secondary verification.' },
      { id: 'us-doc-5', name: 'Operating Agreement', code: 'INTERNAL', category: 'company-documents', summary: 'Executed single-member or multi-member governance agreement detailing ownership percentages and signing authority.' },
      { id: 'us-doc-6', name: 'Certificate of Good Standing', code: 'STATUS', category: 'company-documents', summary: 'State-issued compliance confirmation certifying that taxes, fees, and filings are current.' },
      { id: 'us-doc-7', name: 'State Business License', code: 'LICENSE', category: 'company-documents', summary: 'Applicable state-level commercial operating license documentation where required by jurisdiction.' },
      { id: 'us-doc-8', name: 'Annual Report', code: 'COMPLIANCE', category: 'company-documents', summary: 'Prepared annual state compliance filing record maintaining active entity standing.' },
      { id: 'us-doc-9', name: 'Registered Agent Confirmation', code: 'STATUTORY', category: 'company-documents', summary: 'Official designation confirmation for your in-state registered agent accepting legal notices.' },
      { id: 'us-doc-10', name: 'Certificate of Existence', code: 'EXISTENCE', category: 'company-documents', summary: 'Secretary of State attestation confirming active corporate existence for cross-border verification.' },
      { id: 'us-addr-1', name: 'Commercial Office Lease Agreement', code: 'LEASE', category: 'address-proof', summary: 'Structured commercial office lease agreement aligned with your company name and registered business address.' },
      { id: 'us-addr-2', name: 'Signed Coworking Space Agreement', code: 'COWORKING', category: 'address-proof', summary: 'Countersigned coworking workspace membership and suite allocation agreement.' },
      { id: 'us-addr-3', name: 'Utility Bill', code: 'UTILITY', category: 'address-proof', summary: 'Commercial premises utility statement matching the registered company service location.' },
      { id: 'us-addr-4', name: 'Business Bank Statement', code: 'STATEMENT', category: 'address-proof', summary: 'Formatted commercial account statement reflecting company entity name and physical address.' },
      { id: 'us-addr-5', name: 'Business Insurance Policy', code: 'POLICY', category: 'address-proof', summary: 'Commercial general liability policy schedule displaying insured company name and address.' },
      { id: 'us-addr-6', name: 'Business Tax Return', code: 'TAX FILING', category: 'address-proof', summary: 'Prepared federal/state business tax return documentation supporting KYC address checks.' },
      { id: 'us-addr-7', name: 'Government Business License', code: 'GOVT', category: 'address-proof', summary: 'Municipal or state government license record verifying operational business premises.' },
      { id: 'us-addr-8', name: 'Office Rent Invoice', code: 'INVOICE', category: 'address-proof', summary: 'Itemized monthly commercial suite rent invoice issued to the registered LLC.' },
      { id: 'us-addr-9', name: 'Property Ownership Document', code: 'DEED / DOC', category: 'address-proof', summary: 'Supporting property ownership and landlord authorization record for the business address.' },
      { id: 'us-addr-10', name: 'Internet Service Invoice', code: 'ISP BILL', category: 'address-proof', summary: 'Commercial broadband service billing statement confirming active site connectivity.' },
      { id: 'us-dig-1', name: 'PayPal Business', code: 'GATEWAY', category: 'digital-banks', summary: 'US PayPal Business merchant onboarding with EIN and verified LLC documentation.' },
      { id: 'us-dig-2', name: 'Stripe Business', code: 'PAYMENTS', category: 'digital-banks', summary: 'US Stripe merchant account readiness using CP-575, Operating Agreement, and US address proof.' },
      { id: 'us-dig-3', name: 'Mercury Business', code: 'FINTECH', category: 'digital-banks', summary: 'Startup-focused US business checking, ACH, wires, and virtual cards onboarding dossier.' },
      { id: 'us-dig-4', name: 'Airwallex Business', code: 'GLOBAL FX', category: 'digital-banks', summary: 'Multi-currency global treasury account setup for cross-border payouts and FX.' },
      { id: 'us-dig-5', name: 'Wise Business', code: 'MULTI-CCY', category: 'digital-banks', summary: 'US routing details and international multi-currency Wise Business verification support.' },
      { id: 'us-dig-6', name: 'Payoneer Business', code: 'PAYOUTS', category: 'digital-banks', summary: 'Marketplace and enterprise receiving account verification for US LLC entities.' },
      { id: 'us-dig-7', name: 'Revolut Business', code: 'TREASURY', category: 'digital-banks', summary: 'US corporate card and multi-currency Revolut Business account application package.' },
      { id: 'us-dig-8', name: 'Relay Business', code: 'CHECKING', category: 'digital-banks', summary: 'Dedicated multi-account US business checking and automated expense workflows.' },
      { id: 'us-dig-9', name: 'Brex Business', code: 'CORPORATE', category: 'digital-banks', summary: 'Corporate charge cards and cash management onboarding for qualified US entities.' },
      { id: 'us-dig-10', name: 'WorldFirst Business', code: 'TRADE FX', category: 'digital-banks', summary: 'Cross-border e-commerce settlement and multi-currency collection account setup.' },
      { id: 'us-phy-1', name: 'Chase Bank Business', code: 'TIER 1 US', category: 'physical-banks', summary: 'Chase Business Complete Banking documentation package for in-branch or RM onboarding.' },
      { id: 'us-phy-2', name: 'Bank of America Business', code: 'TIER 1 US', category: 'physical-banks', summary: 'Complete compliance pack prepared for Bank of America Business Advantage review.' },
      { id: 'us-phy-3', name: 'Wells Fargo Business', code: 'TIER 1 US', category: 'physical-banks', summary: 'Entity resolution, EIN letters, and lease pack structured for Wells Fargo Business.' },
      { id: 'us-phy-4', name: 'Citibank Business', code: 'GLOBAL US', category: 'physical-banks', summary: 'Citibank Commercial & Small Business onboarding documentation support.' },
      { id: 'us-phy-5', name: 'U.S. Bank Business', code: 'NATIONAL', category: 'physical-banks', summary: 'U.S. Bank Business Checking dossier with full state standing and address proof.' },
      { id: 'us-phy-6', name: 'PNC Bank Business', code: 'NATIONAL', category: 'physical-banks', summary: 'PNC Business Checking compliance packet with certified charter and tax filings.' },
    ],
  },
  UK: {
    jurisdiction: 'UK',
    title: 'Non-Resident UK LTD All-Inclusive',
    shortLabel: 'UK LTD',
    priceDisplay: '£250',
    billingNote: 'Non-Resident all-inclusive fee',
    summary:
      'Designed for Non-Resident founders seeking Companies House incorporation, statutory registers, HMRC UTR/VAT/PAYE registrations, verified UK premises proof, and High Street or digital banking.',
    items: [
      { id: 'uk-doc-1', name: 'Certificate of Incorporation', code: 'COMPANIES HOUSE', category: 'company-documents', summary: 'Official Companies House certificate confirming legal formation of your UK Private Limited Company.' },
      { id: 'uk-doc-2', name: 'Memorandum of Association', code: 'STATUTORY', category: 'company-documents', summary: 'Signed founding subscriber statement confirming intention to form a limited company.' },
      { id: 'uk-doc-3', name: 'Articles of Association', code: 'GOVERNANCE', category: 'company-documents', summary: 'Corporate constitution defining director powers, share transfers, and shareholder voting.' },
      { id: 'uk-doc-4', name: 'Certificate of Incorporation with Company Number', code: 'CRN RECORD', category: 'company-documents', summary: 'Certified record displaying your official 8-digit Companies House registration number.' },
      { id: 'uk-doc-5', name: 'Statement of Capital', code: 'SHARES', category: 'company-documents', summary: 'Statutory breakdown of issued share classes, nominal values, and paid-up capital.' },
      { id: 'uk-doc-6', name: 'Shareholder Register', code: 'REGISTER', category: 'company-documents', summary: 'Statutory register of members recording shareholdings, allotment dates, and addresses.' },
      { id: 'uk-doc-7', name: 'PSC Register', code: 'PSC', category: 'company-documents', summary: 'Register of Persons with Significant Control required for UK AML and banking compliance.' },
      { id: 'uk-doc-8', name: 'Director Appointment Details', code: 'AP01', category: 'company-documents', summary: 'Official director appointment summary including service address and appointment date.' },
      { id: 'uk-doc-9', name: 'Companies House Company Profile', code: 'PUBLIC RECORD', category: 'company-documents', summary: 'Verified Companies House public filing extract showing active status and officers.' },
      { id: 'uk-doc-10', name: 'Confirmation Statement (CS01)', code: 'CS01', category: 'company-documents', summary: 'Annual Companies House confirmation filing verifying shareholder and SIC code accuracy.' },
      { id: 'uk-doc-11', name: 'Annual Accounts', code: 'ACCOUNTS', category: 'company-documents', summary: 'Statutory annual financial statement preparation framework for Companies House and HMRC.' },
      { id: 'uk-doc-12', name: 'Corporation Tax UTR', code: 'HMRC UTR', category: 'company-documents', summary: 'HMRC Unique Taxpayer Reference allocation notice for UK Corporation Tax compliance.' },
      { id: 'uk-doc-13', name: 'VAT Certificate', code: 'HMRC VAT', category: 'company-documents', summary: 'UK Value Added Tax registration certificate for domestic and European commerce.' },
      { id: 'uk-doc-14', name: 'PAYE Registration', code: 'HMRC PAYE', category: 'company-documents', summary: 'Employer Pay As You Earn registration enabling UK director and staff payroll.' },
      { id: 'uk-addr-1', name: 'Commercial Office Lease Agreement', code: 'UK LEASE', category: 'address-proof', summary: 'UK commercial premises lease agreement registered under your Limited Company name.' },
      { id: 'uk-addr-2', name: 'Coworking Office Agreement', code: 'SERVICED', category: 'address-proof', summary: 'Signed UK coworking office occupancy agreement with dedicated suite reference.' },
      { id: 'uk-addr-3', name: 'Electricity Bill', code: 'UTILITY', category: 'address-proof', summary: 'Commercial electricity supply statement matching the registered UK office address.' },
      { id: 'uk-addr-4', name: 'Internet Bill', code: 'ISP BILL', category: 'address-proof', summary: 'UK business broadband invoice confirming commercial premises connectivity.' },
      { id: 'uk-addr-5', name: 'Water Bill', code: 'UTILITY', category: 'address-proof', summary: 'Commercial water utility billing document tied to the registered business site.' },
      { id: 'uk-addr-6', name: 'Business Bank Statement', code: 'STATEMENT', category: 'address-proof', summary: 'UK business account statement displaying company name and registered office.' },
      { id: 'uk-addr-7', name: 'Business Insurance Certificate', code: 'INSURANCE', category: 'address-proof', summary: 'Employers’ or public liability insurance certificate showing active UK trading address.' },
      { id: 'uk-addr-8', name: 'Business Rates Bill', code: 'COUNCIL', category: 'address-proof', summary: 'Local authority non-domestic business rates bill verifying commercial occupancy.' },
      { id: 'uk-addr-9', name: 'Office Rent Invoice', code: 'INVOICE', category: 'address-proof', summary: 'Commercial UK workspace rent invoice issued to your Limited Company.' },
      { id: 'uk-addr-10', name: 'HMRC Business Letter', code: 'HMRC', category: 'address-proof', summary: 'Official HM Revenue & Customs correspondence delivered to the company office address.' },
      { id: 'uk-addr-11', name: 'Companies House Company Profile', code: 'REGISTRY', category: 'address-proof', summary: 'Official registry extract confirming the company’s registered office address in the UK.' },
      { id: 'uk-dig-1', name: 'PayPal Business', code: 'GATEWAY', category: 'digital-banks', summary: 'UK PayPal Business merchant verification using CRN, PSC register, and UK address proof.' },
      { id: 'uk-dig-2', name: 'Stripe Business', code: 'PAYMENTS', category: 'digital-banks', summary: 'UK Stripe merchant onboarding for GBP, EUR, and multi-currency card processing.' },
      { id: 'uk-dig-3', name: 'Wise Business', code: 'SORT CODE', category: 'digital-banks', summary: 'UK Sort Code and IBAN business account onboarding with Faster Payments access.' },
      { id: 'uk-dig-4', name: 'Airwallex Business', code: 'GLOBAL FX', category: 'digital-banks', summary: 'UK corporate treasury and international supplier payment account readiness.' },
      { id: 'uk-dig-5', name: 'Tide Business', code: 'UK FINTECH', category: 'digital-banks', summary: 'Dedicated UK business current account onboarding with FSCS-partnered infrastructure.' },
      { id: 'uk-dig-6', name: 'Payoneer Business', code: 'PAYOUTS', category: 'digital-banks', summary: 'UK marketplace receiving and global contractor payout account verification.' },
      { id: 'uk-phy-1', name: 'Barclays', code: 'HIGH STREET', category: 'physical-banks', summary: 'Barclays Business Banking compliance pack with HMRC, Companies House, and lease records.' },
      { id: 'uk-phy-2', name: 'HSBC', code: 'HIGH STREET', category: 'physical-banks', summary: 'HSBC UK Kinetic & Commercial Banking dossier prepared for international directors.' },
      { id: 'uk-phy-3', name: 'Lloyds Bank', code: 'HIGH STREET', category: 'physical-banks', summary: 'Lloyds Business Account verification pack with full statutory registers and UTR.' },
      { id: 'uk-phy-4', name: 'NatWest', code: 'HIGH STREET', category: 'physical-banks', summary: 'NatWest Business Banking application support with PSC and registered office proof.' },
      { id: 'uk-phy-5', name: 'Starling Bank', code: 'UK LICENSED', category: 'physical-banks', summary: 'FSCS-protected UK bank current account onboarding dossier for UK LTD directors.' },
    ],
  },
};

const JURISDICTIONS_SERVED = [
  {
    id: 'wyoming',
    name: 'Wyoming',
    jurisdiction: 'US',
    highlights: '0% state corporate income tax · strong charging-order privacy · low annual renewal',
    turnaround: '1–3 business days',
    cities: [
      { city: 'Cheyenne', note: 'Capital filing desk & registered agent hub' },
      { city: 'Sheridan', note: 'Popular commercial address & coworking suite corridor' },
      { city: 'Casper', note: 'Central Wyoming commercial office & banking district' },
    ],
  },
  {
    id: 'delaware',
    name: 'Delaware',
    jurisdiction: 'US',
    highlights: 'Court of Chancery corporate law · preferred by VC-backed startups & holding LLCs',
    turnaround: '1–2 business days',
    cities: [
      { city: 'Wilmington', note: 'Primary corporate legal & registered office center' },
      { city: 'Dover', note: 'Division of Corporations direct state filing hub' },
      { city: 'Newark', note: 'Technology & commercial services corridor' },
    ],
  },
  {
    id: 'new-mexico',
    name: 'New Mexico',
    jurisdiction: 'US',
    highlights: 'No annual state report · anonymous member records · cost-efficient maintenance',
    turnaround: '2–4 business days',
    cities: [
      { city: 'Albuquerque', note: 'Primary commercial office & bank branch center' },
      { city: 'Santa Fe', note: 'State registry filing & statutory office hub' },
      { city: 'Las Cruces', note: 'Southern commercial & logistics corridor' },
    ],
  },
  {
    id: 'florida',
    name: 'Florida',
    jurisdiction: 'US',
    highlights: '0% personal state income tax · major international trade & Latin America gateway',
    turnaround: '2–4 business days',
    cities: [
      { city: 'Miami', note: 'International banking, trade & Brickell corporate suites' },
      { city: 'Orlando', note: 'Central Florida commercial & technology hub' },
      { city: 'Tampa', note: 'Financial services & Gulf coast business center' },
      { city: 'Jacksonville', note: 'Logistics & northeast Florida commercial corridor' },
    ],
  },
  {
    id: 'texas',
    name: 'Texas',
    jurisdiction: 'US',
    highlights: '0% personal income tax · booming enterprise economy · generous franchise threshold',
    turnaround: '2–4 business days',
    cities: [
      { city: 'Austin', note: 'SaaS, venture & downtown coworking address district' },
      { city: 'Houston', note: 'International commerce, energy & Chase/BofA flagship branches' },
      { city: 'Dallas', note: 'Corporate headquarters & financial services hub' },
      { city: 'San Antonio', note: 'Regional commercial & cyber operations corridor' },
    ],
  },
  {
    id: 'nevada',
    name: 'Nevada',
    jurisdiction: 'US',
    highlights: 'No state corporate income tax · strong statutory officer & member privacy protections',
    turnaround: '2–3 business days',
    cities: [
      { city: 'Las Vegas', note: 'Commercial office suites & Tier-1 bank branch access' },
      { city: 'Reno', note: 'Northern Nevada tech & logistics hub' },
      { city: 'Henderson', note: 'Executive commercial & corporate park district' },
    ],
  },
  {
    id: 'montana',
    name: 'Montana',
    jurisdiction: 'US',
    highlights: '0% state sales tax · streamlined asset-holding & vehicle/equipment LLC structures',
    turnaround: '2–4 business days',
    cities: [
      { city: 'Billings', note: 'Largest commercial & regional banking center' },
      { city: 'Bozeman', note: 'High-growth tech & commercial office hub' },
      { city: 'Helena', note: 'State Secretary filing desk & statutory office hub' },
    ],
  },
  {
    id: 'colorado',
    name: 'Colorado',
    jurisdiction: 'US',
    highlights: 'Low $10 annual report fee · fast online state processing · modern tech corridor',
    turnaround: '1–2 business days',
    cities: [
      { city: 'Denver', note: 'LoDo financial district & national physical bank branches' },
      { city: 'Boulder', note: 'Software, product & startup coworking hub' },
      { city: 'Colorado Springs', note: 'Front Range commercial & enterprise corridor' },
    ],
  },
  {
    id: 'england-wales',
    name: 'England & Wales (London & Regional)',
    jurisdiction: 'UK',
    highlights: 'Companies House Cardiff jurisdiction · prestigious London & regional trading addresses',
    turnaround: '24–48 hours',
    cities: [
      { city: 'London', note: 'City of London, Canary Wharf & Soho registered offices' },
      { city: 'Manchester', note: 'Northern tech, e-commerce & Barclays/HSBC commercial hub' },
      { city: 'Birmingham', note: 'Midlands manufacturing, trade & corporate corridor' },
      { city: 'Leeds', note: 'Financial, legal & digital services center' },
      { city: 'Bristol', note: 'Southwest innovation & fintech business hub' },
      { city: 'Cardiff', note: 'Companies House HQ & Welsh commercial district' },
    ],
  },
  {
    id: 'scotland',
    name: 'Scotland (Edinburgh & Glasgow)',
    jurisdiction: 'UK',
    highlights: 'Companies House Edinburgh jurisdiction · full UK High Street & digital bank eligibility',
    turnaround: '24–48 hours',
    cities: [
      { city: 'Edinburgh', note: 'Financial district, NatWest/RBS & fintech commercial hub' },
      { city: 'Glasgow', note: 'International trade, creative & corporate office center' },
    ],
  },
];

const state = {
  activeJurisdiction: 'US',
  selectedCategory: 'all',
  searchQuery: '',
  selectedRegionId: '',
  selectedCity: '',
  selectedBanksByJurisdiction: { US: [], UK: [] },
};

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = String(text);
  return node;
}

function getRegionsForJurisdiction(jur) {
  return JURISDICTIONS_SERVED.filter((r) => r.jurisdiction === jur);
}

function getCitiesForRegion(regionId) {
  const region = JURISDICTIONS_SERVED.find((r) => r.id === regionId);
  return region ? region.cities.map((c) => c.city) : [];
}

function countCategoryItems(jur, cat) {
  return PACKAGES[jur].items.filter((i) => i.category === cat).length;
}

function filterInclusionItems(jur, cat, q) {
  const queryText = q.trim().toLowerCase();
  return PACKAGES[jur].items.filter((item) => {
    const matchCat = cat === 'all' || item.category === cat;
    if (!matchCat) return false;
    if (!queryText) return true;
    return (
      item.name.toLowerCase().includes(queryText) ||
      item.summary.toLowerCase().includes(queryText) ||
      (item.code || '').toLowerCase().includes(queryText)
    );
  });
}

function renderHeroAndPackageSummary() {
  const jur = state.activeJurisdiction;
  const pkg = PACKAGES[jur];
  const media = HERO_MEDIA[jur];

  document.getElementById('hero-start-btn').textContent =
    jur === 'US' ? 'Start US LLC ($350) →' : 'Start UK LTD (£250) →';

  const heroImg = document.getElementById('hero-image');
  heroImg.src = media.heroSrc;
  heroImg.alt = media.heroAlt;

  const deskImg = document.getElementById('desk-image');
  deskImg.src = media.deskSrc;
  deskImg.alt = media.deskAlt;

  document.getElementById('pkg-summary-text').textContent = pkg.summary;
  document.getElementById('pkg-billing-note').textContent = pkg.billingNote;
  document.getElementById('pkg-title').textContent = pkg.title;
  document.getElementById('pkg-price').textContent = pkg.priceDisplay;
  document.getElementById('count-company-docs').textContent = countCategoryItems(
    jur,
    'company-documents'
  );
  document.getElementById('count-address-proof').textContent = countCategoryItems(
    jur,
    'address-proof'
  );
  document.getElementById('count-digital-banks').textContent = countCategoryItems(
    jur,
    'digital-banks'
  );
  document.getElementById('count-physical-banks').textContent = countCategoryItems(
    jur,
    'physical-banks'
  );
  document.getElementById('pkg-order-btn').textContent =
    `Order ${pkg.shortLabel} Package (${pkg.priceDisplay})`;

  document.querySelectorAll('[data-jurisdiction-switch]').forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-jurisdiction-switch') === jur);
  });
}

function renderExplorerItems() {
  const jur = state.activeJurisdiction;
  const items = filterInclusionItems(jur, state.selectedCategory, state.searchQuery);
  document.getElementById('inclusion-result-count').textContent = `${items.length} items shown`;

  document.querySelectorAll('[data-cat-tab]').forEach((btn) => {
    btn.classList.toggle(
      'active-blue',
      btn.getAttribute('data-cat-tab') === state.selectedCategory
    );
  });

  const grid = document.getElementById('inclusion-items-grid');
  grid.replaceChildren();

  if (items.length === 0) {
    const empty = el('div', 'alert', 'No matching documents or banking services found.');
    empty.style.gridColumn = '1 / -1';
    empty.style.textAlign = 'center';
    grid.appendChild(empty);
    return;
  }

  items.forEach((item, idx) => {
    const card = el('div', 'item-card');
    const meta = el('div', 'item-card-meta');
    meta.appendChild(el('span', '', CATEGORY_LABELS[item.category]));
    meta.appendChild(
      el('span', 'font-mono', `${item.code ? `${item.code} · ` : ''}${String(idx + 1).padStart(2, '0')}`)
    );
    card.appendChild(meta);
    card.appendChild(el('h3', '', item.name));
    card.appendChild(el('p', '', item.summary));
    grid.appendChild(card);
  });
}

function renderJurisdictions() {
  const usGrid = document.getElementById('us-states-grid');
  const ukGrid = document.getElementById('uk-regions-grid');
  usGrid.replaceChildren();
  ukGrid.replaceChildren();

  JURISDICTIONS_SERVED.filter((r) => r.jurisdiction === 'US').forEach((region) => {
    const isSel = state.activeJurisdiction === 'US' && state.selectedRegionId === region.id;
    const card = el('div', `region-card${isSel ? ' selected' : ''}`);
    const top = el('div');
    const meta = el('div', 'item-card-meta');
    meta.appendChild(el('span', '', 'United States'));
    meta.appendChild(el('span', 'font-mono', region.turnaround));
    top.appendChild(meta);
    top.appendChild(el('h4', '', region.name));
    const hl = el('p', '', region.highlights);
    hl.style.fontSize = '0.75rem';
    hl.style.color = '#475569';
    top.appendChild(hl);

    const bottom = el('div');
    bottom.style.marginTop = '1rem';
    bottom.style.paddingTop = '0.75rem';
    bottom.style.borderTop = '1px solid #e2e8f0';
    const lbl = el('p', '', 'Cities Served:');
    lbl.style.margin = '0';
    lbl.style.fontSize = '0.75rem';
    lbl.style.fontWeight = '600';
    bottom.appendChild(lbl);

    const chips = el('div', 'city-chips');
    region.cities.forEach((c) => {
      const chipSel = isSel && state.selectedCity === c.city;
      const btn = el('button', `city-chip${chipSel ? ' selected' : ''}`, c.city);
      btn.type = 'button';
      btn.title = c.note;
      btn.addEventListener('click', () => chooseLocation('US', region.id, c.city));
      chips.appendChild(btn);
    });
    bottom.appendChild(chips);
    card.appendChild(top);
    card.appendChild(bottom);
    usGrid.appendChild(card);
  });

  JURISDICTIONS_SERVED.filter((r) => r.jurisdiction === 'UK').forEach((region) => {
    const isSel = state.activeJurisdiction === 'UK' && state.selectedRegionId === region.id;
    const card = el('div', `region-card${isSel ? ' selected' : ''}`);
    const meta = el('div', 'item-card-meta');
    meta.appendChild(el('span', '', 'United Kingdom · Companies House'));
    meta.appendChild(el('span', 'font-mono', region.turnaround));
    card.appendChild(meta);
    card.appendChild(el('h4', '', region.name));
    const hl = el('p', '', region.highlights);
    hl.style.fontSize = '0.75rem';
    hl.style.color = '#475569';
    card.appendChild(hl);

    const cGrid = el('div', 'uk-city-grid');
    region.cities.forEach((c) => {
      const cSel = isSel && state.selectedCity === c.city;
      const btn = el('button', `uk-city-btn${cSel ? ' selected' : ''}`);
      btn.type = 'button';
      btn.appendChild(el('span', '', c.city));
      btn.appendChild(el('span', '', '↗'));
      btn.addEventListener('click', () => chooseLocation('UK', region.id, c.city));
      cGrid.appendChild(btn);
    });
    card.appendChild(cGrid);
    ukGrid.appendChild(card);
  });
}

function renderBankingMatrix() {
  const jur = state.activeJurisdiction;
  const pkg = PACKAGES[jur];
  const selected = state.selectedBanksByJurisdiction[jur];
  const digital = pkg.items.filter((i) => i.category === 'digital-banks');
  const physical = pkg.items.filter((i) => i.category === 'physical-banks');

  document.getElementById('digital-banks-title').textContent =
    jur === 'US' ? 'US Online & Digital Business Banks' : 'UK Business Accounts & Gateways';
  document.getElementById('digital-banks-count').textContent = `${digital.length} Providers`;
  document.getElementById('physical-banks-title').textContent =
    jur === 'US' ? 'US Physical & Traditional Banks' : 'Traditional UK High Street Banks';
  document.getElementById('physical-banks-count').textContent = `${physical.length} Banks`;

  const dGrid = document.getElementById('digital-banks-grid');
  dGrid.replaceChildren();
  digital.forEach((bank) => {
    const checked = selected.includes(bank.name);
    const btn = el('button', `bank-toggle${checked ? ' selected' : ''}`);
    btn.type = 'button';
    btn.setAttribute('aria-pressed', String(checked));
    const info = el('div');
    const title = el('p', '', bank.name);
    title.style.margin = '0';
    title.style.fontWeight = '600';
    title.style.fontSize = '0.875rem';
    const desc = el('p', '', bank.summary);
    desc.style.margin = '0.2rem 0 0';
    desc.style.fontSize = '0.75rem';
    desc.style.color = '#475569';
    info.appendChild(title);
    info.appendChild(desc);
    btn.appendChild(info);
    btn.appendChild(el('span', 'bank-check', '✓'));
    btn.addEventListener('click', () => toggleBank(bank.name));
    dGrid.appendChild(btn);
  });

  const pList = document.getElementById('physical-banks-list');
  pList.replaceChildren();
  physical.forEach((bank) => {
    const checked = selected.includes(bank.name);
    const btn = el('button', `bank-toggle${checked ? ' selected' : ''}`);
    btn.type = 'button';
    btn.setAttribute('aria-pressed', String(checked));
    const info = el('div');
    const head = el('div');
    const title = el('span', '', bank.name);
    title.style.fontWeight = '600';
    title.style.fontSize = '0.875rem';
    const code = el('span', 'font-mono', ` · ${bank.code || ''}`);
    code.style.fontSize = '0.75rem';
    code.style.color = '#94a3b8';
    head.appendChild(title);
    head.appendChild(code);
    const desc = el('p', '', bank.summary);
    desc.style.margin = '0.2rem 0 0';
    desc.style.fontSize = '0.75rem';
    desc.style.color = '#475569';
    info.appendChild(head);
    info.appendChild(desc);
    btn.appendChild(info);
    btn.appendChild(el('span', 'bank-check', '✓'));
    btn.addEventListener('click', () => toggleBank(bank.name));
    pList.appendChild(btn);
  });
}

function renderIntakeForm() {
  const jur = state.activeJurisdiction;
  const pkg = PACKAGES[jur];
  const regions = getRegionsForJurisdiction(jur);
  const cities = getCitiesForRegion(state.selectedRegionId);
  const selectedBanks = state.selectedBanksByJurisdiction[jur];

  document.getElementById('intake-lead-badge').textContent =
    `${pkg.shortLabel} (${pkg.priceDisplay})`;
  document.getElementById('sum-entity').textContent = pkg.title;
  document.getElementById('sum-fee').textContent = pkg.priceDisplay;
  document.getElementById('sum-region-label').textContent =
    jur === 'US' ? 'State Selected' : 'Jurisdiction';
  const regionObj = regions.find((r) => r.id === state.selectedRegionId);
  document.getElementById('sum-region').textContent = regionObj
    ? regionObj.name
    : 'Not selected yet';
  document.getElementById('sum-city').textContent = state.selectedCity || 'Not selected yet';
  document.getElementById('sum-banks').textContent = `${selectedBanks.length} selected`;
  document.getElementById('form-footer-price').textContent = pkg.priceDisplay;

  document.getElementById('pkg-opt-us').classList.toggle('selected', jur === 'US');
  document.getElementById('pkg-opt-uk').classList.toggle('selected', jur === 'UK');
  document.getElementById('intake-region-label').textContent =
    jur === 'US' ? 'Registration State' : 'UK Jurisdiction';
  document.getElementById('intake-company').placeholder =
    jur === 'US' ? 'e.g., Apsana Commerce LLC' : 'e.g., Apsana Trade Ltd';

  const regionSelect = document.getElementById('intake-region');
  regionSelect.replaceChildren();
  const defReg = el(
    'option',
    '',
    jur === 'US' ? 'Select registration state' : 'Select UK jurisdiction'
  );
  defReg.value = '';
  regionSelect.appendChild(defReg);
  regions.forEach((r) => {
    const opt = el('option', '', r.name);
    opt.value = r.id;
    regionSelect.appendChild(opt);
  });
  regionSelect.value = state.selectedRegionId;

  const citySelect = document.getElementById('intake-city');
  citySelect.replaceChildren();
  const defCity = el(
    'option',
    '',
    state.selectedRegionId ? 'Select service city' : 'Select state first'
  );
  defCity.value = '';
  citySelect.appendChild(defCity);
  cities.forEach((c) => {
    const opt = el('option', '', c);
    opt.value = c;
    citySelect.appendChild(opt);
  });
  citySelect.disabled = !state.selectedRegionId;
  citySelect.value = state.selectedCity;

  document.getElementById('form-banks-label').textContent =
    `Preferred Business Bank Accounts (${selectedBanks.length} selected)`;
  const bankGrid = document.getElementById('form-banks-grid');
  bankGrid.replaceChildren();
  pkg.items
    .filter((i) => i.category === 'digital-banks' || i.category === 'physical-banks')
    .forEach((bank) => {
      const checked = selectedBanks.includes(bank.name);
      const lbl = el('label', `bank-check-label${checked ? ' selected' : ''}`);
      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.checked = checked;
      cb.addEventListener('change', () => toggleBank(bank.name));
      const span = el('span', '', bank.name);
      span.style.overflow = 'hidden';
      span.style.textOverflow = 'ellipsis';
      span.style.whiteSpace = 'nowrap';
      lbl.appendChild(cb);
      lbl.appendChild(span);
      bankGrid.appendChild(lbl);
    });
}

function setJurisdiction(nextJur) {
  if (state.activeJurisdiction !== nextJur) {
    state.activeJurisdiction = nextJur;
    state.selectedRegionId = '';
    state.selectedCity = '';
  }
  renderAll();
}

function chooseLocation(jur, regionId, city) {
  state.activeJurisdiction = jur;
  state.selectedRegionId = regionId;
  state.selectedCity = city;
  renderAll();
  document.getElementById('apply').scrollIntoView({ behavior: 'smooth' });
}

function toggleBank(bankName) {
  const jur = state.activeJurisdiction;
  const list = state.selectedBanksByJurisdiction[jur];
  const exists = list.includes(bankName);
  state.selectedBanksByJurisdiction[jur] = exists
    ? list.filter((b) => b !== bankName)
    : [...list, bankName];
  renderBankingMatrix();
  renderIntakeForm();
}

function renderAll() {
  renderHeroAndPackageSummary();
  renderExplorerItems();
  renderJurisdictions();
  renderBankingMatrix();
  renderIntakeForm();
}

function initCountryDropdown() {
  const sel = document.getElementById('intake-country');
  sel.replaceChildren();
  const def = el('option', '', 'Select your country');
  def.value = '';
  sel.appendChild(def);
  CLIENT_COUNTRIES.forEach((c) => {
    const opt = el('option', '', c);
    opt.value = c;
    sel.appendChild(opt);
  });
  sel.addEventListener('change', () => {
    document.getElementById('sum-country').textContent = sel.value || 'Not selected yet';
  });
}

function showFieldError(id, msg) {
  const node = document.getElementById(id);
  if (msg) {
    node.textContent = msg;
    node.classList.remove('hidden');
  } else {
    node.textContent = '';
    node.classList.add('hidden');
  }
}

async function handleFormSubmit(e) {
  e.preventDefault();
  const jur = state.activeJurisdiction;
  const pkg = PACKAGES[jur];
  const regionId = state.selectedRegionId;
  const city = state.selectedCity;
  const companyName = document.getElementById('intake-company').value.trim();
  const founderName = document.getElementById('intake-founder').value.trim();
  const clientCountry = document.getElementById('intake-country').value.trim();
  const email = document.getElementById('intake-email').value.trim();
  const phone = document.getElementById('intake-phone').value.trim();
  const notes = document.getElementById('intake-notes').value.trim();
  const selectedBanks = state.selectedBanksByJurisdiction[jur];

  const errs = {};
  if (!regionId) errs.region = 'Please select a registration state or jurisdiction.';
  if (!city) errs.city = 'Please select a city.';
  if (companyName.length < 2) errs.company = 'Enter a proposed company name.';
  if (founderName.length < 2) errs.founder = 'Enter the primary founder or director full name.';
  if (!clientCountry) errs.country = 'Please select your country of residence.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errs.email = 'Enter a valid email address.';
  if (phone.replace(/\D/g, '').length < 7) errs.phone = 'Enter a valid WhatsApp number with country code.';
  if (selectedBanks.length === 0) errs.banks = 'Select at least one business bank or payment partner.';

  showFieldError('err-region', errs.region);
  showFieldError('err-city', errs.city);
  showFieldError('err-company', errs.company);
  showFieldError('err-founder', errs.founder);
  showFieldError('err-country', errs.country);
  showFieldError('err-email', errs.email);
  showFieldError('err-phone', errs.phone);
  showFieldError('err-banks', errs.banks);

  if (Object.keys(errs).length > 0) return;

  const submitBtn = document.getElementById('submit-order-btn');
  const submitErr = document.getElementById('form-submit-error');
  submitErr.classList.add('hidden');
  submitBtn.disabled = true;
  submitBtn.textContent = 'Submitting Order...';

  const now = Date.now();
  const referenceId = `APS-${jur}-${String(now).slice(-6)}`;
  const submittedDate = new Date(now).toISOString().split('T')[0];
  const suffix = Math.random().toString(36).slice(2, 6).replace(/[^a-z0-9]/g, '0');
  const orderId = `${referenceId}-${suffix}`;
  const regionObj = JURISDICTIONS_SERVED.find((r) => r.id === regionId);
  const regionName = regionObj ? regionObj.name : regionId;
  const orderDocPath = `orders/${orderId}`;

  try {
    await setDoc(doc(db, 'orders', orderId), {
      referenceId: referenceId.slice(0, 40),
      submittedDate: submittedDate.slice(0, 20),
      jurisdiction: jur,
      packageTitle: pkg.title.slice(0, 120),
      priceDisplay: pkg.priceDisplay.slice(0, 20),
      stateOrRegionId: regionId.slice(0, 60),
      stateOrRegionName: regionName.slice(0, 120),
      city: city.slice(0, 80),
      companyName: companyName.slice(0, 140),
      founderName: founderName.slice(0, 140),
      clientCountry: clientCountry.slice(0, 80),
      email: email.slice(0, 160),
      phone: phone.slice(0, 40),
      selectedBanks: selectedBanks.map((b) => b.slice(0, 80)).slice(0, 20),
      notes: notes.slice(0, 1000),
      status: 'pending',
      adminNotes: '',
      sentDocumentsCount: 0,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    document.getElementById('formation-form').classList.add('hidden');
    const receipt = document.getElementById('formation-receipt');
    receipt.classList.remove('hidden');

    document.getElementById('receipt-ref').textContent =
      `Application Recorded · Reference ${referenceId}`;
    document.getElementById('receipt-company').textContent = companyName;
    document.getElementById('receipt-desc').textContent =
      `Your ${pkg.title} order from ${clientCountry} has been compiled for ${city}, ${regionName}.`;
    document.getElementById('receipt-pkg').textContent = `${pkg.title} · ${pkg.priceDisplay}`;
    document.getElementById('receipt-loc').textContent = `${city}, ${regionName}`;
    document.getElementById('receipt-founder').textContent = founderName;
    document.getElementById('receipt-country').textContent = clientCountry;
    document.getElementById('receipt-email').textContent = email;
    document.getElementById('receipt-phone').textContent = phone;
    document.getElementById('receipt-docs').textContent =
      `${countCategoryItems(jur, 'company-documents')} company docs · ${countCategoryItems(
        jur,
        'address-proof'
      )} address proofs`;
    document.getElementById('receipt-banks').textContent = selectedBanks.join(', ');
    document.getElementById('receipt-confirm-note').textContent =
      `Your Non-Resident formation order has been submitted directly to our incorporation desk. Our team will reach out to you on your WhatsApp number (${phone}) and email (${email}) with onboarding steps.`;
    document.getElementById('receipt-date').textContent = `Submitted on ${submittedDate}`;
  } catch (err) {
    try {
      handleFirestoreError(err, OperationType.CREATE, orderDocPath);
    } catch {
      submitErr.textContent = 'Unable to record your formation order right now. Please try again.';
      submitErr.classList.remove('hidden');
    }
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Submit Formation Order';
  }
}

function bindEvents() {
  const scrollToApply = () => {
    document.getElementById('mobile-drawer').classList.add('hidden');
    document.getElementById('apply').scrollIntoView({ behavior: 'smooth' });
  };
  document.getElementById('header-cta-btn').addEventListener('click', scrollToApply);
  document.getElementById('mobile-cta-btn').addEventListener('click', scrollToApply);
  document.getElementById('hero-start-btn').addEventListener('click', scrollToApply);
  document.getElementById('pkg-order-btn').addEventListener('click', scrollToApply);

  document.getElementById('mobile-menu-toggle').addEventListener('click', () => {
    const drawer = document.getElementById('mobile-drawer');
    const isHidden = drawer.classList.toggle('hidden');
    document.getElementById('mobile-menu-toggle').setAttribute('aria-expanded', String(!isHidden));
  });

  document.querySelectorAll('[data-mobile-link]').forEach((a) => {
    a.addEventListener('click', () => {
      document.getElementById('mobile-drawer').classList.add('hidden');
    });
  });

  document.querySelectorAll('[data-jurisdiction-switch]').forEach((btn) => {
    btn.addEventListener('click', () =>
      setJurisdiction(btn.getAttribute('data-jurisdiction-switch'))
    );
  });
  document.getElementById('pkg-opt-us').addEventListener('click', () => setJurisdiction('US'));
  document.getElementById('pkg-opt-uk').addEventListener('click', () => setJurisdiction('UK'));

  document.querySelectorAll('[data-cat-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.selectedCategory = btn.getAttribute('data-cat-tab');
      renderExplorerItems();
    });
  });

  document.getElementById('inclusion-search').addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderExplorerItems();
  });

  document.getElementById('intake-region').addEventListener('change', (e) => {
    state.selectedRegionId = e.target.value;
    const cities = getCitiesForRegion(state.selectedRegionId);
    if (!cities.includes(state.selectedCity)) state.selectedCity = '';
    renderJurisdictions();
    renderIntakeForm();
  });

  document.getElementById('intake-city').addEventListener('change', (e) => {
    state.selectedCity = e.target.value;
    renderJurisdictions();
    renderIntakeForm();
  });

  document.getElementById('formation-form').addEventListener('submit', handleFormSubmit);

  document.getElementById('submit-another-btn').addEventListener('click', () => {
    document.getElementById('formation-receipt').classList.add('hidden');
    document.getElementById('formation-form').classList.remove('hidden');
    document.getElementById('formation-form').reset();
    state.selectedRegionId = '';
    state.selectedCity = '';
    state.selectedBanksByJurisdiction = { US: [], UK: [] };
    document.getElementById('sum-country').textContent = 'Not selected yet';
    renderAll();
  });
}

initCountryDropdown();
bindEvents();
renderAll();
