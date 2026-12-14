/**
 * Awards and certifications for the "Awards & Certifications" section.
 * Kept separate from portfolio.ts so that file stays exactly as you maintain it.
 * The section also lists every entry in portfolioData.certifications automatically.
 *
 * Source: LinkedIn (Licenses & certifications, and posts), December 2026.
 */

export interface Award {
  title: string;
  subtitle: string;
  issuer: string;
  date: string;
  description: string;
  tags: string[];
}

export interface FeaturedCertification {
  title: string;
  issuer: string;
  issued: string;
  expires?: string;
  credentialUrl?: string;
  description: string;
  skills: string[];
}

export interface Badge {
  name: string;
  issuer: string;
}

export const recognition = {
  awards: [
    {
      title: 'Dot of Fame – Rising Star Award',
      subtitle: 'Technology & Transformation (T&T)',
      issuer: 'Deloitte India',
      date: 'Nov 2026',
      description:
        'Recognised for contributions and performance during my first engagement at Deloitte: a 10-month SAP Greenfield implementation across 5 Go-Live Operating Units, one of India’s largest retail transformations.',
      tags: ['Chargeback SD', 'Contract & Settlement Mgmt', 'Hypercare', 'Functional SPOC'],
    },
  ] as Award[],

  featuredCertifications: [
    {
      title: 'SAP Certified – Joule Studio Developer',
      issuer: 'SAP',
      issued: 'Nov 2026',
      expires: 'Nov 2027',
      credentialUrl: 'https://www.credly.com/badges/93e5d684-0fab-4bfd-bb21-2e0afc45313b',
      description:
        'Building custom AI agents and extending SAP Joule’s capabilities to bridge business processes with intelligent automation.',
      skills: ['SAP Joule', 'Joule Studio', 'Generative AI', 'SAP BTP'],
    },
  ] as FeaturedCertification[],

  /** Label for certifications in portfolio.ts that have no issuer (LinkedIn lists these as Deloitte skill badges). */
  defaultBadgeIssuer: 'Deloitte skill badge',

  /** Extra badges not already in portfolioData.certifications. */
  additionalBadges: [{ name: 'SAP Data Migration', issuer: 'Deloitte skill badge' }] as Badge[],

  /** Navigation entry for the section; inserted after "Impact". */
  nav: { id: 'recognition', label: 'Awards', after: 'impact' },
};
