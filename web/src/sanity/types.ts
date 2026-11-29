import type { PortableTextBlock } from "@portabletext/types";
import type { SanityImageSource } from "@sanity/image-url";

export type NavLink = {
  _type: "page" | "homePage" | "priceList" | "articleIndex";
  title: string;
  slug: string;
};

export type OpeningHoursRow = {
  days: string;
  hours: string;
};

export type SiteSettings = {
  title?: string;
  address?: string;
  latitude?: number;
  longitude?: number;
  telephone?: string;
  email?: string;
  facebookLink?: string;
  twitterLink?: string;
  instagramLink?: string;
  copyrightText?: string;
  licenseNumber?: string;
  licensingAuthority?: string;
  starRating?: number;
  establishedYear?: number;
  reviewsLink?: string;
  creditText?: string;
  creditUrl?: string;
  openingHours?: OpeningHoursRow[];
  openingHoursNote?: string;
  contactSubjects?: string[];
  primaryNavigation?: NavLink[];
};

export type Feature = {
  title?: string;
  image?: SanityImageSource;
  description?: PortableTextBlock[];
};

export type FacilitySection = {
  title: string;
  description?: PortableTextBlock[];
  images?: SanityImageSource[];
};

export type Slide = {
  image?: SanityImageSource;
  caption?: PortableTextBlock[];
};

export type ScheduleItem = {
  heading?: string;
  body?: string;
};

export type HomePage = {
  heroHeadline?: string;
  heroSubtext?: string;
  architectureEyebrow?: string;
  architectureHeading?: string;
  architectureBody?: string;
  architectureImage?: SanityImageSource;
  countryLuxeHeading?: string;
  countryLuxeSubtext?: string;
  featuresList?: Feature[];
  whatsappHeading?: string;
  whatsappSubtext?: string;
  whatsappChecklist?: string[];
  ctaHeading?: string;
  ctaSubtext?: string;
};

export type ContentPanel = {
  heading?: string;
  content?: PortableTextBlock[];
};

export type Page = {
  title: string;
  heroSubtext?: string;
  bodyText?: PortableTextBlock[];
  contentPanels?: ContentPanel[];
  featuresList?: Feature[];
  facilities?: FacilitySection[];
  bookingNotice?: string;
  stayChecklist?: string[];
  dailySchedule?: ScheduleItem[];
  showMap?: boolean;
  isMembersOnly?: boolean;
  isContactPage?: boolean;
  recipientEmailAddress?: string;
  emailSubject?: string;
  thankYouSlug?: string;
};

export type PriceRow = {
  label?: string;
  price?: string;
  notes?: string;
};

export type PriceList = {
  title?: string;
  mainContent?: PortableTextBlock[];
  tableTitle?: string;
  rows?: PriceRow[];
};

export type ArticleIndex = {
  title?: string;
  bodyText?: PortableTextBlock[];
  pageSize?: number;
};

export type ArticleSummary = {
  title: string;
  slug: string;
  articleDate: string;
  articleSummary?: string;
  image?: SanityImageSource;
};

export type Article = {
  title: string;
  articleDate: string;
  articleSummary?: string;
  body?: PortableTextBlock[];
  image?: SanityImageSource;
};

export type Testimonial = {
  _id: string;
  quote: string;
  author: string;
  dogName?: string;
  rating?: number;
  source?: string;
  date?: string;
};

export type Faq = {
  _id: string;
  question: string;
  answer?: PortableTextBlock[];
  category?: string;
};
