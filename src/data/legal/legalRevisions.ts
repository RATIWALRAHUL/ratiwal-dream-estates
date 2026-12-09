import type { LegalPageData, LegalSectionItem } from "@/types/legal";
import { siteConfig } from "@/config/site";
import { termsOfServiceData } from "./termsOfServiceData";
import { disclaimerData } from "./disclaimerData";
import { privacyPolicyData } from "./privacyPolicyData";

/**
 * PROPOSED revisions of the Terms of Service, Disclaimer and Privacy Policy.
 *
 * NOT APPROVED LEGAL TEXT. Shown on the site only when NEXT_PUBLIC_LEGAL_REVISION_APPROVED=true (src/config/legal.ts).
 * Built from the published documents plus the owner's Terms & Conditions draft (docs/legal-review/01-...), so that no
 * existing provision and no draft provision is dropped. Every difference from the published text, and every item that
 * still needs counsel or owner approval, is listed in docs/legal-review/04-clause-by-clause-change-report.md.
 */

const REVISION_DATE = "December 9, 2026";

function byId(data: LegalPageData, id: string): LegalSectionItem {
  const section = data.sections.find((s) => s.id === id);
  if (!section) throw new Error(`legalRevisions: section "${id}" not found in ${data.slug}`);
  return section;
}

/** Section numbers follow the final order so inserted clauses never leave gaps. */
function renumber(sections: LegalSectionItem[]): LegalSectionItem[] {
  return sections.map((s, i) => ({ ...s, sectionNumber: String(i + 1).padStart(2, "0") }));
}

const NON_LIMITING = {
  title: "What this does not limit",
  paragraphs: [
    "Nothing in these Terms excludes or limits liability that cannot legally be excluded, including applicable liability for fraud, misleading representations, statutory violations or other legally actionable conduct.",
    "The existence of a website disclaimer does not remove mandatory obligations imposed by law.",
  ],
};

/* ------------------------------------------------------------------------------------------------ Terms */

const T = termsOfServiceData;

