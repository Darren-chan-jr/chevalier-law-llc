// data/practice-areas.ts
//
// HOW THE CONTENT IS LABELLED
// source: "firm"    → overview text taken from the practice areas page of the firm's current website (chevalierlawllc.com/practice-areas).
// source: "drafted" → no page exists on the current website; text drafted from the lawyers' own published profiles.
//                     Please send these to the firm to confirm or rewrite before launch.
// "matters" are drawn from the work highlights on each lawyer's profile on the current website.
//
// Lawyers appear on a practice page automatically when the practice's slug is in their `practices` list (data/people.ts).

export type PracticeAreaItem = { name: string; slug: string; hidden?: boolean };
export type PracticeAreaGroup = { title: string; items: PracticeAreaItem[]; hidden?: boolean };

export const practiceAreaGroups: PracticeAreaGroup[] = [
  {
    title: "Corporate and Financial Services",
    items: [
      { name: "Capital Markets", slug: "capital-markets" },
      { name: "Mergers & Acquisitions", slug: "mergers-and-acquisitions" },
      { name: "Private Equity & Funds", slug: "private-equity-and-funds" },
      { name: "Corporate & Commercial", slug: "corporate-and-commercial" },
      { name: "Banking & Finance", slug: "banking-and-finance" },
      { name: "Corporate Real Estate", slug: "corporate-real-estate" },
      { name: "Corporate Secretarial", slug: "corporate-secretarial" },
    ],
  },
  {
    title: "Litigation & Dispute Resolution",
    items: [
      { name: "Arbitration & Commercial Litigation", slug: "arbitration-and-commercial-litigation" },
      { name: "Construction Disputes", slug: "construction-disputes" },
      { name: "Shipping, Trade & Insurance", slug: "shipping-trade-and-insurance" },
      // TODO: no lawyer profile mentions mediation work. Hidden until the firm confirms.
      { name: "Mediation", slug: "mediation", hidden: true },
    ],
  },
  {
    title: "International Practices",
    items: [
      { name: "China ('PRC') Practice", slug: "china-practice" },
      { name: "International Arbitration", slug: "international-arbitration" },
    ],
  },
  {
    title: "Intellectual Property, Technology & Data",
    items: [
      { name: "IP Strategy & Protection", slug: "ip-strategy-protection" },
      { name: "Technology Transactions", slug: "technology-transactions" },
      { name: "Data Privacy", slug: "data-privacy" },
    ],
  },
  {
    title: "Specialised Practices",
    items: [
      { name: "Private Client", slug: "private-client" },
      { name: "Family Law", slug: "family-law" },
    ],
  },
  // TODO: the three groups below are not on the firm's current website and no lawyer profile supports them.
  // "Senior Counsel" in particular could mislead: the firm lists no Senior Counsel. Hidden until the firm confirms.
  { title: "Regulatory", hidden: true, items: [{ name: "Regulatory Advisory", slug: "regulatory-advisory" }] },
  { title: "Senior Counsel", hidden: true, items: [{ name: "Senior Counsel Services", slug: "senior-counsel" }] },
  { title: "Tax", hidden: true, items: [{ name: "Corporate Tax", slug: "corporate-tax" }] },
];

/** Groups and items that should be shown on the site */
export const visiblePracticeGroups: PracticeAreaGroup[] = practiceAreaGroups
  .filter((g) => !g.hidden)
  .map((g) => ({ ...g, items: g.items.filter((i) => !i.hidden) }))
  .filter((g) => g.items.length > 0);

export type PracticeAreaDetail = {
  slug: string;
  name: string;
  source: "firm" | "drafted";
  hero?: string;
  /** one-line summary shown under the page title and on cards */
  summary: string;
  overview: string[];
  /** "Our work includes" list */
  services: string[];
  /** representative matters, taken from the lawyers' published work highlights */
  matters?: string[];
  seo?: { title?: string; description?: string };
};

