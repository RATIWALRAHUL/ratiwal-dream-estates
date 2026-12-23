export type PropertyType =
  | "Residential Plot"
  | "Commercial Plot"
  | "Industrial Plot"
  | "Farm Land"
  | "Villa"
  | "Apartment"
  | "Other";
export type PropertyStatus = "Available" | "Sold Out" | "Upcoming" | "Limited" | "Reserved" | "Unavailable";

export interface PropertyVideo {
  url: string;
  posterUrl?: string;
  altText: string;
  caption?: string;
  width?: number;
  height?: number;
}

export interface PlotOption {
  id: string;
  label: string;
  plotNumber?: string;
  widthFt: number;
  lengthFt: number;
  areaSqYd: number;
  areaSqFt: number;
  ratePerSqYd: number;
  basePriceLabel: string;
  /** Only set when the facing is stored for the plot. Never defaulted: unknown facing is not shown. */
  facing?: "North" | "East" | "North-East" | "West" | "South" | "Dual Road Frontage" | "Other";
  isCorner: boolean;
  status: "Available" | "Limited" | "Reserved" | "Sold" | "On Request" | "Unavailable";
}

export interface PropertyAmenity {
  name: string;
  category: string;
  status: "Available" | "Under Development" | "Planned";
  description?: string;
}

export interface PropertyDocumentItem {
  name: string;
  type: string;
  status: "Available" | "Reviewed" | "On request" | "Verification in Progress" | "Not Applicable";
  publicFileUrl?: string;
  description: string;
}

export interface MasterplanInfo {
  title: string;
  imageUrl: string;
  fileUrl: string;
  fileSize: string;
  version: string;
  approvalAuthority: string;
}

export interface BrochureInfo {
  title: string;
  fileUrl: string;
  fileSize: string;
  fileType: "PDF";
  lastUpdated: string;
}

export interface ReraInfo {
  reraNumber: string;
  authorityName: string;
  registrationStatus: "Registered & Verified" | "Exempted / Pre-RERA" | "Registration in Progress" | string;
  portalUrl: string;
  promoterName?: string;
  projectStatus?: "IN_PROGRESS" | "COMPLETED";
  completionDate?: string;
  checkedAt?: string;
}

export interface PropertyCoordinates {
  latitude: number;
  longitude: number;
}

export interface Property {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  location: string; // Specific area, e.g. "Ajmer Road"
  city: string; // e.g. "Jaipur"
  state: string; // e.g. "Rajasthan"
  /** verificationStatus === "VERIFIED". Generic trust copy ("Clear Freehold Title", "Verified Listing") is shown only when true. */
  verified: boolean;
  /** Slug of the property's Location, for the link to its location guide. */
  locationSlug?: string;
  /** Stored SEO title to use exactly as written (database seo.metaTitleExact). Otherwise the title is generated. */
  seoTitleExact?: string;
  propertyType: PropertyType;
  plotSizes: string[]; // e.g. ["100 Sq. Yds", "200 Sq. Yds"]
  priceLabel: string; // e.g. "₹28.5 Lakhs Onwards"
  /** Owner-supplied approximate price. Absent = "Price on request". Never put in structured data. */
  approxPrice?: { label: string; asOf: string };
  /** Starting price in INR; set ONLY when the price is publicly shown (never for "Price on Request"). Drives Offer schema. */
  publicPriceInr?: number;
  images: string[];
  /** Descriptive alt text per image (same order as `images`), from the media record; "" when none. */
  imageAlts?: string[];
  /** Videos from the media records (type VIDEO), shown in the gallery after the photos. */
  videos?: PropertyVideo[];
  highlights: string[];
  connectivity: string[];
  nearbyLandmarks: string[];
  futureDevelopment?: string[];
  approvalAuthority?: string; // e.g. "JDA", "ADA", "MMRDA"
  approvalDetails?: string; // Approval or RERA registry numbers (if verified)
  documentation?: string[]; // Required paperwork, certificates
  investmentPerspective?: string; // Rationale for investment
  featured: boolean;
  status: PropertyStatus;
  createdAt: string;
  updatedAt: string;

  // Rich Structured Data Enhancements
  coordinates?: PropertyCoordinates;
  plotOptions?: PlotOption[];
  amenitiesList?: PropertyAmenity[];
  documentsList?: PropertyDocumentItem[];
  masterplan?: MasterplanInfo;
  brochure?: BrochureInfo;
  reraInfo?: ReraInfo;
  possessionTimeline?: string;
  totalTownshipArea?: string;
}