export const termsOfServiceRevisionData: LegalPageData = {
  ...T,
  title: "Terms & Conditions",
  lastUpdated: REVISION_DATE,
  summary:
    "These Terms of Service govern your use of the Ratiwal Dream Estates website, digital advisory tools, consultation portals, and related land advisory services. They apply together with the rights and protections that Indian law gives you.",
  sections: renumber([
    {
      ...byId(T, "acceptance-of-terms"),
      paragraphs: [
        byId(T, "acceptance-of-terms").paragraphs[0],
        "By submitting an enquiry, requesting a site visit or consultation, or otherwise engaging our advisory services, you confirm that you have read these Terms and our Privacy Policy and agree to them for that engagement. Using the website is subject to these Terms, but browsing alone does not give us your consent to marketing communications or to any use of your personal data beyond what is needed to operate the website. If you do not agree with any provision herein, you must discontinue use of the website.",
      ],
    },
    {
      id: "introduction-statutory-precedence",
      sectionNumber: "",
      title: "Our Role & Precedence of Applicable Law",
      paragraphs: [
        "These Terms & Conditions govern the use of the Ratiwal Dream Estates website and related property consultancy services.",
        "Ratiwal Dream Estates provides property discovery, real estate consultancy, site-visit coordination and related advisory assistance.",
        "Where we act as an intermediary for third-party properties, the property owner or developer remains a separate party to the transaction.",
        "Nothing in these Terms overrides responsibilities imposed under applicable real estate, consumer protection or other Indian laws.",
        "If any provision of these Terms conflicts with a right or protection that applicable law gives you, including under RERA and consumer protection law, the law prevails and the provision applies only to the extent the law permits.",
      ],
    },
    byId(T, "website-purpose"),
    {
      ...byId(T, "advisory-scope"),
      bullets: [
        ...(byId(T, "advisory-scope").bullets ?? []),
        "Property discovery, enquiry handling and site-visit coordination",
      ],
    },
    byId(T, "user-eligibility"),
    {
      ...byId(T, "property-information"),
      paragraphs: [
        ...byId(T, "property-information").paragraphs,
        "We aim to provide accurate and reasonably current property information. Property prices, sizes, locations, approvals, availability, specifications and possession-related information should be verified against current documents before making a purchase decision.",
        "Where we become aware of material inaccuracies, we will take appropriate steps to investigate and correct or withdraw the information.",
      ],
    },
    {
      id: "project-registration-approvals",
      sectionNumber: "",
      title: "Project Registration & Approvals",
      paragraphs: [
        "Applicable RERA registration and advertisement requirements must be satisfied before promoting or facilitating transactions in regulated projects.",
        "Project registration details must refer to the correct project and phase.",
        "Customers should verify project registration and applicable official documents through the relevant regulatory authority.",
        "RERA registration does not independently establish clear title, guarantee investment returns or confirm completion of every project component.",
        "Summaries of a project on this website do not replace the registration number, approvals and other disclosures that apply to that project's own advertisement or prospectus.",
        "For Rajasthan projects:",
      ],
      callout: {
        type: "rera",
        title: "Rajasthan RERA",
        text: "Official Rajasthan RERA portal:",
        link: { label: "https://rera.rajasthan.gov.in/", href: "https://rera.rajasthan.gov.in/" },
      },
    },
    byId(T, "developer-relationship"),
    {
      ...byId(T, "pricing-quotations"),
      paragraphs: [
        ...byId(T, "pricing-quotations").paragraphs,
        "Property prices and charges must be communicated accurately. Where prices are indicative, they will be identified as such.",
        "No payment is taken through this website.",
        "Website enquiries do not authorize us to collect property booking amounts. Any property payment must follow the applicable legal requirements and verified written transaction documentation.",
        "Customers should verify the payee, purpose and authorized payment details before transferring money. Where the law restricts advance collections or requires an agreement for sale, those requirements take precedence over website terms.",
      ],
    },
    {
      ...byId(T, "consultation-site-visits"),
      paragraphs: [
        "Submitting an online enquiry or requesting a site visit does not create a property allotment, reservation, sale agreement or transfer of ownership.",
        ...byId(T, "consultation-site-visits").paragraphs,
        "Site visits are subject to confirmation, availability and any terms communicated before the visit.",
        "Any applicable site-visit or consultancy charge must be disclosed before the customer agrees to the paid service.",
      ],
    },
    {
      id: "fees-brokerage-charges",
      sectionNumber: "",
      title: "Brokerage, Consultancy Charges & Fees",
      paragraphs: [
        "Any applicable brokerage, consultancy charge, tax or other material fee must be disclosed before the customer becomes obligated to pay it.",
        "We will not impose undisclosed service charges.",
        "Ratiwal Dream Estates does not charge customers any brokerage, consultancy or site-visit fee. If this changes, the charge will be disclosed in writing before you are asked to pay it.",
      ],
    },
    {
      id: "refunds-cancellations",
      sectionNumber: "",
      title: "Refunds & Cancellations",
      paragraphs: [
        "Refunds and cancellation rights depend on the nature of the payment, the responsible contracting party, the relevant written agreement and applicable statutory protections.",
        "No blanket non-refundable condition applies merely because a customer accessed the website or submitted an enquiry.",
        "Where Ratiwal Dream Estates independently charges for a service, the relevant cancellation and refund terms must be communicated before payment.",
        "Statutory rights to refunds, compensation or other remedies remain unaffected.",
        "Because no fee is charged for our consultation, site-visit or brokerage services, there is nothing to refund for them. A payment made to a developer or landowner is governed by your agreement with that party and applicable law.",
      ],
    },
    byId(T, "third-party-services"),
    byId(T, "intellectual-property"),
    {
      ...byId(T, "prohibited-use"),
      subSections: [
        {
          title: "User responsibilities and what they do not restrict",
          paragraphs: [
            "Users should provide accurate information and must not misuse the website, impersonate another person, attempt unauthorized system access or submit fraudulent enquiries.",
            "This does not restrict lawful requests for information, criticism, complaints or regulatory reporting.",
          ],
        },
      ],
    },
    {
      id: "images-representations",
      sectionNumber: "",
      title: "Images & Representations",
      paragraphs: [
        "Photographs, renders, maps and illustrations must not materially misrepresent a project's actual status.",
        "Conceptual images and proposed amenities should be identified as such.",
        "Approved layouts, possession claims and development timelines must be supported by appropriate current documentation.",
      ],
    },
    byId(T, "no-guarantee-transaction"),
    {
      ...byId(T, "no-guarantee-returns"),
      paragraphs: [
        ...byId(T, "no-guarantee-returns").paragraphs,
        "Property values and market conditions may change.",
        "Ratiwal Dream Estates does not guarantee future property appreciation, rental yields, resale opportunities or investment returns.",
        "Any financial projections or market opinions must be presented with their assumptions and limitations.",
      ],
    },
    {
      id: "property-transactions-due-diligence",
      sectionNumber: "",
      title: "Property Transactions & Due Diligence",
      paragraphs: [
        "Property transactions are governed by the applicable law and relevant executed agreements.",
        "Customers should examine property title, approved plans, land-use permissions, encumbrances, applicable registration details and material transaction terms before committing funds.",
        "Our advisory services do not replace independent legal due diligence or mandatory statutory disclosures.",
      ],
    },
    {
      id: "personal-information",
      sectionNumber: "",
      title: "Personal Information",
      paragraphs: [
        "Personal information submitted through the website will be handled according to our Privacy Policy and applicable law.",
        "Submitting a property enquiry does not automatically authorize unrelated promotional marketing.",
        "Optional marketing preferences will be managed according to applicable consent and communication requirements.",
      ],
    },
    {
      ...byId(T, "limitation-of-liability"),
      paragraphs: [
        "To the maximum extent permitted by applicable Indian law, and subject to the paragraph below, Ratiwal Dream Estates, its partners, consultants, directors, and employees shall not be liable for any direct, indirect, incidental, consequential, punitive, or special damages arising out of:",
      ],
      subSections: [NON_LIMITING],
    },
    {
      ...byId(T, "indemnification"),
      paragraphs: [
        "To the extent permitted by applicable law, and without affecting any statutory right you have as a consumer, you agree to indemnify, defend, and hold harmless Ratiwal Dream Estates, its partners, affiliates, and representatives from and against any claims, liabilities, damages, losses, costs, or legal expenses arising from your violation of these Terms, submission of inaccurate data, or infringement of third-party rights.",
      ],
    },
    byId(T, "suspension-termination"),
    {
      id: "statutory-rights-complaints",
      sectionNumber: "",
      title: "Complaints & Statutory Rights",
      paragraphs: [
        "Customers may contact Ratiwal Dream Estates regarding incorrect listings, service concerns, payments, privacy issues or other disputes. Complaints will be reviewed and escalated where appropriate.",
        "Nothing in these Terms prevents customers from contacting Rajasthan RERA, consumer commissions, courts or other competent authorities.",
        "Nothing in these Terms limits remedies available under applicable RERA legislation, consumer protection law, contract law or other applicable laws.",
      ],
      bullets: [`Email: ${siteConfig.contact.email}`, `Phone: ${siteConfig.agent.displayPhone}`],
    },
    {
      ...byId(T, "amendments-to-terms"),
      paragraphs: [
        "These Terms may be updated to reflect changes in law, business practices or website services. The updated version will be posted on this page with a revised 'Last Updated' date.",
        "Material changes will be communicated where legally required.",
        "Updated terms will apply according to applicable law and valid contractual arrangements.",
      ],
    },
    {
      ...byId(T, "governing-law-jurisdiction"),
      paragraphs: [
        byId(T, "governing-law-jurisdiction").paragraphs[0],
        "These Terms are governed by applicable Indian law.",
        "In the event of any dispute, claim, or controversy arising out of or in connection with these Terms or your interaction with Ratiwal Dream Estates, the parties shall attempt amicable resolution. If unresolved, and subject to the mandatory statutory jurisdiction and remedies described in the next paragraph, the courts situated in Jaipur, Rajasthan, India shall have jurisdiction over contractual disputes arising out of these Terms.",
        "Disputes will be subject to the jurisdiction of the competent authority, commission, tribunal or court under applicable law. Any contractual forum-selection clause remains subject to mandatory statutory jurisdiction and remedies.",
      ],
    },
    {
      ...byId(T, "contact-information"),
      callout: {
        ...byId(T, "contact-information").callout!,
        text: "These Terms of Service govern digital usage and advisory coordination. Transaction-specific terms are set out in the written agreement between you and the developer or landowner.",
      },
    },
  ]),
};

