import { InsightArticle } from "../types/insight";
import { getWhatsAppNumber, generateWhatsAppUrl } from "@/lib/whatsapp";

const whatsapp90aUrl = `https://wa.me/${getWhatsAppNumber()}?text=${encodeURIComponent("Hello Ratiwal Dream Estates, I would like my plot's 90-A documents checked.").replace(/'/g, "%27")}`;
const whatsappDholeraUrl = generateWhatsAppUrl({ type: "location", locationName: "Dholera" });
const whatsappJaipurUrl = generateWhatsAppUrl({ type: "location", locationName: "Jaipur" });

export const insights: InsightArticle[] = [
  {
    slug: "essential-guide-plot-buying",
    title: "The Comprehensive Land & Plot Buying Due Diligence Guide",
    metaTitle: "Plot Buying Due Diligence Guide",
    metaDescription: "Step-by-step due diligence for buying plotted land: check statutory sanctions, understand conversion orders and avoid unapproved agricultural layouts.",
    excerpt:
      "A step-by-step masterplan for evaluating freehold plotted land, verifying statutory development sanctions, understanding conversion orders, and avoiding unapproved agricultural layouts.",
    category: "Property Buying Guides",
    tags: ["Plot Buying", "Due Diligence", "JDA", "RERA", "Land Title"],
    author: {
      name: "Ratiwal Dream Estates Editorial Team",
      role: "Land Advisory & Due Diligence Desk",
      bio: "Senior research analysts and statutory planning specialists focusing on plotted land corridors across Rajasthan and Maharashtra.",
    },
    heroImage: "/images/locations/jaipur.jpg",
    publishedAt: "2026-08-01",
    updatedAt: "2026-08-18",
    lastReviewedAt: "2026-08-18",
    reviewStatus: "approved",
    featured: true,
    readingTimeMinutes: 7,
    relatedLocationSlugs: ["jaipur", "ajmer", "navi-mumbai"],
    relatedArticleSlugs: [
      "understanding-property-documentation",
      "rera-fundamentals-for-plot-buyers",
      "section-90a-land-conversion-rajasthan",
      "types-of-jda-patta-jaipur-verification",
    ],
    downloadableResourceSlugs: ["plot-buying-due-diligence-checklist", "site-visit-inspection-framework"],
    keyTakeaways: [
      "Avoid buying unapproved agricultural plots on informal notarized agreements without checking conversion status.",
      "Always demand the statutory Section 90A / Non-Agricultural conversion order issued by the competent planning authority (JDA, ADA, CIDCO, or Collector).",
      "Verify the 30-year title chain through a certified Sub-Registrar Search Report and Non-Encumbrance Certificate (NEC).",
      "Conduct an on-ground physical total station survey to verify sector road widths (60ft / 40ft) and boundary coordinates against the sanctioned layout map.",
    ],
    sections: [
      {
        id: "understanding-land-classifications",
        heading: "1. What Do Land Classifications Mean When Buying a Plot?",
        paragraphs: [
          "Land in India is broadly classed as Agricultural (Khatedari), Non-Agricultural (NA), Commercial or Institutional. Buying agricultural land for residential use without statutory conversion is illegal and risks eviction. In Rajasthan, the land must first be converted under Section 90A and approved by the planning authority, such as the Jaipur Development Authority.",
          "In Indian real estate, land is broadly categorized into Agricultural (Khatedari), Non-Agricultural (NA), Commercial, and Institutional parcels. Acquiring agricultural land for residential self-construction without statutory conversion is illegal and creates high eviction risk.",
          "Under state revenue laws (such as Section 90A of the Rajasthan Land Revenue Act), agricultural land must be formally surrendered to the planning authority (e.g., Jaipur Development Authority) and regularized with a formal land use conversion order before [residential plots in Jaipur](/locations/jaipur) can be demarcated and registered.",
        ],
        callout: {
          type: "important",
          title: "The Unapproved Society Trap",
          text: "Private developers frequently sell plots on raw agricultural land promising 'future JDA approval.' Without a sanctioned 90A order, buyers receive no building permission, no municipal water connection, and no legal registry.",
        },
      },
      {
        id: "statutory-sanctions-and-layout-approvals",
        heading: "2. How Do You Verify Statutory Sanctions & Layout Maps?",
        paragraphs: [
          "Ask for the Scheme Approval Order and the Approved Layout Plan from the competent municipal or regional development authority. Then check on the authority's official portal that the scheme name, Khasra numbers and total developer land acreage match the sanctioned masterplan map exactly, before paying any token amount.",
          "A legitimate plotted development requires a Scheme Approval Order and an Approved Layout Plan from the competent municipal or regional development authority.",
          "Check the official authority portal to confirm that the scheme name, Khasra numbers, and total developer land acreage precisely match the sanctioned masterplan map.",
        ],
        checklist: [
          "Statutory Authority Layout Sanction Order (e.g., JDA / ADA / CIDCO)",
          "Approved Layout Map showing 60ft/40ft road widths, park reservations, and utility zones",
          "MahaRERA / RajRERA project registration number and quarterly progress filing",
          "Official revenue extract matching Khasra/Survey numbers across the conversion order and layout map",
        ],
      },
      {
        id: "revenue-chain-and-search-report",
        heading: "3. What Does a 30-Year Title & Encumbrance Audit Cover?",
        paragraphs: [
          "It means establishing an unbroken chain of ownership for at least 30 years, confirming that prior transfers, inheritances and partitions were lawful and undisputed. An independent property advocate then examines Sub-Registrar records to issue a Non-Encumbrance Certificate (NEC), showing the property is not pledged to a bank or under a court injunction.",
          "Title due diligence requires establishing an unbroken chain of ownership spanning at least 30 years. This confirms that all prior transfers, inheritances, and partitions were lawfully executed without pending dispute.",
          "An independent property advocate should examine the Sub-Registrar records to issue a formal Non-Encumbrance Certificate (NEC), ensuring the property is not pledged against bank mortgages or court injunctions.",
        ],
      },
      {
        id: "physical-inspection-and-demarcation",
        heading: "4. How Should You Check Demarcation & Infrastructure on Site?",
        paragraphs: [
          "Validate the paper approvals on the ground. Confirm that the plot boundaries match the Total Station coordinate survey, and check that paved sector roads, underground electrical cabling conduits, water drainage pipelines and boundary walls are either under active construction or already operational.",
          "Paper approvals must be validated on the ground. During your physical site inspection, verify that the plot boundaries match the exact Total Station coordinate survey, as practiced across verified townships like [Neelkanth Nagar](/properties/neelkanth-nagar).",
          "Ensure that basic infrastructure—such as paved sector roads, underground electrical cabling conduits, water drainage pipelines, and boundary walls—is actively under construction or operational.",
        ],
      },
    ],
    sources: [
      {
        title: "Section 90A Guidelines and Regularization Rules",
        publisher: "Jaipur Development Authority (JDA)",
        url: "https://urban.rajasthan.gov.in/content/raj/udh/jda-jaipur/en/home.html",
        accessedAt: "2026-08-15",
      },
      {
        title: "Real Estate (Regulation and Development) Act, 2016 Guidelines",
        publisher: "Ministry of Housing and Urban Affairs (MoHUA)",
        url: "https://mohua.gov.in",
        accessedAt: "2026-08-15",
      },
    ],
  },
  {
    slug: "understanding-property-documentation",
    title: "Understanding Land Titles, 90A Sanctions & Revenue Extracts",
    metaTitle: "Land Titles, 90A & Revenue Extracts",
    metaDescription: "A legal guide to Jamabandi, Khasra Milan maps, 7/12 extracts, title deeds and mutation, explained for plot buyers in Rajasthan and Maharashtra.",
    excerpt:
      "A comprehensive legal guide decoding Jamabandi (Parcha Khatauni), Khasra Milan maps, 7/12 extracts, title deeds, and municipal mutation protocols across Rajasthan and Maharashtra.",
    category: "Legal & Documentation",
    tags: ["Land Titles", "Jamabandi", "7/12 Extract", "Revenue Records", "Mutation"],
    author: {
      name: "Ratiwal Dream Estates Editorial Team",
      role: "Legal & Revenue Analysis Desk",
      bio: "Statutory land research team documenting property revenue frameworks and documentation standards.",
    },
    heroImage: "/images/about/office-consultation.jpg",
    publishedAt: "2026-08-05",
    updatedAt: "2026-08-18",
    lastReviewedAt: "2026-08-18",
    reviewStatus: "approved",
    featured: false,
    readingTimeMinutes: 8,
    relatedLocationSlugs: ["jaipur", "navi-mumbai", "panvel"],
    relatedArticleSlugs: [
      "essential-guide-plot-buying",
      "rera-fundamentals-for-plot-buyers",
      "section-90a-land-conversion-rajasthan",
      "types-of-jda-patta-jaipur-verification",
    ],
    downloadableResourceSlugs: ["property-document-request-sheet", "plot-buying-due-diligence-checklist"],
    keyTakeaways: [
      "A Registered Sale Deed proves transfer of ownership, but only a Revenue Mutation (Dakhil Kharij / Ferfar) updates the government land ledger.",
      "In Rajasthan, Jamabandi (Parcha Khatauni) and Khasra Girdawari confirm agricultural Khatedari status and land classification.",
      "In Maharashtra, the 7/12 Extract (Saat Baara) and 8A Extract detail land area, cultivator rights, and existing bank encumbrances.",
      "Always inspect the original Title Deed chain before releasing token deposits.",
    ],
    sections: [
      {
        id: "core-revenue-records",
        heading: "1. Which Revenue Records Matter in Rajasthan and Maharashtra?",
        paragraphs: [
          "In Rajasthan, land rights are recorded under the Rajasthan Tenancy Act, while in Maharashtra the Maharashtra Land Revenue Code (MLRC) governs ownership. The regional revenue terminology and record systems differ, so learn which terms apply to your state before you evaluate a land transaction; the table below compares them.",
          "Understanding regional revenue terminology is vital when evaluating land transactions. In Rajasthan, land rights are recorded under the Rajasthan Tenancy Act, while in Maharashtra, the Maharashtra Land Revenue Code (MLRC) governs ownership.",
        ],
        table: {
          headers: ["Document Name", "Jurisdiction", "Primary Purpose", "Issuing Authority"],
          rows: [
            ["Jamabandi (Parcha Khatauni)", "Rajasthan", "Record of Rights (RoR) detailing Khatedar names & share", "Revenue Department / Tehsil"],
            ["Khasra Girdawari", "Rajasthan", "Bi-annual agricultural crop inspection & possession record", "Patwari"],
            ["7/12 Extract (Saat Baara)", "Maharashtra", "Land ownership, survey numbers, and bank liabilities", "Revenue Department / Talathi"],
            ["Section 90A Sanction Order", "Rajasthan", "Conversion of agricultural land to non-agricultural residential use", "JDA / ADA / Collector"],
            ["Non-Agricultural (NA) Order", "Maharashtra", "Formal Collector permission for non-agricultural development", "District Collector / CIDCO"],
          ],
          caption: "Primary statutory revenue documents across Rajasthan and Maharashtra",
        },
      },
      {
        id: "mutation-dakhil-kharij",
        heading: "2. What Is the Difference Between Registration and Mutation?",
        paragraphs: [
          "Registering a Sale Deed at the Sub-Registrar office transfers title between buyer and seller. Mutation, called Dakhil Kharij in Rajasthan and Ferfar or Namantar in Maharashtra, is the later administrative step of recording the new owner's name in the government revenue land ledger. Registration alone does not complete the purchase process.",
          "Many buyers assume that registering a Sale Deed at the Sub-Registrar office completes the purchase process. This is a common and costly misconception.",
          "Registration transfers title between the buyer and seller. Mutation (known as Dakhil Kharij in Rajasthan and Ferfar/Namantar in Maharashtra) is the subsequent administrative process of recording the new owner's name in the government revenue land ledger.",
        ],
        callout: {
          type: "warning",
          title: "Mutation Timelines",
          text: "Always track your mutation application following registration. Until mutation is certified in the revenue ledger, property tax bills and municipal utility connections cannot be transferred to your name.",
        },
      },
      {
        id: "encumbrance-and-title-search",
        heading: "3. How Is a 30-Year Title Search Conducted?",
        paragraphs: [
          "A title search audits conveyance, partition, gift and release deeds registered against the property's Khasra or Survey Number for at least 30 continuous years. It confirms that no co-owners, legal heirs or financial institutions hold undisclosed claims or mortgages over the land, and it is standard due diligence before any purchase.",
          "A title search involves auditing past conveyance deeds, partition deeds, gift deeds, and release deeds registered against the property's Khasra or Survey Number for at least 30 continuous years, standard due diligence applied across our [Jaipur corridor properties](/locations/jaipur) including [Riyasat Paradise II](/properties/riyasat-paradise-ii).",
          "This search confirms that no co-owners, legal heirs, or financial institutions hold undisclosed claims or mortgages over the land.",
        ],
      },
    ],
    sources: [
      {
        title: "Apna Khata — Land Records Portal",
        publisher: "Government of Rajasthan Revenue Department",
        url: "https://apnakhata.rajasthan.gov.in",
        accessedAt: "2026-08-16",
      },
      {
        title: "Mahabhulekh — Maharashtra Land Records Portal",
        publisher: "Government of Maharashtra Revenue Department",
        url: "https://mahabhumi.gov.in",
        accessedAt: "2026-08-16",
      },
    ],
  },
  {
    slug: "rera-fundamentals-for-plot-buyers",
    title: "RERA Compliance & Buyer Safeguards for Plotted Townships",
    metaTitle: "RERA Safeguards for Plot Buyers",
    metaDescription: "How the RERA Act protects plot buyers: escrow account rules, layout disclosure requirements and project completion timelines, explained simply.",
    excerpt:
      "How the Real Estate (Regulation and Development) Act protects plot buyers: escrow account rules, layout disclosure mandates, and statutory project completion timelines.",
    category: "RERA Education",
    tags: ["RERA", "Buyer Protection", "Escrow", "Plotted Townships", "MahaRERA"],
    author: {
      name: "Ratiwal Dream Estates Editorial Team",
      role: "Compliance & Regulatory Desk",
      bio: "Specialists in real-estate statutory frameworks and developer compliance audits.",
    },
    heroImage: "/images/about/township-development.jpg",
    publishedAt: "2026-08-08",
    updatedAt: "2026-08-18",
    lastReviewedAt: "2026-08-18",
    reviewStatus: "approved",
    featured: false,
    readingTimeMinutes: 6,
    relatedLocationSlugs: ["jaipur", "navi-mumbai"],
    relatedArticleSlugs: ["essential-guide-plot-buying", "understanding-property-documentation"],
    downloadableResourceSlugs: ["property-document-request-sheet"],
    keyTakeaways: [
      "Plotted developments exceeding 500 sq. meters or 8 plots must be registered with RERA prior to any public advertising or token collection.",
      "Developers must deposit 70% of buyer funds into a dedicated scheduled bank escrow account utilized exclusively for land and construction expenses.",
      "Developers cannot unilaterally alter sanctioned layout plans or road widths without the written consent of two-thirds of alloted buyers.",
      "Check RERA quarterly compliance filings to verify actual on-ground infrastructure progress before committing funds.",
    ],
    sections: [
      {
        id: "when-rera-applies-to-plots",
        heading: "1. When Does RERA Apply to Plotted Developments?",
        paragraphs: [
          "Under Section 3 of the Real Estate (Regulation and Development) Act, 2016, a plotted development must be registered with the State RERA Authority if the land exceeds 500 square meters or the number of plots exceeds eight. Promoters cannot advertise, book or sell plots without a valid RERA Registration Certificate.",
          "Under Section 3 of the Real Estate (Regulation and Development) Act, 2016, all commercial and residential plotted developments where the area of land proposed to be developed exceeds 500 square meters or where the number of plots exceeds eight must be registered with the State RERA Authority.",
          "Promoters are legally prohibited from advertising, marketing, booking, selling, or offering plots for sale without securing a valid RERA Registration Certificate.",
        ],
      },
      {
        id: "70-percent-escrow-rule",
        heading: "2. What Is the 70% RERA Escrow Account Safeguard?",
        paragraphs: [
          "Section 4(2)(l)(D) of the RERA Act requires 70% of the amounts realized from allottees to be deposited in a separate bank account. Withdrawals must be certified by an engineer, an architect and a chartered accountant in practice, and must be in proportion to the percentage of project completion.",
          "One of RERA's most powerful protections is Section 4(2)(l)(D), which mandates that 70% of the amounts realized for the real estate project from allottees must be deposited in a separate bank account.",
          "Withdrawals from this account are strictly regulated: they must be certified by an engineer, an architect, and a chartered accountant in practice, confirming that the withdrawal is in direct proportion to the percentage of project completion.",
        ],
      },
      {
        id: "quarterly-compliance-audit",
        heading: "3. How Do You Check a Project on the RERA Portal?",
        paragraphs: [
          "Before issuing any cheque, open the official state RERA portal, such as [rera.rajasthan.gov.in](https://rera.rajasthan.gov.in) or [maharera.maharashtra.gov.in](https://maharera.maharashtra.gov.in), and enter the project registration number. Then compare the sanctioned layout plan, the encumbrance certificate and the quarterly progress reports uploaded there with the sales brochure.",
          "Before issuing any cheque, visit the official state RERA portal (e.g., rera.rajasthan.gov.in or maharera.maharashtra.gov.in) and enter the project registration number, a transparency standard maintained across verified projects like [Vrindavan Viihaar](/properties/vrindavan-viihaar) in the [Ajmer corridor](/locations/ajmer).",
        ],
        checklist: [
          "Verify the Sanctioned Layout Plan uploaded on the RERA portal matches the sales brochure",
          "Check the Encumbrance Certificate uploaded by the promoter's legal advocate",
          "Review the quarterly progress reports (QPR) detailing road work, electrical cabling, and drainage installation",
          "Confirm the declared Project Completion End Date",
        ],
      },
    ],
    sources: [
      {
        title: "Rajasthan Real Estate Regulatory Authority (RajRERA)",
        publisher: "RajRERA Official Portal",
        url: "https://rera.rajasthan.gov.in",
        accessedAt: "2026-08-16",
      },
      {
        title: "Maharashtra Real Estate Regulatory Authority (MahaRERA)",
        publisher: "MahaRERA Official Portal",
        url: "https://maharera.maharashtra.gov.in",
        accessedAt: "2026-08-16",
      },
    ],
  },
  {
    slug: "site-visit-inspection-framework",
    howTo: true,
    title: "The On-Ground Plot & Land Inspection Protocol",
    metaTitle: "Plot Site Visit Inspection Protocol",
    metaDescription: "A practical protocol for inspecting a plot on site: access roads, natural drainage, boundary pegs and power line setbacks, before you commit.",
    excerpt:
      "A practical engineering and legal protocol for evaluating physical access roads, natural drainage gradients, total station boundary pegs, and power line setbacks.",
    category: "Site Visit & Evaluation",
    tags: ["Site Visit", "Inspection", "Survey", "Boundary Demarcation", "Infrastructure"],
    author: {
      name: "Ratiwal Dream Estates Editorial Team",
      role: "Technical Survey & Field Inspection Desk",
      bio: "Civil engineers and site inspectors documenting physical verification frameworks.",
    },
    heroImage: "/images/about/township-development.jpg",
    publishedAt: "2026-08-10",
    updatedAt: "2026-08-18",
    lastReviewedAt: "2026-08-18",
    reviewStatus: "approved",
    featured: false,
    readingTimeMinutes: 6,
    relatedLocationSlugs: ["jaipur", "ajmer", "panvel"],
    relatedArticleSlugs: ["essential-guide-plot-buying", "evaluating-corridor-infrastructure-claims"],
    downloadableResourceSlugs: ["site-visit-inspection-framework"],
    keyTakeaways: [
      "Physically measure approach and sector road widths with a measuring tape; do not rely on developer renderings.",
      "Check the natural slope and rainwater drainage runoff to ensure the plot is not located in a low-lying waterlogged depression.",
      "Confirm high-tension (HT) electrical lines maintain statutory clearance buffers as mandated by Central Electricity Authority guidelines.",
      "Verify that boundary pegs are established using Total Station digital coordinate instruments.",
    ],
    sections: [
      {
        id: "road-width-and-right-of-way",
        heading: "1. How Do You Measure Approach Roads & the Public Right-of-Way?",
        paragraphs: [
          "An approved plan may show 60ft or 80ft sector roads, but early on the motorable asphalt may be only 20ft, with the remaining right-of-way unacquired or encroached. Measure the full approach corridor from the main highway to the entrance gateway, and confirm that heavy construction vehicles and municipal fire tenders can reach the plot.",
          "An approved township plan often shows wide 60ft or 80ft sector roads. However, during initial phases, the actual motorable asphalt width may only be 20ft, with the remaining right-of-way unacquired or encroached.",
          "During your site visit, measure the full dedicated approach corridor from the main highway to the entrance gateway. Ensure that heavy construction vehicles and municipal fire tenders can safely access the plot.",
        ],
      },
      {
        id: "topography-and-drainage",
        heading: "2. How Do You Evaluate Elevation, Soil & Storm Water Runoff?",
        paragraphs: [
          "Compare the plot's ground level with the central road: a plot well below it needs substantial soil filling to avoid monsoon water logging. Also look for seasonal streams (nallahs), because building bye-laws mandate strict non-construction buffer distances, typically 15 to 30 meters, from notified water bodies.",
          "Inspect the natural ground elevation relative to the central asphalt road. A plot situated significantly lower than the road level requires substantial soil filling costs to prevent monsoon water logging.",
          "Look for natural seasonal streams (nallahs) or water channels. Statutory building bye-laws mandate strict non-construction buffer distances (typically 15 to 30 meters) from notified water bodies.",
        ],
      },
      {
        id: "utility-cabling-and-infrastructure",
        heading: "3. What Underground Utilities & Transformers Should You Check?",
        paragraphs: [
          "Premium townships install underground electricity cables, water supply pipelines and optical fiber conduits. During your visit, inspect the utility junction boxes, transformer locations and the underground sewage treatment plant (STP). These are key infrastructure benchmarks that show whether a township is genuinely developed or only marketed that way.",
          "Modern premium townships install underground electricity cables, water supply pipelines, and optical fiber conduits. Inspect utility junction boxes, transformer locations, and dedicated underground sewage treatment plants (STP), key infrastructure benchmarks featured in [Aero Crystal](/properties/aero-crystal) within the [Kishangarh growth corridor](/locations/kishangarh).",
        ],
      },
    ],
    sources: [
      {
        title: "Central Electricity Authority (Safety Requirements for Overhead Power Lines) Regulations",
        publisher: "Central Electricity Authority (CEA)",
        url: "https://cea.nic.in",
        accessedAt: "2026-08-16",
      },
    ],
  },
  {
    slug: "evaluating-corridor-infrastructure-claims",
    title: "Auditing Masterplan & Infrastructure Claims in Growth Corridors",
    metaTitle: "Verify Infrastructure Claims",
    metaDescription: "How to tell approved, funded infrastructure from speculative announcements along the Delhi-Mumbai Expressway, ring roads and airport corridors.",
    excerpt:
      "How to distinguish approved, funded infrastructure projects from speculative developer announcements across the Delhi-Mumbai Expressway, Ring Roads, and Airport nodes.",
    category: "Market Intelligence",
    tags: ["Infrastructure", "Masterplans", "Corridors", "Expressways", "NMIA"],
    author: {
      name: "Ratiwal Dream Estates Editorial Team",
      role: "Geospatial & Corridor Analysis Desk",
      bio: "Urban planning analysts auditing state infrastructure masterplans and transportation corridors.",
    },
    heroImage: "/images/locations/panvel.jpg",
    publishedAt: "2026-08-12",
    updatedAt: "2026-08-18",
    lastReviewedAt: "2026-08-18",
    reviewStatus: "approved",
    featured: false,
    readingTimeMinutes: 7,
    relatedLocationSlugs: ["jaipur", "navi-mumbai", "panvel", "bhiwadi"],
    relatedArticleSlugs: ["essential-guide-plot-buying", "demystifying-land-pricing-additional-charges"],
    keyTakeaways: [
      "Differentiate between 'Approved / Under Construction' infrastructure and 'Proposed / Conceptual' masterplan lines.",
      "Verify infrastructure claims directly against NHAI, MMRDA, JDA, or CIDCO budgetary allocations.",
      "Examine environmental clearances, land acquisition Gazettes, and tender awards before factoring future connectivity into pricing.",
      "Never pay a premium based on speculative announcements lacking statutory budget sanction.",
    ],
    sections: [
      {
        id: "infrastructure-maturity-stages",
        heading: "1. What Are the 4 Stages of Infrastructure Development?",
        paragraphs: [
          "Real estate marketing frequently conflates conceptual proposals with operational infrastructure. To make an informed investment decision, sort every cited project into one of four distinct maturity phases before relying on it. The table below sets out each stage, so you can see how far a claimed expressway or corridor has actually progressed.",
          "Real estate marketing frequently conflates conceptual proposals with operational infrastructure. To make informed investment decisions, categorize all cited infrastructure into four distinct maturity phases across active belts like the [Jaipur Ring Road corridors](/locations/jaipur) and [Panvel growth node](/locations/panvel).",
        ],
        table: {
          headers: ["Development Stage", "Legal / Financial Evidence", "Investment Risk Level", "Price Impact"],
          rows: [
            ["1. Conceptual / Proposed", "Masterplan line only; zero budget allocation", "High (Long-horizon uncertainty; route or scope may change)", "Speculative only; do not pay premium"],
            ["2. Statutorily Approved", "State Cabinet sanction, DPR finalized, Gazette published", "Moderate (Land acquisition underway)", "Acquisition risk declines once notifications are gazetted"],
            ["3. Under Construction", "Tenders awarded, civil contractors active on ground", "Low-Moderate (Clear execution timeline)", "Visible physical execution improves market liquidity"],
            ["4. Operational", "Commercial traffic active, tolling / operations started", "Very Low (Immediate utility delivered)", "Matured pricing; high rental demand"],
          ],
          caption: "Infrastructure maturity framework for evaluating real estate claims",
        },
      },
      {
        id: "verifying-official-gazettes",
        heading: "2. How Do You Verify Government Gazettes & Tenders?",
        paragraphs: [
          "When an expressway, metro line or industrial corridor is cited as a selling point, look for the Section 3A and 3D Land Acquisition Notifications in the Gazette of India or the State Gazette. Then check the [National Highways Authority of India (NHAI)](https://nhai.gov.in) project tracker to confirm contract award dates and construction milestones.",
          "When an expressway, metro line, or industrial corridor is cited as a selling point, look for the Section 3A / 3D Land Acquisition Notifications published in the Gazette of India or the State Gazette, essential when evaluating commercial land along transport arteries like [Happy Business Park](/properties/happy-business-park).",
          "Check the National Highways Authority of India (NHAI) project tracker to confirm contract award dates and construction milestones.",
        ],
      },
    ],
    sources: [
      {
        title: "National Highways Authority of India (NHAI) Project Tracking Portal",
        publisher: "NHAI / Ministry of Road Transport & Highways",
        url: "https://nhai.gov.in",
        accessedAt: "2026-08-16",
      },
      {
        title: "Mumbai Metropolitan Region Development Authority (MMRDA) Projects",
        publisher: "MMRDA Official Portal",
        url: "https://mmrda.maharashtra.gov.in",
        accessedAt: "2026-08-16",
      },
    ],
  },
  {
    slug: "demystifying-land-pricing-additional-charges",
    title: "Land Pricing Architecture: Base Price, PLC, Stamp Duty & Development Charges",
    metaTitle: "Plot Pricing & Additional Charges",
    metaDescription: "Understand every cost in a land purchase: base rate, corner plot premium, external development charges and registration taxes such as stamp duty.",
    excerpt:
      "A complete financial breakdown of all costs associated with land acquisition: understanding basic land rates, corner plot premiums, external development levies, and statutory registration taxes.",
    category: "Property Buying Guides",
    tags: ["Land Pricing", "PLC", "Stamp Duty", "Registration", "Additional Charges"],
    author: {
      name: "Ratiwal Dream Estates Editorial Team",
      role: "Financial & Valuation Desk",
      bio: "Real estate financial analysts breaking down land valuation models and statutory tax liabilities.",
    },
    heroImage: "/images/about/office-consultation.jpg",
    publishedAt: "2026-08-14",
    updatedAt: "2026-08-18",
    lastReviewedAt: "2026-08-18",
    reviewStatus: "approved",
    featured: false,
    readingTimeMinutes: 7,
    relatedLocationSlugs: ["jaipur", "navi-mumbai", "ajmer"],
    relatedArticleSlugs: ["essential-guide-plot-buying", "understanding-property-documentation"],
    downloadableResourceSlugs: ["land-pricing-and-charges-worksheet"],
    keyTakeaways: [
      "The advertised 'Base Rate per Sq. Yard' rarely represents the final out-of-pocket acquisition cost.",
      "Preferential Location Charges (PLC) for corner plots, park-facing units, or main-road frontage vary by project and developer schedule.",
      "Account for External Development Charges (EDC), clubhouse security deposits, and prepaid maintenance fees.",
      "Budget for state stamp duty, local surcharges, and registration fees as notified by the state registration department at the time of execution.",
    ],
    sections: [
      {
        id: "anatomy-of-land-pricing",
        heading: "1. What Is Included in the Total Acquisition Cost of a Plot?",
        paragraphs: [
          "Your Total Acquisition Cost (TAC) combines the base land cost, developer infrastructure charges and statutory state levies. Budget for the full TAC before comparing plots, because the base rate alone understates what you pay. The checklist below lists each component, including Preferential Location Charges and External Development Charges.",
          "When budgeting for a residential or commercial plot, calculate your Total Acquisition Cost (TAC) by aggregating base land costs, developer infrastructure charges, and statutory state levies across [verified property listings](/properties).",
        ],
        checklist: [
          "Base Land Rate (Calculated per Sq. Yard or Sq. Meter)",
          "Preferential Location Charges (PLC) — Corner, Park Facing, Boulevard",
          "External Development Charges (EDC) & Infrastructure Development Charges (IDC)",
          "Clubhouse Membership & Common Amenity Maintenance Deposit",
          "State Government Stamp Duty & Local Surcharge",
          "Sub-Registrar Registration Fee (per prevailing state notification)",
          "Legal Title Search & Advocate Documentation Fees",
        ],
      },
      {
        id: "understanding-plc",
        heading: "2. What Are Preferential Location Charges (PLC)?",
        paragraphs: [
          "PLC is a premium that developers may charge for plots with specific advantages, such as corner plots with dual road frontage, park-facing plots, or main-road frontage plots. Rates vary by project, so confirm the written PLC schedule before booking.",
          "Developers levy PLC premiums for plots with specific architectural advantages. Common categories include:",
          "• Corner Plots: Dual road frontage delivering wider access and ventilation (premium set in the developer PLC schedule).",
          "• Park Facing Plots: Plots facing designated green parks (premium set in the developer PLC schedule).",
          "• Boulevard Frontage: Positioned along wide spine roads in organized layouts such as [Bhumija Green Block A](/properties/bhumija-green-block-a).",
        ],
      },
      {
        id: "stamp-duty-and-taxes",
        heading: "3. How Much Are Stamp Duty & Registration Charges on a Plot?",
        paragraphs: [
          "Stamp duty is a statutory state levy on property conveyances. Rates depend on state rules, buyer category, and local surcharges, so verify exact current rates directly with the [Rajasthan registration department (IGRS)](https://igrs.rajasthan.gov.in) or Maharashtra IGR before registration.",
          "Always check the latest official stamp duty and registration schedule for your buyer category directly on the state registration portal prior to executing the sale deed.",
        ],
      },
    ],
    sources: [
      {
        title: "Registration & Stamps Department Official Circulars",
        publisher: "Government of Rajasthan Stamps & Registration",
        url: "https://igrs.rajasthan.gov.in",
        accessedAt: "2026-08-16",
      },
      {
        title: "Department of Registration & Stamps",
        publisher: "Government of Maharashtra (IGR Maharashtra)",
        url: "https://igrmaharashtra.gov.in",
        accessedAt: "2026-08-16",
      },
    ],
  },
  {
    slug: "section-90a-land-conversion-rajasthan",
    title: "Rajasthan Section 90-A Land Conversion Rules 2026: A Plot Buyer's Guide",
    metaTitle: "Rajasthan 90-A Land Conversion Rules 2026",
    metaDescription: "Rajasthan's 90A land conversion rules from 12 November 2026: who can apply, Form-A, timeline, charges, 90-A vs 90-B, and how to check an order.",
    excerpt: "What Section 90-A land conversion means for plot buyers in Rajasthan, what the 2026 urban rules say, and which rural points are still only press reports.",
    category: "Legal & Documentation",
    tags: ["Section 90-A", "Land Conversion", "Rajasthan Land Revenue Act", "Urban Areas Rules 2026", "Plot Registry", "Due Diligence"],
    author: {
      name: "Ratiwal Dream Estates Editorial Team",
      role: "Land Advisory & Due Diligence Desk",
      bio: "Senior research analysts and statutory planning specialists focusing on plotted land corridors across Rajasthan and Maharashtra.",
    },
    heroImage: "/images/locations/jaipur.jpg",
    publishedAt: "2026-09-01",
    updatedAt: "2026-12-23",
    lastReviewedAt: "2026-12-23",
    reviewStatus: "approved",
    seo: { title: "90A Land Conversion Rules in Rajasthan 2026: Buyer's Guide" },
    featured: false,
    readingTimeMinutes: 11,
    relatedLocationSlugs: ["jaipur", "ajmer", "kishangarh"],
    relatedPropertySlugs: ["neelkanth-nagar", "bhumija-green-block-a", "balaji-puram", "vrindavan-viihaar"],
    relatedArticleSlugs: ["types-of-jda-patta-jaipur-verification", "rera-fundamentals-for-plot-buyers", "understanding-property-documentation", "essential-guide-plot-buying"],
    downloadableResourceSlugs: ["plot-buying-due-diligence-checklist", "property-document-request-sheet"],
    keyTakeaways: [
      "Urban agricultural land is now converted under the Rajasthan Urban Areas Rules, 2026 (Gazette, 12 November 2026), which repeal the 2012 rules.",
      "In urban areas the Form-B permission order is issued automatically if the land is not restricted, but the officer can still reject the application and cancel the order after scrutiny.",
      "A conversion order is not layout approval and it is not a patta. Each is a separate step with a separate document.",
      "Rural land has its own 2026 rules. The rural points in this guide are press reports, not checked against the gazette.",
      "Section 90-B was deleted in 2012. An old 90-B order can still be part of a plot's history, but it is not a patta.",
      "The premium is set by the State. This guide does not quote current rates; check the notified rate with the department.",
    ],
    sections: [
      {
        id: "rules-in-force-now",
        heading: "What are the 90-A land conversion rules in Rajasthan now?",
        paragraphs: [
          "Urban agricultural land is now converted under the Rajasthan Urban Areas (Use of Agricultural Land for Non-agricultural Purposes and Allotment) Rules, 2026, published in the Gazette on 12 November 2026 and in force at once. You apply online in Form-A. Rural land has separate 2026 rules, not yet checked against the gazette.",
          "Section 90-A of the Rajasthan Land Revenue Act, 1956 is the provision under which these urban rules are made. Below is what the gazette text says for urban land.",
        ],
        callout: {
          type: "important",
          title: "What changed in 2026",
          text: "Urban rules: notification dated 10 November 2026, published 12 November 2026, in force at once, replacing the 2012 rules. Rural rules: shown on the Revenue Department's rules page as dated 29-09-2026 and reported to apply from 2 November 2026, not yet checked against the gazette.",
        },
        checklist: [
          "Applications are made online in Form-A, an application cum self-declaration (Rules 4 and 18).",
          "If the land is not in a restricted category, the Form-B permission order is issued automatically. The authorised officer then scrutinises the application within ten days (Rule 5).",
          "If the officer has not decided within thirty days, the system updates the mutation entries on day 30. No third-party rights may be created on the land during those thirty days (Rule 5).",
          "The premium is set by the State and paid with the application. The fine under Section 90-A(5) is four times the premium (Rules 7 and 8).",
          "Layout or site plan approval from the local authority is separate, and must come before any use or construction (Rules 6 and 10(3)).",
          "An appeal goes to the Divisional Commissioner within 30 days, with proof of deposit of 50% of the premium, penalty and interest (Rule 36).",
          "The 2012 urban rules are repealed. Applications pending when the new rules began are decided under the old rules (Rule 39).",
        ],
      },
      {
        id: "urban-vs-rural",
        heading: "Urban and rural rules side by side",
        paragraphs: [
          "The two sets of rules are separate. The urban column is taken from the gazette text. The rural column is reported in the press and has not been checked against the gazette, so confirm it with the SDO office.",
        ],
        table: {
          headers: ["Point", "Urban areas (gazette, 12 Nov 2026)", "Rural areas (reported, not checked)"],
          rows: [
            ["Rules", "Rajasthan Urban Areas (Use of Agricultural Land for Non-agricultural Purposes and Allotment) Rules, 2026", "Rajasthan Land Revenue (Use of Agricultural Land for Non-Agricultural Purposes in Rural Areas) Rules, 2026"],
            ["Date", "Notification dated 10 Nov 2026, published 12 Nov 2026; in force at once (Rule 1)", "Listed by the Revenue Department as dated 29-09-2026; reported in force from 2 Nov 2026"],
            ["Where you apply", "Online, to the authorised officer in the Schedule, for example the Deputy Commissioner of a Development Authority or the Secretary of an Urban Improvement Trust", "Reported: online, with the SDO verifying"],
            ["Permission order", "Form-B, issued automatically unless the land is restricted (Rule 5)", "Reported: issued on the day of application"],
            ["Checking and mutation", "Scrutiny within 10 days; automatic mutation on day 30 if undecided (Rule 5)", "Reported: SDO verifies within one month; automatic mutation on day 30"],
            ["Layout and building approval", "Separate approval from the local authority (Rules 6 and 10)", "Reported: still separate"],
            ["Appeal", "Divisional Commissioner within 30 days (Rule 36)", "Reported: Collector within 30 days"],
            ["Charges", "Premium set by the State, paid with the application (Rule 7). Amounts are not listed here.", "Not listed here until checked against the gazette"],
          ],
          caption: "Urban and rural 90-A conversion rules, 2026",
        },
      },
      {
        id: "who-is-eligible-for-90a-conversion",
        heading: "Who is eligible for 90-A conversion?",
        paragraphs: [
          "Any person who holds agricultural land in an urban area and wants to use it for a non-agricultural purpose can apply in Form-A (Rule 4). The application is rejected if the land falls in a restricted category under Rule 3, such as land under acquisition, forest land, or land restricted by a court.",
          "Rule 3 also bars land that does not fit the master plan, land within railway, highway or road limits, land within 200 metres of protected monuments, government, deity, trust or waqf land (with an exception for registered public trusts using the proceeds for their aims), water bodies, burial and cremation grounds, and land with pending ceiling proceedings. In Mount Abu, Jaisalmer, Nathdwara and Pushkar the permission order needs prior State Government approval.",
        ],
      },
      {
        id: "convert-agricultural-land-to-residential",
        heading: "How do I convert agricultural land to residential in Rajasthan?",
        paragraphs: [
          "In an urban area, file Form-A online with its enclosures. A Form-B permission order is generated unless the land is restricted, and the officer then checks your papers. You then pay the premium, get the layout plan approved by the local authority, and receive a lease deed or single patta. Rural land follows its own rules.",
        ],
        checklist: [
          "Step 1, file Form-A online. It asks for the village and tehsil, khasra number and area, the intended use, any acquisition, ceiling or court case, whether the land belongs to a deity, trust or waqf, any power line or transformer on the plot, and the distance from railway and roads.",
          "Step 2, pay the premium with the application (Rule 7). The Form-B order is generated if the land is not restricted (Rule 5).",
          "Step 3, the authorised officer checks the application within ten days. If papers are deficient you get ten days' notice. If you do not fix them, the order can be cancelled and the premium is not refunded (Rule 5).",
          "Step 4, get the layout plan or site plan approved by the local authority. No one may use the land or build before this (Rules 6 and 10(3)).",
          "Step 5, once the order, urban assessment, layout approval and development charges are in place, the local authority allots the land and executes a lease deed or single patta within fifteen days (Rule 10(1)).",
        ],
      },
      {
        id: "conversion-charges",
        heading: "What are the conversion charges?",
        paragraphs: [
          "The premium is set by the State Government from time to time and is paid online with the application (Rule 7). Rule 8 sets the fine under Section 90-A(5) at four times the premium. We do not quote rates here. Check the current notified rate with the department before you rely on any figure.",
          "After the order you may also pay urban assessment or ground rent, and development charges and layout approval fees fixed by the State or the local authority. Current rates are published by the [Urban Development & Housing Department](https://urban.rajasthan.gov.in). Current rural charges are not published here until the rural rules are checked against the gazette.",
          "The table shows the rates in the older 2007 rural rules, as the Revenue Department's copy stood in December 2023. Press reports say new rural rules replaced them from 2 November 2026, so use the table to understand an older order, not to budget for a new one. For each purpose, the highest of the three amounts applied.",
        ],
        table: {
          headers: ["Purpose (2007 rural rules)", "Fixed rate", "Or share of the agricultural DLC rate", "Or share of the purchase rate in the registered sale deed"],
          rows: [
            ["Residential unit", "Rs 5 per sq. m", "5%", "5%"],
            ["Residential colony or project", "Rs 7.50 per sq. m", "7.5%", "7.5%"],
            ["Commercial", "Rs 10 per sq. m", "10%", "10%"],
          ],
          caption: "Older rural conversion rates, Rule 7 of the 2007 rules. Not current rates.",
        },
      },
      {
        id: "which-portal-to-apply-on",
        heading: "Which portal do I apply on?",
        paragraphs: [
          "Rule 18 says the State will run one unified online portal with application, automated premium assessment, online payment and real-time tracking. The gazette does not name the portal. The [Revenue Department rules page](https://landrevenue.rajasthan.gov.in/content/landrevenuenew/en/rajasthan-revenue-department/documents/rule.html) links a Conversion Portal Dashboard. Confirm the official address with the department and avoid unofficial links.",
          "For land in the JDA's area, 90-A is on the list of services on the JDA's [Online Citizen Services](https://jda.rajasthan.gov.in/content/raj/udh/jda---jaipur/en/citizen-service/ApplyOnlineCitizenServices.html) page, seen on 23 December 2026.",
        ],
      },
      {
        id: "sdo-converted-plot-vs-jda-approved",
        heading: "What does 'SDO converted plot' mean? Is it the same as JDA approved?",
        paragraphs: [
          "An 'SDO converted plot' usually means a plot on rural farmland that the Sub-Divisional Officer (SDO) allowed to be used for housing or another non-farm purpose. It is not the same as JDA approved. The order changes the permitted use of the land. It does not show that a development authority approved the layout or issued a patta.",
          "The term itself is not defined in the rules. Under the older [2007 rural rules](https://landrevenue.rajasthan.gov.in/content/dam/landrevenue/revenuedepartment/Rules/Rajasthan%20Land%20Revenue%20%28Conversion%20of%20agricultural%20land%20for%20non-agricultural%20purposes%20in%20rural%20areas%29%20Rules,%202007.%20updated%20till%20dec%202023.pdf), the Tehsildar could convert land for a single residential unit up to 4,000 sq. m, and the SDO for a residential colony up to 10,000 sq. m. Larger colonies went to the Collector or the State Government (Rule 9).",
        ],
        checklist: [
          "Ask for the conversion order and check who signed it, the date, the khasra number, the area and the permitted use.",
          "Ask for the layout plan and the name of the authority that approved it.",
          "Ask which document gives you title to your own plot: a registered sale deed, a lease deed or a patta.",
        ],
      },
      {
        id: "difference-between-90a-and-90b",
        heading: "What is the difference between 90-A and 90-B?",
        paragraphs: [
          "Section 90-A is in force and is used to get permission for non-farm use of farmland. Section 90-B is no longer in the Act: the Rajasthan Laws (Amendment) Act, 2012 deleted it. It dealt with urban farmland that had already been used or sold for non-farm use, where the State could end the holder's rights and take the land back.",
          "The 2012 Act moved such older cases into Section 90-A(8), for land used or sold this way before 17 June 1999. The State can then place the land with the local authority, which can allot or regularise it for the people in possession.",
        ],
        table: {
          headers: ["Point", "Section 90-A", "Section 90-B"],
          rows: [
            ["Status", "In force", "Deleted by the 2012 amendment"],
            ["Used for", "Permission to use farmland for a non-farm purpose; older cases under sub-section (8)", "Urban farmland already used or sold for non-farm use"],
            ["What it is not", "Not a layout approval and not a patta", "Not a layout approval and not a patta"],
            ["What to ask the seller", "The order, the approved layout, and the lease deed or patta", "The old order, and the lease deed or patta issued after it"],
          ],
          caption: "Section 90-A and Section 90-B of the Rajasthan Land Revenue Act, 1956",
        },
      },
      {
        id: "what-happened-to-the-2007-rules",
        heading: "What happened to the 2007 rules?",
        paragraphs: [
          "Rule 39 of the 2026 urban rules repeals the 2012 urban rules. The 2007 rules are the earlier rural conversion rules. The Revenue Department's list still shows them, updated till December 2023, next to the 2026 rural rules, and press reports say they were replaced. We have not seen a repeal clause, so check before you rely on either set.",
        ],
      },
      {
        id: "verify-a-90a-order-before-buying",
        heading: "How do I verify a 90-A order before buying?",
        paragraphs: [
          "Ask the seller for the Form-B order and match its khasra numbers with the plot and the registered deed. Because Form-B is issued automatically, also ask whether the officer accepted the application and that the order was not cancelled. Then ask for the approved layout plan and the lease deed or patta.",
          `Our team can review these papers with you: [Get your plot's 90-A documents checked](${whatsapp90aUrl}).`,
        ],
        checklist: [
          "Match the khasra numbers in the order with your plot, the registered title deed and the current jamabandi.",
          "Check the application status on the official portal. Rule 18 provides real-time application tracking.",
          "Confirm that the officer has accepted the application and the order has not been cancelled (Rule 5).",
          "Ask for the approved layout or site plan from the local authority. Nothing may be built without it (Rule 10(3)).",
          "Ask for the lease deed or single patta, and read our [JDA patta guide](/insights/types-of-jda-patta-jaipur-verification) on how to check it.",
          "Confirm that the land is not in a Rule 3 restricted category and that no court order covers it.",
        ],
      },
      {
        id: "old-applications-and-regularisation",
        heading: "Old applications and regularisation of old colonies",
        paragraphs: [
          "Urban applications pending when the 2026 rules began are decided under the repealed 2012 rules (Rule 39). Regularisation of land whose khatedari rights were terminated under Section 90-A(8) is a separate process in Chapter III, with its own seven-day notice, public notice and Tehsildar concurrence (Rule 12). It is not part of the permission process described above.",
          "Two dates matter here. The chapter does not apply where a housing society gave the allotment or patta after 16 June 1999 (Rule 13). Separately, Rule 14(4) covers colonies developed before 31 December 2021: the local authority can approve the layout if at least 10% is built and no more than 70% is saleable, subject to other norms. Cases outside those limits go to the State Government.",
          "For more on housing society pattas, see the [JDA patta guide](/insights/types-of-jda-patta-jaipur-verification). For project registration, see the [RERA guide for plot buyers](/insights/rera-fundamentals-for-plot-buyers).",
        ],
      },
      {
        id: "reported-rural-changes",
        heading: "Reported changes, confirm with the SDO office",
        paragraphs: [
          "These points come from a press report (Patrika, 17 October 2026) about the Rajasthan Land Revenue (Use of Agricultural Land for Non-Agricultural Purposes in Rural Areas) Rules, 2026. We have not checked them against the gazette text.",
        ],
        checklist: [
          "Reported in force from 2 November 2026.",
          "Reported: applications are online, and the order is issued on the day of application.",
          "Reported: the SDO verifies within one month, and mutation is automatic on day 30, with no transfer of the land in the meantime.",
          "Reported: layout and building approval remain separate, and a 30 ft approach road is required.",
          "Reported: an appeal goes to the Collector within 30 days.",
        ],
        callout: {
          type: "warning",
          title: "Confirm before acting",
          text: "We could not read the gazette scan of the rural rules, so rural fees, premium percentages and penalties are not published here. Confirm the current procedure with the SDO office or an advocate before acting.",
        },
      },
    ],
    sources: [
      {
        title: "Rajasthan Urban Areas (Use of Agricultural Land for Non-agricultural Purposes and Allotment) Rules, 2026, Rajasthan Gazette Extraordinary, No. F.17(2) UDH/Rules/2026",
        publisher: "Urban Development & Housing Department, Government of Rajasthan (copy on a third-party gazette mirror; confirm against the official gazette)",
        url: "https://egazette.servantsofknowledge.in/details/in.gazette.rajasthan_extraordinary.2026-11-12.5120496/pdf/",
        publishedAt: "2026-11-12",
        accessedAt: "2026-12-08",
      },
      {
        title: "Revenue Department rules list (shows the Rural Areas Rules, 2026 dated 29-09-2026)",
        publisher: "Revenue Department, Government of Rajasthan",
        url: "https://landrevenue.rajasthan.gov.in/content/landrevenuenew/en/rajasthan-revenue-department/documents/rule.html",
        accessedAt: "2026-12-08",
      },
      {
        title: "Rajasthan land conversion rules from November 2 (press report, not an official source)",
        publisher: "Patrika",
        url: "https://www.patrika.com/jaipur-news/rajasthan-land-conversion-rules-from-november-2-instant-orders-no-office-visits-20990160",
        publishedAt: "2026-10-17",
        accessedAt: "2026-12-08",
      },
      {
        title: "Rajasthan Laws (Amendment) Act, 2012: Section 3 deletes Section 90-B; Section 2 adds Section 90-A(8)",
        publisher: "LegitQuest (third-party copy; confirm against the official gazette)",
        url: "https://www.legitquest.com/act/rajasthan-laws-amendment-act-2012/3AC1",
        accessedAt: "2026-12-23",
      },
      {
        title: "Bill No. 13 of 2012, with the State's reasons and the text of the old Section 90-B",
        publisher: "Rajasthan Legislative Assembly (copy hosted by PRS Legislative Research)",
        url: "https://prsindia.org/files/bills_acts/bills_states/rajasthan/2012/Bill13of2012RJ.pdf",
        accessedAt: "2026-12-23",
      },
      {
        title: "Rajasthan Land Revenue (Conversion of agricultural land for non-agricultural purposes in rural areas) Rules, 2007, updated till December 2023 (Rules 7 and 9)",
        publisher: "Revenue Department, Government of Rajasthan",
        url: "https://landrevenue.rajasthan.gov.in/content/dam/landrevenue/revenuedepartment/Rules/Rajasthan%20Land%20Revenue%20%28Conversion%20of%20agricultural%20land%20for%20non-agricultural%20purposes%20in%20rural%20areas%29%20Rules,%202007.%20updated%20till%20dec%202023.pdf",
        accessedAt: "2026-12-23",
      },
      {
        title: "The Rajasthan Land Revenue Act, 1956 (Act No. 15 of 1956)",
        publisher: "Revenue Department, Government of Rajasthan",
        url: "https://landrevenue.rajasthan.gov.in",
        accessedAt: "2026-09-01",
      },
      {
        title: "Urban Development & Housing Department, Rajasthan",
        publisher: "Urban Development & Housing (UDH) Department, Rajasthan",
        url: "https://urban.rajasthan.gov.in",
        accessedAt: "2026-09-01",
      },
    ],
  },
  {
    slug: "types-of-jda-patta-jaipur-verification",
    title: "Types of JDA Patta in Jaipur: Complete Verification, Registry & Legal Validity Guide",
    metaTitle: "Types of JDA Patta in Jaipur",
    metaDescription: "JDA patta types, JDA patta vs society patta, how to check one on the JDA website, freehold e-patta services and JDA camp notices in Jaipur.",
    excerpt: "What a JDA patta is, how it differs from a housing society patta, and how to check one with the JDA before you pay for a plot in Jaipur.",
    category: "Legal & Documentation",
    tags: ["JDA Patta", "Jaipur Real Estate", "Patta Verification", "Property Due Diligence", "Jaipur Development Authority", "Land Registry"],
    author: {
      name: "Ratiwal Dream Estates Editorial Team",
      role: "Land Advisory & Due Diligence Desk",
      bio: "Senior research analysts and statutory planning specialists focusing on plotted land corridors across Rajasthan and Maharashtra.",
    },
    heroImage: "/images/locations/jaipur.jpg",
    publishedAt: "2026-09-10",
    updatedAt: "2026-12-23",
    lastReviewedAt: "2026-12-23",
    seo: { title: "JDA Patta: Types, Meaning & How to Verify in Jaipur" },
    reviewStatus: "approved",
    featured: false,
    readingTimeMinutes: 11,
    relatedLocationSlugs: ["jaipur"],
    relatedPropertySlugs: ["riyasat-paradise-ii", "riyasat-heritage-extension"],
    relatedArticleSlugs: ["section-90a-land-conversion-rajasthan", "understanding-property-documentation", "essential-guide-plot-buying"],
    downloadableResourceSlugs: ["plot-buying-due-diligence-checklist", "property-document-request-sheet"],
    keyTakeaways: [
      "A JDA patta is the lease deed or single patta the local authority issues for a plot. Banks usually ask for it, and it is key evidence of title for that plot, but it is not a guarantee of ownership. Confirm the full document chain with an advocate.",
      "The JDA website has free tools to look up a property by its service number or scheme name, and lists of rejected schemes and demolished illegal colonies. Use them before you pay.",
      "Regularization Pattas are said to be issued under state campaigns (such as Prashasan Shahron Ke Sang) for older unapproved colonies. We have not verified the campaign terms, so confirm with an advocate and check internal road widths and civic levies.",
      "Under Rule 13(1) of the Rajasthan Urban Areas Rules, 2026, the regularisation chapter does not apply where a housing society allotment or patta was given after 16 June 1999. Rule 15(1) covers those given before 17 June 1999. Confirm your society papers with an advocate.",
    ],
    sections: [
      {
        id: "what-is-a-jda-patta",
        heading: "1. What Is a JDA Patta & Why Does It Matter in Jaipur?",
        paragraphs: [
          "A JDA patta is the lease deed or single patta that the Jaipur Development Authority issues for a demarcated urban plot under the Jaipur Development Authority Act, 1982. Banks usually ask for it before a construction loan, and authorities may ask for it for building permission. Confirm the exact papers you need with your lender and an advocate.",
          "In the [Jaipur property corridor](/locations/jaipur), a genuine JDA patta is one of the first documents a buyer should ask for. Lenders and municipal bodies often ask to see it, but requirements differ, so confirm with them and with an advocate before you pay.",
        ],
        callout: {
          type: "tip",
          title: "Bank Collateral Standard",
          text: "Banks and housing finance companies usually do not lend against unapproved society receipts, though each lender has its own policy. A registered patta with an approved layout is what most lenders ask to see. Ask your bank in writing and confirm with an advocate.",
        },
      },
      {
        id: "the-three-primary-types-of-jda-patta",
        heading: "2. The Three Primary Categories of JDA Patta",
        paragraphs: [
          "JDA pattas come from three main routes. Ask the seller which one applies, because the papers behind each are different.",
        ],
        subsections: [
          {
            heading: "A. Section 90-A Plotted Scheme Patta (Township Patta)",
            paragraphs: [
              "For plots in a private township on farmland converted under Section 90-A. The layout plan is approved separately, and each plot then gets its own lease deed or patta. Ask for the 90-A order, the approved layout and the patta for your plot number.",
            ],
          },
          {
            heading: "B. Regularization Patta (Prashasan Shahron Ke Sang)",
            paragraphs: [
              "Issued during state government regularization campaigns for older settlements and unapproved colonies, subject to cutoff dates. We have not verified the terms of the Prashasan Shahron Ke Sang campaign, so confirm with an advocate whether your patta falls under it. Also confirm that all betterment charges, development levies, and lease rentals were paid.",
            ],
          },
          {
            heading: "C. JDA Direct Allotment / Auction Patta",
            paragraphs: [
              "Issued directly by the JDA for plots carved out in government sectors (e.g., Jagatpura, Vidyadhar Nagar, Prithviraj Nagar) via lottery schemes or public e-auctions. Ask for the allotment letter, the possession letter and the lease deed, and check that no lease money is due.",
            ],
          },
        ],
      },
      {
        id: "the-society-patta-hazard",
        heading: "3. Is a housing cooperative society patta valid? The 17 June 1999 cutoff",
        paragraphs: [
          "Housing society pattas are risky because many societies gave private allotment letters on farmland without municipal approval. Under Rule 13(1) of the Rajasthan Urban Areas Rules, 2026, the regularisation chapter does not apply where a society gave an allotment or patta after 16 June 1999. Confirm any society paper with an advocate before you pay.",
          "Rule 15(1) allows regularisation for people in possession on the basis of a society allotment or patta given before 17 June 1999, or a will or other transfer document, through an application to the local authority in Form-E. This cutoff applies to that regularisation chapter (Chapter III) only. It does not settle every other legal question about a society plot, so confirm with an advocate. See also our [due diligence guide](/insights/understanding-property-documentation).",
          "The JDA has a page on the [status of housing co-operative societies](https://jda.rajasthan.gov.in/content/raj/udh/jda---jaipur/en/notice-board/-status-of-housing-co-operative--socities.html), with notices on registered societies, societies under liquidation and cancelled registrations. Several notices are dated 2017, 2018 or 2023, so ask the Registrar of Co-operative Societies for the current position.",
        ],
        table: {
          headers: ["Point", "JDA patta", "Housing society patta"],
          rows: [
            ["Who issues it", "The Jaipur Development Authority", "A housing co-operative society (Grah Nirman Sahakari Samiti)"],
            ["What it is", "A lease deed or single patta from the local authority", "The society's own allotment paper, not a lease deed from the JDA"],
            ["Key date", "None for the patta itself; check its own date and terms", "Given before 17 June 1999: can apply for regularisation. Given after 16 June 1999: outside that chapter (Rules 13 and 15)"],
            ["Bank loan", "Usually asked for by lenders, who still run their own checks", "RBI bars loans on property in an unauthorised colony until it is regularised and the charges are paid"],
            ["Where to check it", "JDA website, JDA zone office and Sub-Registrar", "JDA zone office for regularisation, and the Registrar of Co-operative Societies for the society"],
          ],
          caption: "JDA patta and housing society patta compared",
        },
        callout: {
          type: "warning",
          title: "Backdated Society Paper Risk",
          text: "Backdated society receipts are a known risk. Check any pre-1999 date against registered documents, and confirm with an advocate before you pay.",
        },
      },
      {
        id: "online-and-offline-verification-protocol",
        heading: "4. How Do You Verify a JDA Patta Step by Step?",
        paragraphs: [
          "Look the property up on the JDA website by its service number or scheme name, then confirm the same details at the JDA zone office and in the Sub-Registrar's records. Do all three before you sign or pay. The JDA says its online data is for information only, so a website result alone is not proof of title.",
        ],
        checklist: [
          "Ask the seller for the JDA property ID or service number and a copy of the patta.",
          "Search the scheme on the JDA's [Scheme and Allottees](https://jda.rajasthan.gov.in/content/raj/udh/jda---jaipur/en/citizen-service/scheme-and-allottees.html) page. It takes a property service number or a scheme name, and the advanced search has developer and zone.",
          "Enter the property ID or service number on the JDA's [Online Verification](https://jda.rajasthan.gov.in/content/raj/udh/jda---jaipur/en/citizen-service/DocumentVerifyByTicketNo.html) page.",
          "Check the scheme name against the JDA's [rejected scheme list](https://jdaservice.rajasthan.gov.in/CitizenServices/AadharView/RejectedSchemeList) and its [list of illegal colonies and buildings](https://jda.rajasthan.gov.in/content/raj/udh/jda---jaipur/en/notice-board/unauthorizedcoloniesandbuildingsblacklist.html). A name missing from these lists does not mean the scheme is approved.",
          "Open the JDA's [Lease Due Details](https://jda.rajasthan.gov.in/content/raj/udh/jda---jaipur/en/citizen-service/lease-due-details.html) page, which lists lease defaulters by zone, and ask the seller for proof that the lease money is paid.",
          "Sub-Registrar: Confirm that the patta is registered and that stamp duty was paid on it.",
          "JDA zone office: Ask to confirm the patta, the approved layout and any dispute or stay on the scheme file. Zone numbers have changed over time and the JDA's lists now run up to Zone 25, so check which zone your plot falls in.",
          "Earlier loans and claims: Ask an advocate to search the Sub-Registrar's records for past sales and mortgages, and to check for court cases.",
        ],
      },
      {
        id: "freehold-vs-leasehold-patta",
        heading: "5. What is a JDA freehold patta and how is it different from leasehold?",
        paragraphs: [
          "Under the 2026 urban rules a lease runs for 99 years (Rule 22). An allottee who pays one-time urban assessment equal to ten times the full yearly amount becomes eligible for a freehold lease deed (Rule 19). Paying eight times only exempts you from further urban assessment. These rules apply to land allotted under them; older schemes may differ.",
          "Check your own deed to see whether it is leasehold or freehold, and which rules or scheme it was issued under. The JDA's [Online Citizen Services](https://jda.rajasthan.gov.in/content/raj/udh/jda---jaipur/en/citizen-service/ApplyOnlineCitizenServices.html) page lists a service to issue a freehold e-patta in place of a patta already issued, and one for a One Time Lease Certificate. Confirm the charges with the JDA before you pay.",
        ],
      },
      {
        id: "how-a-jda-patta-is-issued",
        heading: "6. How is a JDA patta registered?",
        paragraphs: [
          "For land converted under the 2026 urban rules, the local authority executes the lease deed or single patta within fifteen days once the permission order, urban assessment, layout approval and development charges are in place (Rule 10(1)). The rules do not describe Sub-Registrar registration steps, so ask the Registration & Stamps Department or an advocate.",
        ],
      },
      {
        id: "is-a-90a-order-a-patta",
        heading: "7. Is a 90-A order the same as a patta?",
        paragraphs: [
          "No. A 90-A permission order only allows agricultural land to be used for non-agricultural purposes. The layout plan is approved separately, and the local authority then issues the lease deed or patta (Rules 6 and 10). Ask for the order, the approved layout and the patta. Read our [90-A guide](/insights/section-90a-land-conversion-rajasthan) for the steps.",
        ],
      },
      {
        id: "bank-loan-on-a-society-patta",
        heading: "8. Can I get a bank loan on a society patta?",
        paragraphs: [
          "RBI tells banks and housing finance companies not to lend on a property in an unauthorised colony until the colony is regularised and the development and other charges are paid. The rule does not mention society pattas by name, so ask whether your colony has been regularised, and get the bank's answer in writing before you pay anything. Our [plot loan guide](/insights/plot-loan-jda-approved-plots) covers the loan limits, papers and build deadline.",
        ],
      },
      {
        id: "download-a-jda-patta-copy",
        heading: "9. Can I download a JDA patta PDF or get a copy?",
        paragraphs: [
          "We did not find a public JDA page that lets anyone download a patta by plot number. The JDA's [Online Citizen Services](https://jda.rajasthan.gov.in/content/raj/udh/jda---jaipur/en/citizen-service/ApplyOnlineCitizenServices.html) page, seen on 23 December 2026, lists services for a new lease or freehold deed as an e-patta, name transfer with patta, and certified copies of documents such as the site plan, allotment letter and possession letter.",
          "If you are buying, ask the owner for the original patta and a certified copy, and compare the two. Do not rely on a PDF sent on WhatsApp. The JDA also has online calculators for lease deed and patta charges. Its own note says the result is only an estimate and the demand note gives the actual amount.",
        ],
      },
      {
        id: "jda-patta-camp",
        heading: "10. When is the next JDA camp for patta?",
        paragraphs: [
          "The JDA posts camp dates on its [Niyaman Camp](https://jda.rajasthan.gov.in/content/raj/udh/jda---jaipur/en/notice-board/niyman-camps.html) page. Niyaman means regularisation. When we checked on 23 December 2026, the newest notice there was dated 6 October 2025, for a camp on 17 October 2025. We found no 2026 camp on that page, so confirm any date you hear with the JDA zone office.",
          "Camps are usually announced for a named society scheme or zone. Before you go, check that your scheme is named in the notice, and carry your society papers, proof of possession and identity proof. A camp does not make every society plot eligible: the 17 June 1999 date in section 3 still matters.",
        ],
      },
    ],
    sources: [
      {
        title: "RBI (Commercial Banks – Credit Facilities) Directions, 2025, updated 1 October 2026 (paragraph 92)",
        publisher: "Reserve Bank of India",
        url: "https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=13156",
        accessedAt: "2026-12-23",
      },
      {
        title: "Rajasthan Urban Areas (Use of Agricultural Land for Non-agricultural Purposes and Allotment) Rules, 2026, Rajasthan Gazette Extraordinary, No. F.17(2) UDH/Rules/2026 (Rules 10, 13, 15, 19, 22)",
        publisher: "Urban Development & Housing Department, Government of Rajasthan (copy on a third-party gazette mirror; confirm against the official gazette)",
        url: "https://egazette.servantsofknowledge.in/details/in.gazette.rajasthan_extraordinary.2026-11-12.5120496/pdf/",
        publishedAt: "2026-11-12",
        accessedAt: "2026-12-08",
      },
      {
        title: "The Jaipur Development Authority Act, 1982 (Act No. 25 of 1982)",
        publisher: "Urban Development & Housing Department, Rajasthan",
        url: "https://urban.rajasthan.gov.in/content/raj/udh/jda-jaipur/en/home.html",
        accessedAt: "2026-09-10",
      },
      {
        title: "JDA website: Online Verification, Scheme and Allottees, Lease Due Details, Niyaman Camp and Online Citizen Services pages",
        publisher: "Jaipur Development Authority (JDA)",
        url: "https://jda.rajasthan.gov.in/content/raj/udh/jda---jaipur/en/home.html",
        accessedAt: "2026-12-23",
      },
      {
        title: "Registration Manual & E-Panjiyan Online Verification",
        publisher: "Registration & Stamps Department, Rajasthan",
        url: "https://epanjiyan.rajasthan.gov.in",
        accessedAt: "2026-09-10",
      },
    ],
  },
  {
    slug: "dholera-plots-2026-buyer-checklist",
    title: "Dholera in 2026: Is It Finally Real? What to Check Before You Book a Plot",
    focusKeyword: "Dholera plots",
    metaTitle: "Dholera Plots 2026: What's Real & What to Check",
    seo: {
      title: "Dholera Plots 2026: What's Real & What to Check",
    },
    metaDescription:
      "Tata's chip fab, a new airport and a 109-km expressway are changing Dholera. Here is what is real, what is still coming, and how to buy safely.",
    excerpt:
      "A plain-spoken look at what has actually been built in Dholera, what is still coming, and a 7-point checklist before you book a plot.",
    category: "Dholera",
    tags: ["Dholera plots", "Dholera", "Dholera SIR", "Gujarat", "Plot Buying", "DSIRDA", "Due Diligence"],
    author: {
      name: "Ratiwal Dream Estates",
      role: "Land Advisory & Corridor Research Desk",
      bio: "Advisory team documenting plotted developments, infrastructure timelines, and statutory due diligence across Gujarat, Rajasthan, and Maharashtra.",
    },
    heroImage: "/images/insights/dholera-2026/dholera-2026-hero.webp",
    heroImageAlt: "Aerial view of the Ahmedabad-Dholera Expressway and open plots near Dholera SIR",
    ogImage: "/images/insights/dholera-2026/dholera-2026-og.webp",
    leadParagraphs: [
      'For years, Dholera was a story people told at dinner tables. "Smart city, bro. Get in early." Half of us nodded, the other half asked, "But has anything actually been built?"',
      "Fair question. In 2026, the honest answer is: yes, a lot has. And some things are still on the way. Let's walk through both, without the hype, because a plot is a big decision and you deserve the plain version.",
    ],
    publishedAt: "2026-12-15",
    updatedAt: "2026-12-15",
    lastReviewedAt: "2026-12-15",
    reviewStatus: "approved",
    featured: false,
    readingTimeMinutes: 6,
    relatedLocationSlugs: ["dholera"],
    relatedPropertySlugs: ["happy-greenova-city"],
    relatedArticleSlugs: [
      "essential-guide-plot-buying",
      "understanding-property-documentation",
      "rera-fundamentals-for-plot-buyers",
    ],
    sections: [
      {
        id: "what-has-actually-moved-on-the-ground",
        heading: "What has actually moved on the ground",
        paragraphs: [
          "**The chip plant is no longer a PowerPoint slide.** Tata Electronics is building India's first commercial semiconductor fab in the Dholera Special Investment Region, with Taiwan's PSMC as technology partner, at an investment of up to ₹91,000 crore. In late November, Tata Sons chairman N. Chandrasekaran and the Tata Electronics board visited the site to review progress. At SEMICON India in early December the company announced new partnerships and said the fab is in advanced stages of construction.",
          "**The airport is close.** Dholera International Airport has already seen a successful calibration flight landing, and the Gujarat government has spoken of a year-end launch. Airports have a habit of slipping by a few months, so treat the date as a target, not a promise.",
          "**Getting there is easier.** The Ahmedabad–Dholera Expressway is a 109-km, four-lane, access-controlled road built by NHAI. A 134-km semi-high-speed rail link between Ahmedabad, Dholera, the airport and Lothal has also been approved, at an estimated ₹20,667 crore.",
          "**Daily life is being planned too.** The Chief Minister's recent review included a 200-bed hospital and an integrated school. That matters, because factories bring jobs, but hospitals and schools are what make people stay.",
        ],
        images: [
          {
            src: "/images/insights/dholera-2026/dholera-tata-semiconductor-fab.webp",
            alt: "Construction of Tata Electronics semiconductor fab in Dholera SIR",
            width: 1200,
            height: 675,
            afterParagraphIndex: 0,
          },
          {
            src: "/images/insights/dholera-2026/dholera-expressway-airport.webp",
            alt: "Dholera International Airport Phase 1 runway and terminal area work-in-progress",
            width: 1200,
            height: 675,
            caption: "Dholera International Airport Phase 1 work-in-progress. Photo: Sarvajanik Puralekh / Wikimedia Commons (CC BY-SA 4.0).",
            afterParagraphIndex: 2,
          },
        ],
      },
      {
        id: "at-a-glance-where-dholera-stands-today",
        heading: "At a glance: where Dholera stands today",
        paragraphs: [],
        statusColumns: [
          {
            tone: "built",
            label: "Built / open",
            items: [
              { title: "Ahmedabad–Dholera Expressway", detail: "109 km, four-lane, NHAI" },
              { title: "A calibration flight has landed at the airport." },
            ],
          },
          {
            tone: "in-progress",
            label: "In progress",
            items: [
              { title: "Tata–PSMC chip fab", detail: "up to ₹91,000 crore" },
              { title: "Dholera International Airport" },
              { title: "A 200-bed hospital and an integrated school." },
            ],
          },
          {
            tone: "planned",
            label: "Planned / approved",
            items: [
              { title: "134-km semi-high-speed rail", detail: "₹20,667 crore approved" },
              { title: "Housing for the fab workforce" },
              { title: "Full city build-out." },
            ],
          },
        ],
      },
      {
        id: "what-is-still-a-work-in-progress",
        heading: "What is still a work in progress",
        paragraphs: [
          "Being honest here is the whole point. Dholera is a greenfield city. It is being built from scratch, which means:",
        ],
        bullets: [
          "Large parts of the region are still open land. Do not expect Gurgaon or GIFT City on day one.",
          "Rail, the airport's full operations and housing for the fab workforce will keep rolling out over the next several years.",
          "Prices and rental demand will follow people moving in, and that takes time.",
        ],
        quoteNote:
          "If someone promises you a guaranteed return in 12 months, that is your cue to walk away.",
      },
      {
        id: "the-risk-nobody-puts-in-the-brochure",
        heading: "The risk nobody puts in the brochure",
        paragraphs: [
          'Here is the part that worries us most. Because "Dholera Smart City" has become a brand, some sellers use the name for farmland that sits **outside** the official Dholera SIR boundary. The land may be cheap, but it is not part of the planned city, and it may never get roads, water or approvals.',
          "The good news: you can check this. Before you pay a single rupee, run through the list below.",
        ],
        images: [
          {
            src: "/images/insights/dholera-2026/dholera-sir-boundary-map.webp",
            alt: "Map of Dholera SIR boundary showing Happy Greenova City location",
            width: 1200,
            height: 800,
            afterParagraphIndex: 1,
          },
        ],
      },
      {
        id: "our-7-point-checklist-before-booking-a-plot-in-dholera",
        heading: "Our 7-point checklist before booking a plot in Dholera",
        paragraphs: [],
        numberedChecklist: true,
        hideChecklistLabel: true,
        checklist: [
          "**Confirm the plot is inside the SIR.** Ask for the survey number and match it with the DSIRDA (Dholera SIR Development Authority) town planning maps.",
          "**Check the TP scheme status.** Know which town planning scheme the plot falls under and what stage it has reached.",
          "**Verify the land title.** Ask for the 7/12 extract, 8A and the sale chain. A clean title should trace back without gaps.",
          "**Look for Gujarat RERA registration** and confirm the project number on the official portal yourself.",
          '**Ask what is already built.** Internal roads, drainage, water lines, electricity and fencing: do they exist today or are they "planned"?',
          "**Read every payment term.** Registry charges, development charges, maintenance. There should be no surprises after booking.",
          "**Visit the site in person.** Or send someone you trust. Photos and drone videos can be flattering. A walk on the plot is not.",
        ],
        closingParagraphs: [
          "NRI buyers: yes, you can do most of this remotely. A good advisor will share the documents as a proper dossier and arrange a verified site visit on your behalf.",
        ],
      },
      {
        id: "so-is-dholera-worth-it",
        heading: "So, is Dholera worth it?",
        paragraphs: [
          "We will not tell you it is a sure thing. No honest advisor can. What we can say is this: the signals in 2026 are stronger than at any earlier point. There is real construction, real money and real government attention. For a buyer with a long horizon, say five to ten years, and the patience to buy the right plot rather than the cheapest one, it is a story worth taking seriously.",
          "The winners will not be the people who bought fastest. They will be the ones who checked the boundary, the title and the approvals before they paid.",
        ],
      },
      {
        id: "quick-answers",
        heading: "Quick answers",
        paragraphs: [],
        useArticleFaqs: true,
      },
    ],
    faqs: [
      {
        question: "Is Dholera only for big investors?",
        answer: "No. Plot sizes and budgets vary a lot. The key is the quality of the project, not the size of the cheque.",
      },
      {
        question: "Can I buy a plot in Dholera from abroad?",
        answer:
          "Usually yes, with the right paperwork such as a power of attorney. Check the current rules for your situation with a qualified lawyer.",
      },
      {
        question: "How long should I plan to hold a Dholera plot?",
        answer: "Think in years, not months. This is a long-term development story.",
      },
      {
        question: "Is it safe to rely on a seller's word when buying in Dholera?",
        answer: "Not alone. Always verify the documents independently.",
      },
    ],
    bottomBanner: {
      image: {
        src: "/images/insights/dholera-2026/dholera-site-visit.webp",
        alt: "Plot layout map and site-visit checklist along demarcated plots and internal roads in Dholera",
        width: 1600,
        height: 600,
      },
      title: "Thinking about Dholera?",
      body:
        "At Ratiwal Dream Estates, we share the documents first and the sales pitch later. If you would like to see what [Happy Greenova City, Dholera](/properties/happy-greenova-city) offers, along with its maps, brochure and approvals, [talk to our team](/contact) or **book a free site visit**. No pressure. Just straight answers.",
      primaryCta: { label: "Talk to our team", href: whatsappDholeraUrl, external: true },
      secondaryCta: { label: "Book a free site visit", href: "/contact" },
      exploreLink: { label: "Explore Dholera listings", href: "/locations/dholera" },
    },
    disclaimer:
      "Investing in land involves risk. This article is for general information and is not financial or legal advice. Please verify details independently before making a decision.",
    sources: [
      {
        title: "Tata Sons Chairman Chandrasekaran visits Dholera to review semiconductor fab progress (25 Nov 2026)",
        publisher: "Desh Gujarat",
        url: "https://deshgujarat.com/2026/11/25/tata-sons-chairman-chandrasekaran-visits-dholera-to-review-semiconductor-fab-progress/",
        accessedAt: "2026-12-23",
      },
      {
        title: "Global partners line up for Tata Electronics' Dholera fab (3 Dec 2026)",
        publisher: "Desh Gujarat",
        url: "https://deshgujarat.com/2026/12/03/global-partners-line-up-for-tata-electronics-dholera-fab-as-indias-semicon-city-takes-shape/",
        accessedAt: "2026-12-23",
      },
      {
        title: "NewKerala, 28 Oct 2026, on the airport calibration flight, rail approval, hospital and school",
        publisher: "NewKerala",
        url: "https://www.newkerala.com/news/a/gujarat-cm-takes-stock-projects-dholera-region-airport-949.htm",
        accessedAt: "2026-12-23",
      },
      {
        title: "Dholera SIR official FAQ (dholera.gujarat.gov.in) on the expressway and DSIRDA",
        publisher: "DSIRDA",
        url: "https://dholera.gujarat.gov.in/faqs",
        accessedAt: "2026-12-23",
      },
      {
        title: "Ahmedabad-Dholera Expressway land guide, on plots sold outside the SIR boundary",
        publisher: "1acre.in",
        url: "https://1acre.in/map-layers/gujarat/ahmedabad-dholera-expressway",
        accessedAt: "2026-12-23",
      },
    ],
  },
  {
    slug: "jda-new-plot-scheme-2026-bhojpur-manpura-tilawala",
    title: "JDA New Plot Schemes 2026: Bhojpur and Manpura Tilawala, and What to Check Before You Apply",
    focusKeyword: "JDA new scheme 2026",
    metaTitle: "JDA New Plot Scheme 2026: Bhojpur & Manpura Rates",
    seo: {
      title: "JDA New Plot Scheme 2026: Bhojpur & Manpura Rates",
    },
    metaDescription:
      "JDA's proposed Bhojpur and Manpura Tilawala plot schemes: reported rates, plot count, how to apply and what to check before buying in Jaipur.",
    excerpt:
      "JDA's proposed Bhojpur and Manpura Tilawala plot schemes: reported rates, plot count, how to apply and what to check before buying in Jaipur.",
    category: "Market Intelligence",
    tags: [
      "JDA new scheme 2026",
      "JDA plot lottery Jaipur",
      "Bhojpur JDA scheme",
      "Manpura Tilawala scheme",
      "JDA approved plots in Jaipur",
    ],
    author: {
      name: "Ratiwal Dream Estates Editorial Team",
      role: "Land Advisory & Due Diligence Desk",
      bio: "Senior research analysts and statutory planning specialists focusing on plotted land corridors across Rajasthan and Maharashtra.",
    },
    heroImage: "/images/locations/jaipur.jpg",
    heroImageAlt: "Residential plot corridor and urban expansion routes in Jaipur, Rajasthan",
    ogImage: "/images/brand/og-image.jpg",
    leadParagraphs: [
      "The Jaipur Development Authority (JDA) has planned two new residential plot schemes, at Bhojpur and Manpura Tilawala. They were expected around December 2026, and are reported to be JDA's first new residential scheme launch in four years. If you are looking for a plot in Jaipur, here is what is known, what is not, and how to decide.",
      "**Status as of 22 December 2026:** the figures below are proposals from news reports. We have not seen an official JDA notice with final rates, plot sizes or application dates.",
    ],
    publishedAt: "2026-12-22",
    updatedAt: "2026-12-22",
    lastReviewedAt: "2026-12-22",
    reviewStatus: "approved",
    featured: false,
    readingTimeMinutes: 4,
    relatedLocationSlugs: ["jaipur"],
    relatedPropertySlugs: ["neelkanth-nagar", "riyasat-paradise-ii", "bhumija-green-block-a"],
    relatedArticleSlugs: [
      "section-90a-land-conversion-rajasthan",
      "types-of-jda-patta-jaipur-verification",
      "essential-guide-plot-buying",
    ],
    sections: [
      {
        id: "the-two-schemes-at-a-glance",
        heading: "The two schemes at a glance",
        paragraphs: [],
        table: {
          headers: ["Scheme", "Location", "Approx. plots", "Proposed reserve rate (per sq m)", "Approx. per sq yd"],
          rows: [
            ["Bhojpur", "Phagi / Dudu area (reports differ)", "644", "₹11,000", "₹9,200"],
            ["Manpura Tilawala", "Sanganer tehsil", "106", "₹15,500", "₹12,960"],
          ],
        },
        postTableParagraphs: [
          "Source: [Outlook Money, 1 December 2026](https://www.outlookmoney.com/invest/jaipur-development-authority-to-launch-two-residential-plot-schemes-in-december-on-bjp-governments-anniversary)",
          "For illustration, a 100 sq m (about 120 sq yd) plot at these rates would be about ₹11 lakh in Bhojpur and ₹15.5 lakh in Manpura Tilawala. Actual sizes, corner charges and other fees will be set out in the JDA brochure.",
        ],
      },
      {
        id: "how-to-apply-once-the-schemes-open",
        heading: "How to apply once the schemes open",
        paragraphs: [],
        numberedChecklist: true,
        hideChecklistLabel: true,
        checklist: [
          "Wait for the official notice on the [JDA website](https://jda.urban.rajasthan.gov.in).",
          "Read the brochure for eligibility, income categories, plot sizes and the registration deposit.",
          "Apply online through JDA's official portal before the last date.",
          "Keep your payment receipt and application number.",
        ],
        closingParagraphs: [
          'Do not pay anyone who promises a "confirmed" lottery allotment or an early booking.',
        ],
      },
      {
        id: "jda-lottery-plot-or-private-jda-approved-plot",
        heading: "JDA lottery plot or private JDA-approved plot?",
        paragraphs: [],
        table: {
          headers: ["Point", "JDA scheme", "Private JDA-approved plot"],
          rows: [
            ["Allotment", "Depends on the draw; no guarantee", "You choose the exact plot"],
            ["Timing", "As per JDA's schedule", "Available when the seller has inventory"],
            ["Price", "Set by JDA", "Set by market and seller"],
            ["What to verify", "Brochure terms, location, possession timeline", "Title, 90-A conversion, approval, RERA, dues"],
          ],
        },
        postTableParagraphs: [
          "If the location suits you and you can wait, applying makes sense. If you need a particular area or want to build soon, compare verified private plots too.",
        ],
      },
      {
        id: "budget-for-government-charges",
        heading: "Budget for government charges",
        paragraphs: [
          "On a regular sale deed in Rajasthan, stamp duty is generally 6% for men and 5% for women, charged on the higher of the deal price or the DLC rate, with a cess on the duty and a 1% registration fee. DLC rates were [reported to have been revised twice in 2026](https://housepartner.in/dlc-rate-rajasthan/), so check the current rate for your colony on e-Panjiyan. Charges on a JDA allotment may be calculated differently; follow the scheme brochure.",
        ],
      },
      {
        id: "checklist-before-you-buy-any-plot",
        heading: "Checklist before you buy any plot",
        paragraphs: [],
        bullets: [
          "Confirm the JDA approval or patta for the exact plot number.",
          "Check the Section 90-A land conversion order.",
          "Search the project on the [Rajasthan RERA portal](https://rera.rajasthan.gov.in).",
          "Match the site on the ground with the approved layout plan.",
          "Check road access, water, electricity and drainage yourself.",
          "Ask for a written cost sheet with every charge.",
        ],
        closingParagraphs: [
          "Our guides on [Section 90-A conversion, JDA patta types and due diligence](/insights) explain each step.",
        ],
      },
      {
        id: "frequently-asked-questions",
        heading: "Frequently asked questions",
        paragraphs: [],
        useArticleFaqs: true,
      },
    ],
    faqs: [
      {
        question: "Is the JDA Bhojpur scheme open for applications?",
        answer: "We have not seen an official opening notice as of 22 December 2026. Check the JDA website for updates.",
      },
      {
        question: "What is the proposed rate in Manpura Tilawala?",
        answer: "About ₹15,500 per sq m, as reported. The final rate may differ.",
      },
      {
        question: "Does applying guarantee a plot?",
        answer: "No. Allotment depends on the scheme's draw and eligibility rules.",
      },
    ],
    bottomBanner: {
      title: "Looking for a plot in Jaipur now?",
      body:
        "Ratiwal Dream Estates lists plotted projects in [Chaksu](/properties/neelkanth-nagar), [Vatika](/properties/riyasat-paradise-ii) and [Sikar Road](/properties/bhumija-green-block-a). Call or WhatsApp **+91 99295 33436** to arrange a site visit, and ask to see the approval documents before you book.",
      primaryCta: { label: "WhatsApp +91 99295 33436", href: whatsappJaipurUrl, external: true },
      secondaryCta: { label: "Book a Site Visit", href: "/contact" },
      exploreLink: { label: "Explore Jaipur plots", href: "/locations/jaipur" },
    },
    disclaimer:
      "This article is for general information and is not legal or financial advice. Scheme details can change; verify with JDA before acting.",
    sources: [
      {
        title: "Jaipur Development Authority to launch two residential plot schemes in December on BJP government's anniversary",
        publisher: "Outlook Money",
        url: "https://www.outlookmoney.com/invest/jaipur-development-authority-to-launch-two-residential-plot-schemes-in-december-on-bjp-governments-anniversary",
        publishedAt: "2026-12-01",
        accessedAt: "2026-12-22",
      },
      {
        title: "Official JDA Portal",
        publisher: "Jaipur Development Authority",
        url: "https://jda.urban.rajasthan.gov.in",
        accessedAt: "2026-12-22",
      },
      {
        title: "Rajasthan DLC Rate Revision Updates (2026)",
        publisher: "HousePartner",
        url: "https://housepartner.in/dlc-rate-rajasthan/",
        accessedAt: "2026-12-22",
      },
      {
        title: "Rajasthan RERA Official Portal",
        publisher: "Rajasthan Real Estate Regulatory Authority",
        url: "https://rera.rajasthan.gov.in",
        accessedAt: "2026-12-22",
      },
    ],
  },
  {
    slug: "plot-loan-jda-approved-plots",
    title: "Plot Loan on a JDA Approved Plot: What Banks Lend, the Papers and the Build Deadline",
    focusKeyword: "plot loan on JDA approved plot",
    seo: { title: "Plot Loan on JDA Approved Plots: Rules & Papers (2026)" },
    metaDescription:
      "Plot loans in Rajasthan: how much banks lend, the 3 to 4 year build deadline, the papers needed, and why an unapproved colony can stop the loan.",
    excerpt:
      "How much banks lend for a plot, how soon you must build, which papers they ask for, and why an unauthorised colony can stop the loan.",
    category: "Property Buying Guides",
    tags: ["Plot Loan", "Land Loan", "JDA Approved Plots", "Loan Documents", "RBI Rules", "Jaipur"],
    author: {
      name: "Ratiwal Dream Estates Editorial Team",
      role: "Land Advisory & Due Diligence Desk",
      bio: "Senior research analysts and statutory planning specialists focusing on plotted land corridors across Rajasthan and Maharashtra.",
    },
    heroImage: "/images/locations/jaipur.jpg",
    heroImageAlt: "Residential plot corridor and urban expansion routes in Jaipur, Rajasthan",
    ogImage: "/images/brand/og-image.jpg",
    leadParagraphs: [
      "Yes, you can get a bank loan to buy a residential plot. A plot loan is meant for people who will build a house on the land, so the lender sets a deadline for building. You also need more of your own money than many buyers expect. And if the colony is unauthorised, RBI rules stop the bank from lending until it is regularised.",
      "JDA approval helps, but it does not guarantee a loan. The bank still checks your income, the title and the plot itself.",
      "**Bank and RBI pages read on 23 December 2026.** Terms change, so confirm them with the lender.",
    ],
    publishedAt: "2026-12-23",
    updatedAt: "2026-12-23",
    lastReviewedAt: "2026-12-23",
    reviewStatus: "approved",
    featured: false,
    readingTimeMinutes: 8,
    relatedLocationSlugs: ["jaipur"],
    relatedArticleSlugs: ["types-of-jda-patta-jaipur-verification", "section-90a-land-conversion-rajasthan", "essential-guide-plot-buying"],
    downloadableResourceSlugs: ["property-document-request-sheet"],
    keyTakeaways: [
      "You must declare that you will build a house on the plot. SBI and ICICI Bank publish deadlines of 3 and 4 years.",
      "HDFC Bank lends up to 75% or 80% of the plot's cost, and may stop at 70% if the plot is outside city limits.",
      "Keep money aside for stamp duty and registration. Lenders generally cannot count them in the property's cost.",
      "No loan on a plot in an unauthorised colony until it is regularised and the charges are paid.",
      "Get the bank's answer on that exact plot, in writing, before you pay a large advance.",
    ],
    sections: [
      {
        id: "plot-loan-vs-home-loan",
        heading: "How is a plot loan different from a home loan?",
        paragraphs: [],
        table: {
          headers: ["Point", "Plot loan", "Home loan"],
          rows: [
            ["What it pays for", "The land only", "A built house or flat, or construction"],
            ["Condition", "You declare that you will build a house within a fixed time", "No separate promise to build when you buy a finished home"],
            ["Building the house", "Not included. SBI, for example, lets you take another home loan for construction", "Construction loans need a sanctioned building plan in your name"],
            ["Tax benefit", "ICICI Bank says there is none on a land loan", "Interest deduction is available, with conditions"],
          ],
        },
      },
      {
        id: "how-soon-do-you-have-to-build",
        heading: "How soon do you have to build?",
        paragraphs: [
          "RBI lets banks finance a plot only after the borrower declares that they intend to build a house on it. Each bank sets its own time limit. For housing finance companies, RBI's definition of a plot loan uses three years from the date of the loan.",
        ],
        table: {
          headers: ["Lender", "Build deadline", "Longest repayment", "Published limit"],
          rows: [
            ["SBI (SBI Realty)", "House completed within 3 years of the loan being sanctioned or disbursed", "15 years", "Up to ₹15 crore"],
            ["ICICI Bank (Land Loan)", "House completed within 4 years of disbursement", "20 years", "Not stated on the page"],
            ["HDFC Bank (Plot Loan)", "Not stated on the page; ask the bank", "15 years", "See the next section"],
          ],
          caption: "From each bank's own page, read on 23 December 2026",
        },
        postTableParagraphs: [
          "Many websites still say SBI allows five years. SBI's own page says three.",
          "If you are buying only to hold the land and sell it later, tell the lender so. Do not sign a declaration you do not plan to keep. Ask what happens if you miss the deadline, and get the answer in writing.",
        ],
      },
      {
        id: "how-much-will-the-bank-lend",
        heading: "How much will the bank lend?",
        paragraphs: ["HDFC Bank publishes these limits for plots allotted directly:"],
        table: {
          headers: ["Loan amount", "Maximum share of the plot's cost"],
          rows: [
            ["Up to ₹30 lakh", "80%"],
            ["₹30.01 lakh to ₹75 lakh", "80%"],
            ["Above ₹75 lakh", "75%"],
          ],
          caption: "HDFC Bank plot loan page, read on 23 December 2026",
        },
        postTableParagraphs: [
          "If the plot is outside city limits, HDFC Bank says it may restrict the loan to 70%. Many townships around Jaipur are outside the main city, so ask which limit applies to your plot. For a resale plot, ask separately, because these limits are published for direct allotment only.",
        ],
        subsections: [
          {
            heading: "An example",
            paragraphs: [
              "For a ₹20 lakh plot at 80%, the loan is ₹16 lakh and you pay ₹4 lakh. At 70%, the loan is ₹14 lakh and you pay ₹6 lakh.",
              "Stamp duty and registration come on top. RBI tells lenders not to include them in the property's cost when they work out the loan, except for low-cost homes up to ₹10 lakh. The bank also uses its own valuation, which can be lower than the price you agreed.",
            ],
          },
        ],
      },
      {
        id: "society-patta-or-unapproved-colony",
        heading: "Can you get a loan on a society patta or in an unapproved colony?",
        paragraphs: [
          "RBI's rule is direct: no loan should be given for a property in an unauthorised colony until the colony is regularised and the development and other charges are paid. The same rule applies to housing finance companies.",
          "The rule does not mention society pattas by name. So ask two questions about the plot:",
        ],
        checklist: [
          "Has the colony been regularised, and can the seller show the order?",
          "Have the development charges been paid, and is there a receipt?",
        ],
        numberedChecklist: true,
        hideChecklistLabel: true,
        closingParagraphs: [
          "If either answer is no, do not count on a loan. Our [JDA patta guide](/insights/types-of-jda-patta-jaipur-verification) explains how a JDA patta differs from a society patta.",
          "Agricultural land that has not been converted has a similar problem. A plot loan is for building a house, and you cannot build before conversion and layout approval. See our [90-A guide](/insights/section-90a-land-conversion-rajasthan).",
        ],
      },
      {
        id: "papers-the-bank-will-ask-for",
        heading: "Which papers will the bank ask for?",
        paragraphs: ["These come from the SBI and HDFC Bank lists. HDFC Bank says its list is indicative and that it can ask for more."],
        bullets: [
          "**Everyone:** PAN, plus identity and address proof, and statements for any loan you are already repaying.",
          "**Salaried:** salary slips or salary certificate, bank statements, Form 16 and tax returns.",
          "**Self-employed:** income tax returns, usually for three years.",
          "**New plot from a developer or authority:** allotment letter or buyer agreement, and payment receipts.",
          "**Resale plot:** title deeds with the earlier chain of documents, and the agreement to sell if you have signed one.",
          "**If you also borrow to build:** title deeds of the plot, proof that there is no existing loan or charge on it, the approved building plan and a cost estimate.",
        ],
        subsections: [
          {
            heading: "Also keep ready for a plot in Rajasthan",
            paragraphs: [
              "This is our suggestion, so ask your lender what it needs: the JDA or other authority patta or lease deed, the 90-A conversion order, the approved layout plan showing your plot number, and the RERA registration number where the project needs one.",
            ],
          },
        ],
      },
      {
        id: "before-you-pay-an-advance",
        heading: "What should you do before you pay an advance?",
        paragraphs: [],
        checklist: [
          "Ask the seller for copies of the patta, the 90-A order and the approved layout.",
          "Take those copies to the bank. Ask whether it will lend on that plot, not only whether you are eligible.",
          "Ask for four things in writing: the loan share, the build deadline, the interest rate and the fees.",
          "Have your own lawyer check the title. The bank's check protects the bank.",
          "If you must pay a token, add a written condition that it is refunded if the bank refuses the plot.",
          "Keep your own share, stamp duty and registration money ready before the registry date.",
        ],
        numberedChecklist: true,
        hideChecklistLabel: true,
        closingParagraphs: [
          "A loan sanction in your name is not approval of the plot. HDFC Bank also says that processing fees are not refunded, whatever the result.",
        ],
      },
      {
        id: "tax-benefit-on-a-plot-loan",
        heading: "Is there a tax benefit on a plot loan?",
        paragraphs: [
          "Not while it is only a plot. ICICI Bank says there is no income tax benefit on a land loan.",
          "Things can change once you build. Under Section 22 of the Income-tax Act, 2025, interest on money borrowed to buy or build a home you live in can be deducted up to ₹2 lakh a year. The house must be completed within five years from the end of the tax year in which you borrowed, and you need a certificate from the lender. Otherwise the limit is ₹30,000.",
          "How this applies to a loan first taken for the land depends on your papers and the tax regime you choose. Ask a chartered accountant before you count on it.",
        ],
      },
      {
        id: "repaying-early",
        heading: "Can you repay early without a penalty?",
        paragraphs: [
          "For a floating-rate loan taken by an individual for a non-business purpose, yes. RBI does not allow pre-payment charges on such loans if they were sanctioned or renewed on or after 1 January 2026. This covers part or full payment from any source of money, with no minimum lock-in. Fixed-rate loans can be different, so check your sanction letter.",
        ],
      },
      {
        id: "frequently-asked-questions",
        heading: "Questions buyers ask",
        paragraphs: [],
        useArticleFaqs: true,
      },
    ],
    faqs: [
      {
        question: "Can I get a loan for a plot without a building plan?",
        answer: "ICICI Bank says yes for the land purchase. You arrange the building plan and approvals afterwards. For a construction loan, the bank must have the sanctioned plan.",
      },
      {
        question: "Does JDA approval mean the loan is certain?",
        answer: "No. The bank still checks your income and credit record, the title and the value of the plot.",
      },
      {
        question: "Can I use a plot loan for a shop or commercial plot?",
        answer: "Not a residential plot loan. ICICI Bank says it has a separate product for commercial plots.",
      },
      {
        question: "Which bank is best for a plot loan?",
        answer: "It depends on the plot as well as on you. Compare at least two lenders on the loan share, build deadline, rate and fees for the same plot.",
      },
    ],
    bottomBanner: {
      title: "Need the plot papers for your bank?",
      body: "Ratiwal Dream Estates does not give loans and cannot promise that a bank will approve one. We can help you collect the plot papers your bank asks for.",
      primaryCta: { label: "Ask us about a plot", href: "/contact" },
      exploreLink: { label: "Explore Jaipur plots", href: "/locations/jaipur" },
    },
    disclaimer:
      "This guide is general information, not financial, legal or tax advice. Bank terms change. Confirm them with the lender before you decide.",
    sources: [
      {
        title: "RBI (Commercial Banks – Credit Facilities) Directions, 2025, updated 1 October 2026 (paragraphs 90, 92 and 113)",
        publisher: "Reserve Bank of India",
        url: "https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=13156",
        accessedAt: "2026-12-23",
      },
      {
        title: "RBI (Housing Finance Companies) Directions, 2025, updated 1 October 2026 (definition of housing finance, paragraphs 58 and 181)",
        publisher: "Reserve Bank of India",
        url: "https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12939",
        accessedAt: "2026-12-23",
      },
      {
        title: "RBI (Pre-payment Charges on Loans) Directions, 2025",
        publisher: "Reserve Bank of India",
        url: "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12878",
        publishedAt: "2025-07-02",
        accessedAt: "2026-12-23",
      },
      {
        title: "SBI Realty: loan for plot purchase",
        publisher: "State Bank of India",
        url: "https://homeloans.sbi.bank.in/products/view/realty-home-loan",
        accessedAt: "2026-12-23",
      },
      {
        title: "Plot Loans",
        publisher: "HDFC Bank",
        url: "https://homeloans.hdfc.bank.in/housing-loans/plot-loans",
        accessedAt: "2026-12-23",
      },
      {
        title: "Home loan documents and charges",
        publisher: "HDFC Bank",
        url: "https://homeloans.hdfc.bank.in/checklist/documents-charges",
        accessedAt: "2026-12-23",
      },
      {
        title: "Land Loan",
        publisher: "ICICI Bank",
        url: "https://www.icici.bank.in/personal-banking/loans/home-loan/land-loan",
        accessedAt: "2026-12-23",
      },
      {
        title: "Section 22 of the Income-tax Act, 2025: deductions from income from house property",
        publisher: "Income Tax Department, Government of India",
        url: "https://wm.incometaxindia.gov.in/web/guest/w/section-22-211",
        accessedAt: "2026-12-23",
      },
    ],
  },
];