export const practiceAreaDetails: PracticeAreaDetail[] = [
  /* ───────────── Corporate and Financial Services ───────────── */
  {
    slug: "capital-markets",
    name: "Capital Markets",
    source: "firm",
    hero: "/capital_markets.jpg",
    summary: "IPOs, secondary fundraising and corporate actions for listed companies and their advisers.",
    overview: [
      "We have advised public listed companies, issue managers/ financial advisers, underwriters and placement agents, on a wide range of capital markets transactions including initial public offerings (“IPO”), pre-IPO investment, dual listings, reverse takeovers, public takeovers, de-listings, secondary fund raising such as rights and warrants issues and placement, and various corporate actions by listed companies.",
      "We also advise our listed clients on regulatory compliance and corporate governance matters. Derived from our experience in dealing with the regulators (including our Managing Director’s experience of being a director on several listed companies), we are familiar with the legal/ regulatory requirements and understand what regulators look for.",
    ],
    services: [
      "Initial public offerings on the SGX-ST Mainboard and Catalist",
      "Pre-IPO investments and dual listings",
      "Reverse takeovers, public takeovers and de-listings",
      "Rights issues, warrants issues and placements",
      "Corporate actions by listed companies",
      "Regulatory compliance and corporate governance advice for listed companies",
    ],
    matters: [
      "Advised an issuer on its initial public offering by way of placement, achieving a market capitalisation of approximately S$129 million.",
      "Advised a Mainboard-listed company on a S$220.5 million placement to its controlling shareholder.",
      "Advised on the S$600 million reverse takeover of a Mainboard-listed company by a PRC property developer.",
      "Advised a leading Asian concert promoter and producer on its S$19.4 million share placement and listing on Catalist.",
      "Advised an entertainment production company on its S$18.05 million share placement and listing on Catalist.",
    ],
    seo: {
      description:
        "Capital markets lawyers in Singapore advising on IPOs, placements, rights issues, reverse takeovers and listed company compliance.",
    },
  },
  {
    slug: "mergers-and-acquisitions",
    name: "Mergers & Acquisitions",
    source: "firm",
    hero: "/m&a.jpg",
    summary: "Public and private M&A, takeovers, privatisations, buyouts and restructurings.",
    overview: [
      "Our team has advised clients from a wide range of industries such as hospitality, real estate, construction, finance, water and utilities, mining, renewable energy, shipping, food and beverage, healthcare, professional services, technology, and education.",
      "Transactions which we have been involved in include reverse takeovers of public listed companies, offers under the Takeover Code, privatisation of public listed companies, leveraged and management buyouts, and local and cross border acquisitions and disposals of shares, businesses and assets and corporate restructuring/ amalgamation of both public listed and private companies.",
      "Other than relying on our experience and expertise in execution, clients also look to us for structuring and advising on the practical and commercial considerations of their M&A transactions to facilitate and ensure successful completion.",
    ],
    services: [
      "Offers under the Singapore Code on Take-overs and Mergers",
      "Privatisations of listed companies",
      "Leveraged and management buyouts",
      "Local and cross-border acquisitions and disposals of shares, businesses and assets",
      "Corporate restructurings and amalgamations",
      "Deal structuring and commercial advice",
    ],
    matters: [
      "Advised a multinational corporation on its US$210 million acquisition of shares in a Singapore company.",
      "Advised the offeror in a voluntary general offer for a dual-listed company.",
      "Advised a private equity fund on its acquisition of a majority stake in the largest vending machine owner and operator in the Asia Pacific region, for approximately S$26 million.",
      "Advised a Catalist-listed company on the disposal of its subsidiaries to a private equity fund for approximately S$26 million.",
    ],
    seo: {
      description:
        "M&A lawyers in Singapore advising on takeovers, privatisations, buyouts, cross-border acquisitions and restructurings.",
    },
  },
  {
    slug: "private-equity-and-funds",
    name: "Private Equity & Funds",
    source: "firm",
    hero: "/pe_and_funds.jpg",
    summary: "Downstream investments, fund compliance and Variable Capital Company (VCC) structures.",
    overview: [
      "We advise our private equity funds clients on their local and cross border downstream investment in selected companies in specific industries and their regulatory compliance. We have also advised licensed fund managers on the Variable Capital Company (“VCC”) regime in Singapore and prepared requisite documents in connection with the VCC.",
    ],
    services: [
      "Local and cross-border downstream investments by private equity funds",
      "Regulatory compliance for funds and fund managers",
      "Variable Capital Company (VCC) advice and documentation",
      "Exits and divestments",
    ],
    matters: [
      "Advised a private equity fund on its US$50 million investment in a BVI joint venture company with a major international bank, which indirectly holds interests in a residential building in the PRC.",
      "Advised a private equity fund on its US$14 million investment in a Singapore company whose Indonesian subsidiaries operate a pharmacy network.",
    ],
    seo: {
      description: "Private equity and funds lawyers in Singapore advising on fund investments, compliance and VCC structures.",
    },
  },
  {
    slug: "corporate-and-commercial",
    name: "Corporate & Commercial",
    source: "firm",
    hero: "/corporate_and_commercial.jpg",
    summary: "Joint ventures, commercial contracts, financing documents and Singapore law opinions.",
    overview: [
      "We advise our clients on joint ventures and corporate and commercial contracts including but not limited to shareholders’ agreements, distribution agreements, collaboration agreements, franchise agreements, service agreements, deeds of undertakings, and declarations of trust.",
      "We also prepare/ review facility loan agreements and security documents such as share charges, debentures, mortgages, deeds in respect of assignment of proceeds and insurance, and legal opinions opining on the capacity of transacting parties and the validity, legality and enforceability of such documentation pursuant to Singapore law.",
    ],
    services: [
      "Joint ventures and shareholders’ agreements",
      "Distribution, collaboration, franchise and service agreements",
      "Deeds of undertaking and declarations of trust",
      "Facility agreements and security documents",
      "Singapore law legal opinions",
      "General corporate advisory",
    ],
    matters: [
      "Advised on a shareholders’ agreement and joint venture agreement for a medical facility in Bangkok, Thailand.",
      "Advised on a hotel management agreement for a hospitality development in Penang, Malaysia.",
      "Advised an international bedding company on a sale, supply and distributorship agreement.",
      "Advised on shareholders’, joint venture and construction agreements for residential developments in Kenya, Myanmar and Cambodia.",
    ],
    seo: {
      description: "Corporate and commercial lawyers in Singapore advising on joint ventures, commercial contracts and legal opinions.",
    },
  },
  {
    // TODO: not on the firm's current website. Drafted from Chong Eng Wee's, Melissa Leong's and Lim Bee Li's profiles.
    slug: "banking-and-finance",
    name: "Banking & Finance",
    source: "drafted",
    hero: "/practice-hero.webp",
    summary: "Facility loans, security documentation and secured lending for lenders and borrowers.",
    overview: [
      "We act for banks and financial institutions as well as borrowers on facility loans and the security documents that support them, including share charges, debentures, mortgages and assignments of proceeds and insurance.",
      "Our lawyers also advise on the financing and refinancing of real estate transactions and on secured lending, and give Singapore law opinions on the capacity of transacting parties and the validity and enforceability of finance documents.",
    ],
    services: [
      "Facility agreements for lenders and borrowers",
      "Security documents: share charges, debentures, mortgages and assignments",
      "Financing and refinancing of real estate",
      "Secured lending for financial institutions",
      "Singapore law legal opinions",
    ],
    matters: [
      "Acted for banks, financial institutions and borrowers on facility loans and security documents.",
      "Advised an international bank on the use of universal life policies in Singapore as loan collateral.",
    ],
    seo: { description: "Banking and finance lawyers in Singapore advising lenders and borrowers on facilities and security." },
  },
  {
    slug: "corporate-real-estate",
    name: "Corporate Real Estate",
    source: "firm",
    hero: "/corporate_real_estate.jpg",
    summary: "Sale, purchase, financing and leasing of office, industrial, commercial and residential property.",
    overview: [
      "Our team provides corporate real estate services for private individuals and companies in numerous high value and complex property transactions, involving office units, residential, industrial, commercial buildings. Our lawyers also handled transactions in the sale and lease back of JTC land and acquisitions.",
      "Other than acting in the sale, purchase, financing and leasing of the property, our lawyers can also provide expertise in structuring and advising on financing and refinancing facilities for real estate transactions.",
    ],
    services: [
      "Sale and purchase of office, industrial, commercial and residential property",
      "Sale and leaseback of JTC land and buildings",
      "Leases and tenancies",
      "En-bloc sales",
      "Financing and refinancing of real estate",
      "Advice to management corporations on strata matters",
    ],
    matters: [
      "Acted for sellers in two en-bloc sales, of a condominium estate and of an industrial property.",
      "Acted on the sale and leaseback of land and buildings, and acquisitions and disposals of office, commercial and residential buildings.",
      "Advised numerous management corporations (MCSTs) on their duties under the Building Maintenance and Strata Management Act.",
    ],
    seo: { description: "Corporate real estate lawyers in Singapore for property acquisitions, leasing, financing and en-bloc sales." },
  },
  {
    slug: "corporate-secretarial",
    name: "Corporate Secretarial",
    source: "firm",
    hero: "/corporate_secretarial.jpg",
    summary: "Company secretarial services for SGX-ST and HKEX listed companies and private companies.",
    overview: [
      "Our team provides corporate secretarial services (including named company secretary) to a number of public listed companies listed on Singapore Securities Trading Limited (“SGX-ST”) and Hong Kong Stock Exchange and also private limited companies.",
      "Our listed, funds and multinational clients see the value-add we can include in our services due to our familiarity with the laws and regulations, listing rules and corporate secretarial matters, and substantial experience dealing with the regulators including Singapore’s Accounting and Corporate Regulatory Authority and SGX-ST. This allows us to handle more complex cases than most other corporate secretarial firms and to provide a ‘one stop shop’ service.",
    ],
    services: [
      "Named company secretary for listed and private companies",
      "Board and shareholder meetings, resolutions and minutes",
      "ACRA filings and statutory registers",
      "Listing rule compliance support for SGX-ST and HKEX companies",
    ],
    matters: [
      "Our Managing Director serves as company secretary of companies listed on the SGX-ST, including a company dual-listed on the SGX-ST and the Hong Kong Stock Exchange.",
    ],
    seo: { description: "Corporate secretarial services in Singapore for listed and private companies." },
  },

  /* ───────────── Litigation & Dispute Resolution ───────────── */
  {
    slug: "arbitration-and-commercial-litigation",
    name: "Arbitration & Commercial Litigation",
    source: "firm",
    hero: "/arbitration_and_commercial_litigation.jpg",
    summary: "Commercial, shareholder, construction and property disputes in court and in arbitration.",
    overview: [
      "Our team takes pride in handling a wide ranging area of concerns relating to construction disputes, debt recovery, shareholder disputes, landlord-tenant disputes, contractual and tortious litigation and more.",
      "Our clients range from small medium enterprises, public listed companies to sole proprietorships and building developers. Our services can be tailored to serve your needs, whatever they may be.",
    ],
    services: [
      "Contractual and tortious claims",
      "Shareholder and minority oppression disputes",
      "Debt recovery and insolvency",
      "Landlord and tenant disputes",
      "Breach of fiduciary duty and conspiracy claims",
      "Professional negligence",
      "Proceedings in the State Courts and the Supreme Court, and arbitration",
    ],
    matters: [
      "Acted for the plaintiff in a claim of about S$3 million for conspiracy, breach of fiduciary duties and breach of employment contract.",
      "Acted for the appellants in a conversion case over machinery worth about S$1.2 million, on whether contractual terms restricted a bailor’s common law rights.",
      "Acted for an SGX-listed company in a dispute over a warehousing services agreement, with damages claimed of up to S$1.3 million.",
      "Assisted in a professional negligence action by a formerly SGX-listed company against one of Singapore’s largest accounting firms.",
      "Acted for a local food and beverage chain in a SIAC arbitration with its franchisee.",
    ],
    seo: { description: "Commercial litigation and arbitration lawyers in Singapore." },
  },
  {
    // TODO: not on the firm's current website. Drafted from Lim Bee Li's and Ng Fang Yao's profiles.
    slug: "construction-disputes",
    name: "Construction Disputes",
    source: "drafted",
    hero: "/practice-hero.webp",
    summary: "Delay, defects, payment and termination disputes for contractors, sub-contractors and developers.",
    overview: [
      "We act for developers, main contractors and sub-contractors in construction disputes in the Singapore courts and in arbitration, in Singapore and across the region.",
      "Our work covers claims for delay and disruption, defective works, liquidated damages, unpaid works and repudiatory breach, as well as disputes over how lump sum and remeasurement contracts should be interpreted.",
    ],
    services: [
      "Delay, disruption and liquidated damages claims",
      "Defective works claims",
      "Payment claims and claims for unpaid works",
      "Termination and repudiatory breach",
      "Construction arbitration and litigation",
    ],
    matters: [
      "Acted for the respondents in an arbitration involving a claim of over S$40 million for repudiatory breach of a piling sub-contract on Singapore’s MRT system.",
      "Acted for an SGX-listed contractor in a SIAC arbitration brought by a hotel developer claiming liquidated damages for alleged delay and defective works.",
      "Acted for the defendants in a construction claim over a hotel development in the Maldives, concerning lump sum and remeasurement terms.",
      "Acted for a local main contractor in a High Court action defending a sub-contractor’s claim for unpaid works on three condominium projects.",
      "Acted for the claimant in an arbitration over delay, disruption, defective works and consequential damages.",
    ],
    seo: { description: "Construction dispute lawyers in Singapore for developers, contractors and sub-contractors." },
  },
  {
    // TODO: not on the firm's current website. Drafted from Ng Fang Yao's profile (he heads this practice).
    slug: "shipping-trade-and-insurance",
    name: "Shipping, Trade & Insurance",
    source: "drafted",
    hero: "/hero.webp",
    summary: "Shipping, commodities and trade disputes for owners, charterers, traders and insurers.",
    overview: [
      "Our Shipping, Trade and Insurance practice acts for shipowners, disponent owners, charterers, traders and their insurers in litigation and arbitration.",
      "The practice is led by Associate Director Ng Fang Yao, who has worked both in private practice and on the claims side of two P&I Clubs, including in Hong Kong, so he understands how these disputes look from each side. He is a professional member of the Institute of Chartered Shipbrokers and of the Association of Average Adjusters.",
    ],
    services: [
      "Cargo claims",
      "Charterparty disputes, including delay, detention and off-hire",
      "Bunker and off-specification fuel disputes",
      "Commodity and trade disputes, including force majeure",
      "Port agency disputes",
      "Insurance and P&I claims",
    ],
    matters: [
      "Advised the head owners of a container vessel on cargo claims after a widely reported fire on board a vessel bound for India.",
      "Acted for a bunker trader in a dispute over unpaid invoices where off-specification fuel was alleged to have damaged engines.",
      "Advised head owners whose vessel was detained by the Indonesian port authorities because of the charterers’ conduct.",
      "Acted for head owners in recovering costs after consignees in Cambodia refused cargo and it had to be carried back to Singapore.",
      "Advised a Singapore trading house after an Indonesian cement supplier terminated a contract citing force majeure and export restrictions.",
    ],
    seo: { description: "Shipping, trade and insurance dispute lawyers in Singapore." },
  },

  /* ───────────── International Practices ───────────── */
  {
    slug: "china-practice",
    name: "China ('PRC') Practice",
    source: "firm",
    hero: "/china_practice.jpg",
    summary: "Inbound and outbound China investments, and Singapore work for PRC clients.",
    overview: [
      "Drawing from our experience of having acted on numerous transactions with PRC elements and our strong relationships with various PRC law firms cemented during our Managing Director’s previous stint as a Representative of the Shanghai Representative office of an international law firm, our transactional lawyers (who are fluent in communicating in written and oral business Chinese) are able to work seamlessly with PRC qualified lawyers on transactions and matters involving PRC laws and regulations and/or PRC entities. This has served us well in us acting on various matters for our international clients who undertake inbound and outbound investments in connection with China.",
      "We also regularly act for our PRC conglomerates and/or high net worth individuals clients in connection with their M&A, corporate finance and general corporate matters in Singapore.",
    ],
    services: [
      "Inbound and outbound China investments",
      "Singapore M&A, corporate finance and corporate matters for PRC clients",
      "Cross-border transactions involving PRC entities",
      "Coordination with PRC-qualified counsel",
      "Advice in English and business Chinese",
    ],
    matters: [
      "Advised on the S$600 million reverse takeover of a Mainboard-listed company by a PRC property developer.",
      "Advised a private equity fund on a US$50 million investment in a joint venture indirectly holding residential property in the PRC.",
    ],
    seo: { description: "China (PRC) practice lawyers in Singapore for cross-border investments and PRC clients." },
  },
  {
    // TODO: listed as a practice on the old version of this site but not on the firm's current website.
    // Drafted from Lim Bee Li's, Ng Fang Yao's and Melissa Leong's profiles.
    slug: "international-arbitration",
    name: "International Arbitration",
    source: "drafted",
    hero: "/practice-hero.webp",
    summary: "Cross-border commercial, construction and shareholder disputes, including SIAC arbitrations.",
    overview: [
      "Our International Arbitration and Commercial Litigation Practice, headed by Director Lim Bee Li, represents claimants and respondents in international arbitrations, including under the SIAC Rules.",
      "We act in disputes arising from share sale agreements, construction and sub-contracts, agency and supply agreements, franchise arrangements and shareholder relationships, for clients ranging from listed companies to foreign investors.",
    ],
    services: [
      "SIAC and other institutional arbitrations",
      "Share sale and shareholder disputes",
      "Construction and infrastructure arbitrations",
      "Agency, supply and distribution disputes",
      "Enforcement of arbitral awards",
    ],
    matters: [
      "Acted for a Hong Kong company as respondent in a SIAC arbitration of about S$10 million brought by a Canadian company over a share sale agreement.",
      "Acted for a port agent in a SIAC arbitration against foreign port authorities over an alleged breach of an agency agreement.",
      "Advised a foreign electronics supplier in a SIAC arbitration against a Singapore buyer.",
      "Assisted Japanese majority shareholders of a coffee plantation and coffee chain company in a minority oppression dispute referred to SIAC arbitration.",
    ],
    seo: { description: "International arbitration lawyers in Singapore, including SIAC arbitrations." },
  },

  /* ───────────── Intellectual Property, Technology & Data ───────────── */
  {
    // TODO: not on the firm's current website. Drafted from Alvin Lim's profile (he leads the IP and Technology practice).
    slug: "ip-strategy-protection",
    name: "IP Strategy & Protection",
    source: "drafted",
    hero: "/insights/hero.webp",
    summary: "IP enforcement and litigation, registration, audits and brand protection strategy.",
    overview: [
      "Our Intellectual Property and Technology practice is led by Director Alvin Lim, who has specialised in IP since 2007. We help clients acquire, manage, commercialise and enforce their intellectual property and other intangible assets.",
      "On the contentious side, we act in patent, trade mark, geographical indication, registered design and copyright infringement cases, and in disputes over confidential information and trade secrets, in Singapore and across borders. On the non-contentious side, we carry out IP and intangible asset audits, handle IP registration and prosecution, and coordinate trade mark filings across ASEAN.",
    ],
    services: [
      "Patent, trade mark, design and copyright litigation",
      "Passing off, confidential information and trade secrets",
      "Oppositions, invalidations and revocations",
      "IP registration and prosecution, including ASEAN trade mark filings",
      "IP and intangible asset audits",
      "Brand protection strategy",
    ],
    matters: [
      "Acted for multinational pharmaceutical companies on pharmacological advisory and patent linkage matters.",
      "Acted for the plaintiff in a passing off and IP case over the front cover of a horse-racing publication, with damages estimated at S$1 million.",
    ],
    seo: { description: "Intellectual property lawyers in Singapore for IP litigation, registration and brand protection." },
  },
  {
    // TODO: not on the firm's current website. Drafted from Alvin Lim's profile.
    slug: "technology-transactions",
    name: "Technology Transactions",
    source: "drafted",
    hero: "/contact/hero.webp",
    summary: "Technology contracts, commercial IP transactions and outsourced in-house counsel.",
    overview: [
      "We draft and review technology contracts and act on commercial IP transactions such as licensing and assignments, and we act in technology contract disputes when things go wrong.",
      "We have also been retained as external ‘in-house counsel’ by businesses in fields such as medical technology, semiconductor manufacturing, beauty and aesthetics, and automation, working directly with their business teams and executives.",
    ],
    services: [
      "Drafting and reviewing technology contracts",
      "IP licensing, assignment and commercialisation",
      "Technology contract disputes",
      "External in-house counsel arrangements",
    ],
    seo: { description: "Technology transactions lawyers in Singapore for technology contracts and IP commercialisation." },
  },
  {
    // TODO: not on the firm's current website. Drafted from Alvin Lim's profile. Thin: ask the firm for more detail.
    slug: "data-privacy",
    name: "Data Privacy",
    source: "drafted",
    hero: "/insights/hero.webp",
    summary: "Data protection compliance and data breach response.",
    overview: [
      "We advise on regulatory compliance under data privacy laws, and help clients respond to data breaches, including mitigation and steps to prevent further fraudulent activity such as identity theft.",
      "We also advise on related regulatory areas such as medical, advertising and fintech laws.",
    ],
    services: [
      "Data protection compliance advice",
      "Data breach response and mitigation",
      "Regulatory advice on medical, advertising and fintech laws",
    ],
    seo: { description: "Data privacy and data protection lawyers in Singapore." },
  },

  /* ───────────── Specialised Practices ───────────── */
  {
    slug: "private-client",
    name: "Private Client",
    source: "firm",
    hero: "/private_client.jpeg",
    summary: "Wills, probate, estate administration, legacy planning and asset protection.",
    overview: [
      "Our private client practice includes advising clients in their asset management, legacy planning and aspects of wealth succession and asset protection. To complement the practice, our lawyers also prepare and execute wills and manage probate and the administration of estates.",
    ],
    services: [
      "Wills and estate planning",
      "Probate and administration of estates",
      "Lasting Powers of Attorney",
      "Deputyship applications under the Mental Capacity Act",
      "Wealth succession and asset protection",
    ],
    matters: [
      "Assisted in a claim against a co-executor and trustee for breach of fiduciary duties and an account of profits, for an estate worth over S$16 million.",
    ],
    seo: { description: "Private client lawyers in Singapore for wills, probate and estate planning." },
  },
  {
    // TODO: not on the firm's current website as a separate practice. Drafted from Melissa Leong's profile.
    slug: "family-law",
    name: "Family Law",
    source: "drafted",
    hero: "/about-hero.webp",
    summary: "Divorce, division of matrimonial assets, child arrangements and family violence matters.",
    overview: [
      "Our family law work forms part of the Private Client practice headed by Director Melissa Leong, who has appeared as lead and assisting counsel at all levels of the Singapore courts.",
      "We act in contentious and uncontested divorces and judicial separations, including cases with international elements, and advise on child custody, the division of matrimonial assets, maintenance and family violence.",
    ],
    services: [
      "Divorce and judicial separation",
      "Division of matrimonial assets",
      "Child custody, care and control, and relocation",
      "International child abduction and unlawful retention",
      "Maintenance and its enforcement",
      "Adoption and guardianship applications",
      "Family violence",
    ],
    matters: [
      "Acted in a complex matrimonial dispute involving jurisdictional challenges and the disclosure and preservation of assets in more than three jurisdictions.",
      "Involved in a Court of Appeal hearing on the division of matrimonial assets worth over S$6 million.",
      "Acted for a wife in a contentious divorce involving discovery orders and asset tracing, obtaining an adverse inference against the husband for non-disclosure.",
      "Acted for a homemaker husband who obtained shared care and control of the children and an equal division of matrimonial assets.",
    ],
    seo: { description: "Family lawyers in Singapore for divorce, matrimonial assets and child arrangements." },
  },
];

/** Flat list (kept for compatibility) */
export const practiceAreas = practiceAreaDetails.map(({ slug, name }) => ({ slug, name }));
export const getPracticeName = (slug: string) => practiceAreaDetails.find((p) => p.slug === slug)?.name ?? slug;