/* -------------------------------------------------------------------------------------------- Disclaimer */

const D = disclaimerData;

export const disclaimerRevisionData: LegalPageData = {
  ...D,
  lastUpdated: REVISION_DATE,
  sections: D.sections.map((s) => {
    switch (s.id) {
      case "general-disclaimer":
        return {
          ...s,
          paragraphs: [
            ...s.paragraphs,
            "These statements apply to the extent permitted by applicable law and do not affect rights that cannot be excluded.",
          ],
        };
      case "rera-compliance-notice":
        return {
          ...s,
          paragraphs: [
            ...s.paragraphs,
            "Information on this website does not replace the registration number, approvals and other disclosures that apply to a project's own advertisement or prospectus. Check the project's registration record on the official RERA portal.",
          ],
        };
      case "limitation-of-responsibility":
        return {
          ...s,
          paragraphs: [
            "To the extent permitted by applicable law, Ratiwal Dream Estates, its partners, consultants, or affiliates shall not be held liable for any loss, damage, expense, or financial setback arising out of reliance upon information published on this website or decisions taken based on preliminary digital communications.",
          ],
          subSections: [NON_LIMITING],
        };
      case "user-acknowledgement":
        return {
          ...s,
          paragraphs: [
            "By requesting consultancy assistance, submitting an enquiry or downloading a project dossier, you acknowledge that you have read this Disclaimer, understand the independent advisory nature of our services, and agree to conduct your own independent due diligence. Browsing this website alone does not constitute consent to marketing communications.",
          ],
        };
      default:
        return s;
    }
  }),
};