// Helper functions
export function getAllApprovedArticles(): InsightArticle[] {
  return insights.filter((art) => art.reviewStatus === "approved");
}

export function getFeaturedArticle(): InsightArticle {
  const featured = insights.find((art) => art.featured && art.reviewStatus === "approved");
  return featured || getAllApprovedArticles()[0];
}

export function getArticleBySlug(slug: string): InsightArticle | undefined {
  return insights.find(
    (art) => art.slug.toLowerCase() === slug.toLowerCase() && art.reviewStatus === "approved"
  );
}

export function getRelatedArticles(currentSlug: string, count: number = 3): InsightArticle[] {
  const current = getArticleBySlug(currentSlug);
  if (!current) return [];

  const others = getAllApprovedArticles().filter(
    (art) => art.slug.toLowerCase() !== currentSlug.toLowerCase()
  );

  // Match by relatedArticleSlugs first, then by category
  const explicitRelated = others.filter((art) =>
    current.relatedArticleSlugs?.some((relSlug) => relSlug.toLowerCase() === art.slug.toLowerCase())
  );

  const categoryRelated = others.filter(
    (art) =>
      art.category === current.category &&
      !explicitRelated.some((exp) => exp.slug === art.slug)
  );

  return [...explicitRelated, ...categoryRelated, ...others].slice(0, count);
}

export function getArticlesByCategory(category: string): InsightArticle[] {
  if (!category || category === "all") return getAllApprovedArticles();
  return getAllApprovedArticles().filter(
    (art) => art.category.toLowerCase() === category.toLowerCase()
  );
}

export function getArticlesByLocation(locationSlug: string): InsightArticle[] {
  return getAllApprovedArticles().filter((art) =>
    art.relatedLocationSlugs?.some(
      (loc) => loc.toLowerCase() === locationSlug.toLowerCase()
    )
  );
}
