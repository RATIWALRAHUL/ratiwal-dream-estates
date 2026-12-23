import { type FaqRelatedLink } from "@/data/faqs";

export interface TrendingFaqTopicSeed {
  slug: string;
  trendTopic: string;
  question: string;
  answer: string;
  relatedLinks: FaqRelatedLink[];
}

export const VERIFIED_STATIC_FAQ_ROUTES: ReadonlySet<string> = new Set([
  "/",
  "/properties",
  "/locations",
  "/locations/jaipur",
  "/locations/ajmer",
  "/locations/kishangarh",
  "/locations/bhiwadi",
  "/locations/navi-mumbai",
  "/locations/panvel",
  "/locations/dholera",
  "/investment",
  "/about",
  "/why-choose-us",
  "/testimonials",
  "/insights",
  "/faq",
  "/contact",
]);

/**
 * Curated queue of real, high-intent trending plot buyer questions across
 * Jaipur (JDA, 90-A, Ring Road, Chaksu, DLC), Dholera SIR, Ajmer/Kishangarh,
 * Bhiwadi, Navi Mumbai/Panvel, RERA, NRI FEMA, and registry due diligence.
 * Zero invented prices, RERA numbers, or guaranteed-return claims.
 */
export const TRENDING_FAQ_TOPICS: TrendingFaqTopicSeed[] = [
  {
    slug: "how-to-verify-jda-patta-and-khasra-status-online-jaipur",
    trendTopic: "JDA patta & e-Dharti Khasra online check in Jaipur",
    question:
      "How do I verify a JDA patta and Khasra revenue record online in Jaipur before booking a plot?",
    answer:
      "Begin by matching the Khasra number on the seller's Section 90-A conversion order and JDA-approved layout map with Rajasthan's Apna Khata portal (apnakhata.rajasthan.gov.in) to confirm current land ownership and verify whether any bank lien or stay order is recorded. Next, cross-check the exact scheme name, plot number, sector road width, and patta serial details through official Jaipur Development Authority records or public scheme listings on jda.urban.rajasthan.gov.in. Always inspect physical copies alongside a lawyer-verified 30-year chain of title before paying any booking deposit.",
    relatedLinks: [
      { label: "Types of JDA Patta in Jaipur", href: "/insights/types-of-jda-patta-jaipur-verification" },
      { label: "Verified Jaipur Plots", href: "/locations/jaipur" },
    ],
  },
  {
    slug: "how-to-check-rajasthan-rera-project-validity-and-qpr-online",
    trendTopic: "Rajasthan RERA QPR & escrow verification for plotted townships",
    question:
      "How can a plot buyer check RERA project validity, quarterly progress reports, and promoter compliance online?",
    answer:
      "Visit the official state RERA portal where the township sits — rera.rajasthan.gov.in for Rajasthan, gujrera.gujarat.gov.in for Gujarat, or maharerait.maharashtra.gov.in for Maharashtra — and search by the registered project name rather than a marketing brand alone. Inside the RERA project profile, check the approved layout plan uploaded by the promoter, sanctioned Khasra or survey numbers, completion validity date, and Quarterly Progress Reports (QPRs) covering development milestones. Also inspect whether any pending litigation or authority notices appear against the promoter before executing an Agreement to Sell.",
    relatedLinks: [
      { label: "RERA Fundamentals for Plot Buyers", href: "/insights/rera-fundamentals-for-plot-buyers" },
      { label: "Browse RERA-Verified Portfolio", href: "/properties" },
    ],
  },
  {
    slug: "how-to-verify-dholera-plot-inside-sir-tp-scheme-vs-outside-farmland",
    trendTopic: "Dholera SIR Town Planning (TP) scheme vs outside-SIR boundary risk",
    question:
      "How do buyers confirm whether a Dholera plot is inside an approved DSIRDA TP scheme rather than outside-SIR farmland?",
    answer:
      "Some sellers market affordable land near Dholera using the smart-city name even though the parcel sits outside the official Dholera Special Investment Region boundary. Ask for the exact village name and revenue survey number, then verify that it lies within an official DSIRDA Town Planning (TP) scheme map published on dholera.gujarat.gov.in rather than relying solely on a brochure location pin. Confirm whether final plot allotment (FP number), zoning (such as Residential or Knowledge & IT), Non-Agricultural (NA) permission, and GujRERA registration are in place for that specific survey parcel.",
    relatedLinks: [
      { label: "Dholera 2026 Plot Buying Checklist", href: "/insights/dholera-plots-2026-buyer-checklist" },
      { label: "Dholera SIR Location Overview", href: "/locations/dholera" },
    ],
  },
  {
    slug: "apna-khata-jamabandi-and-rehan-bank-charge-verification",
    trendTopic: "Apna Khata Jamabandi & Rehan (bank mortgage) verification",
    question:
      "What should buyers look for in a Rajasthan Apna Khata Jamabandi and mutation extract before paying token money?",
    answer:
      "An updated Jamabandi (Record of Rights) shows who holds legal revenue title, each co-sharer's fractional holding, land classification, and historic mutation entries (Intkal / Dakhil Kharij). Buyers should check the remarks column carefully for 'Rehan' (bank mortgage or charge), pending revenue court disputes, or acquisition notifications that restrict sale. Even on urban plotted townships, verifying the parent Khasra's Apna Khata extract alongside a Sub-Registrar Non-Encumbrance Certificate ensures no undisclosed co-owner claim or active loan clouds the title.",
    relatedLinks: [
      { label: "Understanding Land Titles & Extracts", href: "/insights/understanding-property-documentation" },
      { label: "Plot Buying Due Diligence Guide", href: "/insights/essential-guide-plot-buying" },
    ],
  },
  {
    slug: "how-dlc-rates-work-on-corner-and-wide-road-plots-rajasthan",
    trendTopic: "DLC rate calculation for corner & wide-road plots in Rajasthan",
    question:
      "How do DLC rates affect stamp duty for corner plots and wide sector-road plots in Rajasthan?",
    answer:
      "Under Rajasthan's District Level Committee (DLC) valuation rules on e-Panjiyan, per-unit government circle values vary by interior colony road versus main sector or highway frontage. Commercial parcels, corner plots, and plots abutting wider roads can carry higher DLC assessment factors or preferential percentages than standard interior residential plots. Because stamp duty (typically 6% for male buyers and 5% for female buyers, plus cess and a 1% registration fee) applies on the higher of the DLC value or transaction price, always check the exact road-category slab on e-Panjiyan before locking your registry budget.",
    relatedLinks: [
      { label: "Land Pricing & Registry Charges", href: "/insights/demystifying-land-pricing-additional-charges" },
      { label: "JDA Scheme Rates & DLC Updates", href: "/insights/jda-new-plot-scheme-2026-bhojpur-manpura-tilawala" },
    ],
  },
  {
    slug: "bank-loan-eligibility-for-jda-ada-plots-vs-unconverted-land",
    trendTopic: "Bank plot loan eligibility for JDA / ADA approved plots vs agricultural land",
    question:
      "Which statutory approvals do Indian banks require before sanctioning a residential plot loan in Rajasthan?",
    answer:
      "Scheduled commercial banks and housing finance institutions normally require an individual authority patta (such as JDA, ADA, or UIT) along with a complete Section 90-A conversion record, sanctioned layout plan, clear 13-to-30-year title chain, and Non-Encumbrance Certificate before approving a residential plot loan. Unconverted agricultural land or unapproved sub-divisions generally do not qualify for institutional bank plot financing. Applying for an APF (Approved Project Finance) review or pre-sanction legal panel check with a nationalized or leading private bank is an effective extra safeguard for buyers.",
    relatedLinks: [
      { label: "Section 90-A Conversion Explained", href: "/insights/section-90a-land-conversion-rajasthan" },
      { label: "Request Advisory Desk Check", href: "/contact" },
    ],
  },
  {
    slug: "99-year-jda-leasehold-patta-vs-freehold-registry-explained",
    trendTopic: "99-year JDA leasehold patta vs freehold ownership in Jaipur",
    question:
      "What is the difference between a 99-year JDA leasehold patta and freehold title when buying a plot in Jaipur?",
    answer:
      "Many JDA-approved residential schemes are issued on a 99-year leasehold patta carrying annual lease money (or a one-time lease-mukti / freehold conversion certificate), whereas resale transfers after full lease exemption are registered as full ownership conveyance deeds. Both are widely accepted for bank mortgages and building plan approvals provided the patta is genuine, dues are cleared, and the seller's transfer chain is properly mutated in JDA records. Before closing, ask whether lease-mukti (freehold conversion) has already been paid or if annual urban assessment dues remain payable.",
    relatedLinks: [
      { label: "Types of JDA Patta Verification", href: "/insights/types-of-jda-patta-jaipur-verification" },
      { label: "Jaipur Verified Plotted Projects", href: "/locations/jaipur" },
    ],
  },
  {
    slug: "jaipur-tonk-road-chaksu-vatika-corridor-due-diligence",
    trendTopic: "Jaipur Tonk Road, Vatika & Chaksu corridor growth checks",
    question:
      "What connectivity and master-plan checks matter before buying residential or commercial plots on Tonk Road and Chaksu?",
    answer:
      "South Jaipur corridors along Tonk Road, Vatika, and Chaksu benefit from proximity to Sitapura Industrial Area, Jaipur Ring Road intersections, and highway expansion, making corridor selection sensitive to exact sector access. Rather than relying on distance claims in minutes, check the Jaipur Master Development Plan zoning, right-of-way (ROW) of the approach road, stormwater drainage levels, and whether overhead high-tension lines or nallah buffers affect any plot boundaries. Inspect on-site water pipeline and electrified pole readiness alongside JDA and RERA sanction papers for the specific block.",
    relatedLinks: [
      { label: "Evaluating Corridor Claims", href: "/insights/evaluating-corridor-infrastructure-claims" },
      { label: "Explore Jaipur Corridor Listings", href: "/locations/jaipur" },
    ],
  },
  {
    slug: "nri-plot-buying-fema-and-power-of-attorney-rules-india",
    trendTopic: "NRI residential plot purchase under FEMA & Power of Attorney rules",
    question:
      "What RBI FEMA compliance rules and Power of Attorney steps apply when an NRI buys a residential plot in India?",
    answer:
      "Under RBI Foreign Exchange Management Act (FEMA) guidelines, Non-Resident Indians (NRIs) and Overseas Citizens of India (OCIs) are permitted to acquire residential and commercial plots through normal NRE, NRO, or FCNR(B) banking channels, whereas agricultural land, plantation property, and farmhouses cannot generally be purchased directly. Therefore, confirming finished non-agricultural (90-A / NA) urban status before remittance is mandatory for NRI buyers. If completing Sub-Registrar execution remotely, execute a specific Power of Attorney attested before the Indian Embassy or Consulate and properly adjudicated (stamped) at the local Indian Sub-Registrar office within the statutory window.",
    relatedLinks: [
      { label: "Dholera NRI & Investor Checklist", href: "/insights/dholera-plots-2026-buyer-checklist" },
      { label: "Talk to Our NRI Advisory Team", href: "/contact" },
    ],
  },
  {
    slug: "ajmer-ada-and-kishangarh-corridor-plot-approvals-checklist",
    trendTopic: "Ajmer ADA & Kishangarh marble/airport corridor plot approvals",
    question:
      "What local authority approvals should buyers verify for plots in Ajmer and Kishangarh before booking?",
    answer:
      "Across Ajmer and Kishangarh — driven by Kishangarh Airport, marble trade logistics, and NH-8 / NH-448 industrial connectivity — buyers should inspect Ajmer Development Authority (ADA) or Municipal / UIT layout sanctions and verify Section 90-A conversion orders. Confirm whether a commercial or industrial parcel sits outside eco-sensitive, green-belt, or railway buffer zones in the Ajmer regional master plan. Cross-checking the Rajasthan RERA portal for registered townships ensures road, park, and utility commitments are legally documented rather than informal assurances.",
    relatedLinks: [
      { label: "Ajmer Plots & Market Guide", href: "/locations/ajmer" },
      { label: "Kishangarh Plots & Logistics Belt", href: "/locations/kishangarh" },
    ],
  },
  {
    slug: "hidden-charges-edc-plc-maintenance-gst-open-plots",
    trendTopic: "Hidden charges on plots: EDC, PLC, club fees & GST on open land",
    question:
      "Beyond the basic per-square-yard rate, which township charges and taxes should buyers get in writing before booking a plot?",
    answer:
      "Buyers should request a line-by-line written cost sheet distinguishing the base land price from Preferential Location Charges (PLC) for corner or park-facing plots, External or Internal Development Charges (EDC/IDC), electricity infrastructure fees, society maintenance deposits, and legal drafting costs. Under Indian GST law, pure sale of developed residential land itself is outside GST, though ancillary maintenance services or separate construction contracts may attract applicable tax rules — verify how every component is billed. Getting all charges documented prior to token payment prevents last-minute surprises at registry.",
    relatedLinks: [
      { label: "Demystifying Land Pricing & Charges", href: "/insights/demystifying-land-pricing-additional-charges" },
      { label: "Explore Verified Townships", href: "/properties" },
    ],
  },
  {
    slug: "why-30-year-title-search-and-nec-mandatory-for-plots",
    trendTopic: "30-year Sub-Registrar title search & Non-Encumbrance Certificate (NEC)",
    question:
      "Why is a 30-year Sub-Registrar title search and Non-Encumbrance Certificate important even when buying a developer township plot?",
    answer:
      "Even in a newly launched township carrying municipal layout approval, any historical break in ownership — such as an unregistered family partition, missing co-heir consent, or earlier bank mortgage — can cloud marketable title years later when you resell or apply for a construction loan. A 30-year Sub-Registrar search combined with a certified Non-Encumbrance Certificate (NEC) verifies every recorded sale deed, gift deed, release deed, and loan satisfaction over three decades. Pairing the NEC with physical verification ensures clear, unencumbered possession from day one.",
    relatedLinks: [
      { label: "Site Visit & Verification Framework", href: "/insights/site-visit-inspection-framework" },
      { label: "Understanding Property Documents", href: "/insights/understanding-property-documentation" },
    ],
  },
  {
    slug: "panvel-and-navi-mumbai-cidco-naina-plot-checks",
    trendTopic: "Panvel & Navi Mumbai CIDCO / NAINA land-use and 7/12 extract checks",
    question:
      "What Maharashtra-specific records (7/12 extract, NA order, CIDCO/NAINA zone) matter before buying land in Panvel and Navi Mumbai?",
    answer:
      "In the Navi Mumbai and Panvel belt around the Navi Mumbai International Airport corridor, buyers must verify the computerized 7/12 extract (Satbara Utara) and Mutation Entry (Ferfar) on Maharashtra's Bhulekh portal alongside the Collector's Non-Agricultural (NA) conversion order. Equally critical is checking whether the parcel falls under CIDCO 12.5% Gaothan expansion rules, NAINA (Navi Mumbai Airport Influence Notified Area) development reservations, or coastal/forest buffer restrictions. Never book plots near airport corridors solely on proximity claims without checking zoning maps and MahaRERA registration.",
    relatedLinks: [
      { label: "Panvel Corridor Advisory", href: "/locations/panvel" },
      { label: "Navi Mumbai Market Overview", href: "/locations/navi-mumbai" },
    ],
  },
  {
    slug: "physical-plot-demarcation-and-post-registry-mutation-steps",
    trendTopic: "On-site physical demarcation & post-registry Dakhil Kharij mutation checklist",
    question:
      "What physical site checks and post-registry mutation steps protect a buyer immediately after completing a plot registry?",
    answer:
      "Before and immediately after Sub-Registrar sale deed execution, verify physical boundary pillars, corner dimensions, and road width with tape measurement against the sanctioned layout plan rather than relying on temporary chalk markings. Once the registered sale deed is collected, file promptly for official revenue Mutation (Dakhil Kharij / Namantran) in the tehsil or municipal authority ledger so your name replaces the seller in public ownership records. Erecting a boundary wall or name board and retaining copies of paid tax receipts safeguards long-term physical possession.",
    relatedLinks: [
      { label: "Site Visit Inspection Framework", href: "/insights/site-visit-inspection-framework" },
      { label: "Plot Buying Essential Guide", href: "/insights/essential-guide-plot-buying" },
    ],
  },
  {
    slug: "bhiwadi-industrial-corridor-uit-and-rera-checks",
    trendTopic: "Bhiwadi NCR UIT approvals, RIICO proximity & plot due diligence",
    question:
      "How should buyers evaluate Bhiwadi residential and commercial plot compliance near UIT and RIICO zones?",
    answer:
      "Positioned along the NCR-Alwar highway and DMIC influence corridor, Bhiwadi includes lands administered under BIDA (formerly UIT Bhiwadi) as well as RIICO industrial estates with strict usage classifications. Confirm whether a site carries converted residential/commercial patta and BIDA layout sanction rather than unapproved rural colony carving near highway frontage. Checking Rajasthan RERA records, actual approach-road legal width, and municipal water/sewage connectivity helps distinguish compliant long-term townships from speculative unserviced parcels.",
    relatedLinks: [
      { label: "Bhiwadi Location Insights", href: "/locations/bhiwadi" },
      { label: "Book Advisory Consultation", href: "/contact" },
    ],
  },
  {
    slug: "agreement-to-sell-and-booking-receipt-protection-clauses",
    trendTopic: "Essential buyer protection clauses in plot booking receipts & Agreement to Sell",
    question:
      "Which protective clauses should buyers insist on before signing a plot booking form or Agreement to Sell?",
    answer:
      "Insist that the booking receipt and Agreement to Sell state the exact Khasra or survey number, sanctioned plot number, measured plot area in both square yards and square feet, total agreed consideration, and full breakup of ancillary charges. Include a reasonable due-diligence window during which certified copies of the Section 90-A order, patta, approved map, and Non-Encumbrance Certificate must be provided, with a clearly documented refund mechanism if title defects surface. Avoid open-ended clauses allowing unilateral area reduction or indefinite possession delays without accountability.",
    relatedLinks: [
      { label: "Plot Buying Checklist", href: "/insights/essential-guide-plot-buying" },
      { label: "Talk to Our Legal Verification Team", href: "/contact" },
    ],
  },
  {
    slug: "female-co-owner-stamp-duty-concession-rules-rajasthan",
    trendTopic: "Rajasthan stamp duty concession for women buyers & joint registration rules",
    question:
      "How does the lower female stamp duty rate apply when registering a plot solely or jointly in Rajasthan?",
    answer:
      "In Rajasthan, standard base stamp duty on residential property conveyance is generally 5% when registered solely in a female buyer's name compared to 6% for male buyers, alongside surcharge/cess calculated on the duty amount and a 1% registration fee. If a plot is purchased jointly by spouses or co-owners with mixed gender ownership, stamp duty applicability can vary based on share structure and current state notifications. Always verify the active Rajasthan Inspector General of Registration (IGRS / e-Panjiyan) calculation rules with your registry advocate prior to paying e-challan fees.",
    relatedLinks: [
      { label: "JDA Scheme & Registry Cost Guide", href: "/insights/jda-new-plot-scheme-2026-bhojpur-manpura-tilawala" },
      { label: "Understanding Land Pricing", href: "/insights/demystifying-land-pricing-additional-charges" },
    ],
  },
  {
    slug: "layout-road-width-park-reserve-norms-jda-townships",
    trendTopic: "Minimum road widths, park allocation & utility space rules in JDA layouts",
    question:
      "Why do internal road widths, corner splays, and park facility areas matter in an approved plotted layout plan?",
    answer:
      "Under Rajasthan Township Policy and JDA development norms, approved layouts reserve mandatory percentages of land for public roads, green parks, sector connectivity, and community facilities so neighborhoods remain livable and legally compliant. Plots on wider 40-feet, 60-feet, or 80-feet roads also offer better sunlight, emergency vehicle access, parking convenience, and permissible Floor Area Ratio (FAR) or height permissions when you construct later. Comparing the ground road measurement directly with the authority-stamped map ensures no unauthorized encroachment has narrowed sector roads.",
    relatedLinks: [
      { label: "Section 90-A & Township Norms", href: "/insights/section-90a-land-conversion-rajasthan" },
      { label: "Site Visit Inspection Guide", href: "/insights/site-visit-inspection-framework" },
    ],
  },
  {
    slug: "risk-of-buying-unconverted-agricultural-plots-without-90a",
    trendTopic: "Legal risks of buying sub-divided agricultural land without 90-A or patta",
    question:
      "What are the practical and legal risks of purchasing a sub-divided residential plot carved on unconverted agricultural land?",
    answer:
      "Residential sub-divisions sold through notarized agreements or unregistered Stamp Paper on unconverted agricultural Khasras remain legally agricultural revenue parcels without sanctioned layout rights. Buyers face inability to obtain municipal building approvals, denial of domestic electricity/water meters, rejection of bank home or construction loans, and potential demolition or sealing notices from JDA or ADA enforcement wings. Paying slightly more upfront for a verified 90-A converted, authority-approved plot protects family capital and resale liquidity.",
    relatedLinks: [
      { label: "Section 90-A Conversion Guide", href: "/insights/section-90a-land-conversion-rajasthan" },
      { label: "Read Why Choose Ratiwal", href: "/why-choose-us" },
    ],
  },
  {
    slug: "comparing-verified-private-townships-vs-government-lottery-schemes",
    trendTopic: "Comparing JDA lottery plot schemes vs private RERA-approved townships",
    question:
      "How should buyers weigh a JDA plot lottery application against buying immediately in a private JDA-approved township?",
    answer:
      "A government lottery scheme such as JDA's proposed Bhojpur or Manpura Tilawala launches offers controlled reserve pricing, though actual allotment is entirely draw-dependent and development timelines follow authority rollout schedules. Private JDA- and RERA-approved townships let you inspect the exact road, park, plot number, direction facing, and surrounding neighborhood on the ground before committing capital, with immediate registry eligibility in completed blocks. Families planning near-term construction or choosing a specific micro-corridor often compare both routes based on timeline certainty and verified cost.",
    relatedLinks: [
      { label: "JDA New Plot Schemes 2026 Guide", href: "/insights/jda-new-plot-scheme-2026-bhojpur-manpura-tilawala" },
      { label: "Explore Verified Plots", href: "/properties" },
    ],
  },
];