/* ----------------------------------------------------------------------------------------- Privacy Policy */

const P = privacyPolicyData;

export const privacyPolicyRevisionData: LegalPageData = {
  ...P,
  lastUpdated: REVISION_DATE,
  sections: P.sections.map((s) => {
    switch (s.id) {
      case "introduction":
        return {
          ...s,
          paragraphs: [
            s.paragraphs[0],
            s.paragraphs[1],
            "Please read this policy carefully. When you submit a form or contact us, we use the details you give us for the purpose stated at that point, in accordance with the Digital Personal Data Protection Act, 2023 (DPDP Act) and applicable Indian information technology regulations. Browsing the website alone does not give us consent to any use of your personal data beyond what is needed to operate the website and keep it secure (see Sections 06 and 07).",
          ],
        };
      case "whatsapp-communication":
        return {
          ...s,
          paragraphs: [
            s.paragraphs[0],
            s.paragraphs[1],
            "When you start a conversation with us on WhatsApp, we will reply and send the project brochures, masterplans, geolocation pins and consultation updates you ask for. This does not authorize promotional messages. You may tell us to stop at any time by messaging 'STOP' or informing your designated advisor.",
          ],
        };
      case "consent-preferences":
        return {
          ...s,
          paragraphs: [
            ...s.paragraphs,
            "Submitting an enquiry or site-visit request authorizes us to use your details to respond to that request. It does not authorize unrelated promotional marketing. Marketing messages, including the newsletter, are sent only where you have separately opted in.",
          ],
        };
      case "policy-updates":
        return {
          ...s,
          paragraphs: [
            s.paragraphs[0],
            "The updated version will be posted on this page with a revised 'Last Updated' date. Material changes will be communicated where legally required.",
          ],
        };
      default:
        return s;
    }
  }),
};
