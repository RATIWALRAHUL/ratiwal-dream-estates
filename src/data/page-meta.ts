/**
 * <title> and meta description of every page in the sitemap, by path. getMetadata() uses these exactly as written, for
 * Open Graph and Twitter too, so a title that needs the brand must contain it. A page that is not listed here falls back
 * to the text its own page file builds. Sizes and project counts here are typed by hand: update them when listings change.
 */
export const PAGE_META: Record<string, { title: string; description: string }> = {
  "/locations/jaipur": {
    title: "Plots in Jaipur for Sale | JDA Approved Projects & Areas",
    description: "Compare plots in Vatika, Chaksu and Sikar Road, Jaipur. See sizes, RERA numbers and which projects are JDA approved, then book a site visit.",
  },
  "/": {
    title: "Real Estate Consultant in Jaipur | Ratiwal Dream Estates",
    description: "Ratiwal Dream Estates helps you buy plots in Jaipur, Ajmer, Kishangarh and Dholera, with document checks and accompanied site visits.",
  },
  "/properties/riyasat-paradise-ii": {
    title: "Riyasat Paradise 2 (II), Vatika Jaipur | JDA Approved Plots",
    description: "Riyasat Paradise II in Vatika, near Tonk Road, Jaipur. JDA approved, RERA registered plots from 100 to 250 Sq Yd. Ask for price and layout.",
  },
  "/properties/neelkanth-nagar": {
    title: "Neelkanth Nagar Chaksu, Jaipur | Plots 100 to 250 Sq Yd",
    description: "Neelkanth Nagar on Chaksu-Phagi road, Jaipur. RERA registered residential plots from 100 to 250 Sq Yd. Ask for today's rate and a site visit.",
  },
  "/properties/riyasat-heritage-extension": {
    title: "Riyasat Heritage Extension, Jaipur | JDA Approved Plots",
    description: "Riyasat Heritage Extension at Salagrampura-Dahar, Chaksu, Jaipur. JDA approved, RERA registered plots from 100 to 431.5 Sq Yd. Ask for price.",
  },
  "/properties/bhumija-green-block-a": {
    title: "Bhumija Green Block A, Sikar Road Jaipur | JDA Plots",
    description: "Bhumija Green Block A at Nindar, Sikar Road, Jaipur. JDA approved, RERA registered plots from 100 to 286.2 Sq Yd. Ask for price and layout.",
  },
  "/locations/dholera": {
    title: "Plots in Dholera, Gujarat | Projects & Location Guide",
    description: "Looking at plots in Dholera? See the Activation Area, expressway and airport status, our listed project in Pipli, and what to check before you book.",
  },
  "/locations/ajmer": {
    title: "Plots in Ajmer for Sale | RERA Registered Projects",
    description: "Plots in Ajmer at Gagwana and Chandiyawas from 88 to 200 Sq Yd. Compare RERA numbers, completion dates and residential or commercial options.",
  },
  "/insights/types-of-jda-patta-jaipur-verification": {
    title: "JDA Patta Check Online: Types, Verification & Registry",
    description: "How to check a JDA patta online in Jaipur, the types of patta, society patta vs JDA patta, freehold vs leasehold, registry and camp updates.",
  },
  "/insights/jda-new-plot-scheme-2026-bhojpur-manpura-tilawala": {
    title: "JDA New Scheme 2026 Jaipur: Bhojpur & Manpura Plots",
    description: "JDA new scheme in Jaipur: proposed rates and plot counts reported for Bhojpur and Manpura Tilawala, how to apply, and what to check first.",
  },
  "/insights/demystifying-land-pricing-additional-charges": {
    title: "PLC Charges in Real Estate: Meaning & Other Plot Costs",
    description: "What PLC charges mean when you buy a plot, plus development charges, stamp duty and registration fees that add to the base price per Sq Yd.",
  },
  "/insights/essential-guide-plot-buying": {
    title: "Things to Check Before Buying a Plot in India: Checklist",
    description: "A step by step checklist before you buy a plot: land use, approved layout, RERA, 30-year title search and boundary checks on site.",
  },
  "/insights/understanding-property-documentation": {
    title: "Documents to Check Before Buying a Plot in Rajasthan",
    description: "Which papers to check before buying a plot: Jamabandi, Khasra map, sale deed, 90A order and mutation, and how registry differs from mutation.",
  },
  "/insights/rera-fundamentals-for-plot-buyers": {
    title: "RERA for Plots: When It Applies & How to Check a Project",
    description: "Is RERA required for plots? See when registration applies, how the 70% escrow rule protects buyers, and how to check a project on the portal.",
  },
  "/insights/dholera-plots-2026-buyer-checklist": {
    title: "Is It Safe to Invest in Dholera? Risks & Plot Checklist",
    description: "Is Dholera safe to invest in? What is built, what is still coming, the risk of plots outside the SIR, and 7 checks before you book a plot.",
  },
  "/properties/one-kishangarh": {
    title: "One Kishangarh | Shops & Offices for Sale in Madanganj",
    description: "One Kishangarh in Madanganj: shops from 150 to 500 Sq Ft and offices from 350 to 750 Sq Ft. RERA registered, under construction. Ask for price.",
  },
  "/properties/happy-business-park": {
    title: "Happy Business Park Ajmer | Commercial Plots in Gagwana",
    description: "Happy Business Park, Gagwana, Ajmer: RERA registered commercial plots from 106 to 200 Sq Yd on the Jaipur-Ajmer highway. Ask for price.",
  },
  "/properties/vrindavan-viihaar": {
    title: "Vrindavan Viihaar (Vihar) Ajmer | Plots in Gagwana",
    description: "Vrindavan Viihaar on Khoda Ganesh Road, Gagwana, Ajmer. RERA registered residential plots from 100 to 200 Sq Yd. Ask for price and layout.",
  },
  "/properties/balaji-puram": {
    title: "Balaji Puram Ajmer | Plots in Chandiyawas from 88 Sq Yd",
    description: "Balaji Puram township in Chandiyawas, Ajmer, spread over 25.8 acres. RERA registered plots from 88 to 200 Sq Yd. Ask for price and layout.",
  },
  "/properties/aero-crystal": {
    title: "Aero Crystal Kishangarh | Plots Near Kishangarh Airport",
    description: "Aero Crystal in Kishangarh B, near Kishangarh Airport. 77 RERA registered plots from 100 to 200 Sq Yd, listed as completed on RERA.",
  },
  "/locations/kishangarh": {
    title: "Plots & Shops in Kishangarh, Ajmer | RERA Registered",
    description: "Plots near Kishangarh Airport and shops in Madanganj. Compare sizes, RERA numbers and completion status of our Kishangarh projects.",
  },
  "/properties/happy-greenova-city": {
    title: "Happy Greenova City Dholera | Plots in Pipli, Gujarat",
    description: "Happy Greenova City by Happy Group at Pipli, Dholera, Gujarat. Residential plots from 100 to 271.92 Sq Yd. Ask for approved layout and price.",
  },
  "/properties": {
    title: "Plots for Sale in Rajasthan & Dholera | Sizes & RERA Details",
    description: "Browse 10 projects in Jaipur, Ajmer, Kishangarh and Dholera. Compare residential and commercial plots by size, approval and RERA status.",
  },
  "/locations": {
    title: "Where to Buy a Plot: Jaipur, Ajmer, Kishangarh & Dholera",
    description: "Not sure where to buy a plot? Compare Jaipur, Ajmer, Kishangarh and Dholera by areas, roads, approving authority and current projects.",
  },
  "/investment": {
    title: "Land Investment in Jaipur: Areas, Risks & Title Checks",
    description: "Thinking of land investment in Jaipur? Compare Ring Road and Ajmer Road, know the risks, and see which title and approval papers to check.",
  },
  "/contact": {
    title: "Property Dealer Near Mansarovar, Jaipur | Contact Ratiwal",
    description: "Visit our office near Mansarovar Metro Station, Badarwas, Jaipur, open 10 AM to 7 PM daily. Call or WhatsApp us to book a site visit.",
  },
  "/insights/plot-loan-jda-approved-plots": {
    title: "Plot Loan on JDA Approved Plots: Limit, Papers & Rules",
    description: "Plot loan on a JDA approved plot: how much banks lend, the 3 to 4 year build deadline, papers needed, and why an unapproved colony gets refused.",
  },
  "/insights/evaluating-corridor-infrastructure-claims": {
    title: "Upcoming Infrastructure Projects: How to Verify Claims",
    description: "Before you pay extra for a plot near a new road or airport, learn the 4 project stages and how to check gazettes, tenders and NHAI status.",
  },
  "/insights/site-visit-inspection-framework": {
    title: "Plot Site Visit Checklist: Road, Drainage & Boundary",
    description: "Use this plot site visit checklist to measure the approach road, check drainage and soil level, find boundary pegs and spot power lines.",
  },
  "/insights": {
    title: "Plot Buying Guides: JDA, RERA, 90A, Loans & Dholera",
    description: "Free plot buying guides for Jaipur, Ajmer and Dholera: JDA patta, 90A conversion, RERA checks, plot loans, PLC charges and site visits.",
  },
  "/faq": {
    title: "Plot Buying FAQ: JDA Approval, 90A, RERA & Stamp Duty",
    description: "Is 90A the same as JDA approval? What are DLC rate and stamp duty? Clear answers for people buying plots in Jaipur, Ajmer and Dholera.",
  },
  "/locations/panvel": {
    title: "Plots in Panvel: Buyer's Guide to NAINA & CIDCO Areas",
    description: "A buyer's guide to plots in Panvel: NAINA node, expressway side, distances, and the CIDCO and MahaRERA checks to make before you pay.",
  },
  "/locations/navi-mumbai": {
    title: "Plots in Navi Mumbai: Buyer's Guide Near the Airport",
    description: "A buyer's guide to plots in Navi Mumbai: areas near the airport and Atal Setu, distances, approvals and the papers to check before you buy.",
  },
  "/locations/bhiwadi": {
    title: "Plots in Bhiwadi, Rajasthan: Buyer's Guide & Areas",
    description: "A buyer's guide to plots in Bhiwadi, Rajasthan: Alwar Bypass and industrial areas, road links, and the UIT and RIICO papers to check.",
  },
  "/about": {
    title: "About Ratiwal Dream Estates | Property Advisor in Jaipur",
    description: "Meet Ratiwal Dream Estates and founder Suresh Ratiwal, a property advisory in Jaipur. See how we check land papers before you buy a plot.",
  },
  "/testimonials/remote-nri-due-diligence-panvel-naina-node": {
    title: "NRI Buying a Plot in India: Panvel NAINA Case Study",
    description: "How a Dubai based NRI bought a plot in Panvel NAINA without travelling: title search, NA order, power of attorney and registry steps.",
  },
  "/testimonials/commercial-logistics-land-banking-jaipur-ring-road": {
    title: "Commercial Land on Jaipur Ring Road: Buyer Case Study",
    description: "Case study: how a logistics buyer compared seven parcels on Jaipur Ring Road, checking JDA zoning, power supply and heavy vehicle access.",
  },
  "/testimonials/clarity-in-jda-patta-and-plot-shortlisting-jaipur": {
    title: "Buying a Plot on Ajmer Road, Jaipur: JDA & 90A Case Study",
    description: "How first-time buyers chose a plot on Ajmer Road, Jaipur: checking 90A conversion, JDA layout and road width before registry.",
  },
  "/testimonials/scenic-retreat-villa-plot-ajmer-pushkar": {
    title: "Buying a Plot Near Pushkar, Ajmer: Villa Case Study",
    description: "How a family bought a villa plot on the Pushkar Bypass, Ajmer, after checking the ADA plan, forest boundary and Jamabandi records.",
  },
  "/testimonials": {
    title: "Ratiwal Dream Estates Client Stories & Case Studies",
    description: "Read how buyers chose and checked plots in Jaipur, Ajmer and Panvel with Ratiwal Dream Estates: papers, site visits and registry steps.",
  },
  "/why-choose-us": {
    title: "Why Choose Ratiwal Dream Estates | Plot Checks in Jaipur",
    description: "See how Ratiwal Dream Estates reviews ownership papers, 90A orders, approvals, RERA status and site access before you decide on a plot.",
  },
  "/insights/section-90a-land-conversion-rajasthan": {
    title: "90A Land Conversion Rules in Rajasthan 2026: Buyer's Guide",
    description: "90A land conversion rules in Rajasthan from 12 November 2026: who can apply, Form-A, timeline, charges, and how 90A differs from 90B.",
  },
  "/privacy-policy": {
    title: "Privacy Policy | Ratiwal Dream Estates",
    description: "How Ratiwal Dream Estates collects, uses and protects your details when you send a property enquiry by form, phone or WhatsApp.",
  },
  "/terms-of-service": {
    title: "Terms of Service | Ratiwal Dream Estates",
    description: "Terms for using the Ratiwal Dream Estates website, including property enquiries, consultations and site tools.",
  },
  "/disclaimer": {
    title: "RERA & Legal Disclaimer | Ratiwal Dream Estates",
    description: "RERA and legal disclaimer for Ratiwal Dream Estates listings: pricing, approvals, title checks and what buyers should confirm themselves.",
  },
};
