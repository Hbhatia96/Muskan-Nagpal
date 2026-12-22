function resolveSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "http://localhost:3000";
}

export const SITE = {
  url: resolveSiteUrl(),
  name: "Muskan Nagpal",
  title: "Muskan Nagpal | Kathak Dancer & Choreographer in Delhi",
  description:
    "Muskan Nagpal is a Delhi-based Kathak dancer, choreographer and educator of the Lucknow Gharana, and founder of ArtisticSouls Kalanjali Institute of Dance in GTB Nagar.",
  locale: "en_IN",
  instagram: "https://www.instagram.com/muskannagpal15",
  instituteInstagram: "https://www.instagram.com/artisticsouls_kalanjali",
  email: "muskannagpal15@gmail.com",
  phone: "+917982609827",
};

export const IMG = "/images/site";

const SHARE_IMAGE = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Muskan Nagpal, Kathak dancer and choreographer, mid-twirl in a red skirt and gold dupatta",
};

export function pageMetadata({ title, description = SITE.description, path }) {
  const fullTitle = title ? `${title} | ${SITE.name}` : SITE.title;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: SITE.locale,
      siteName: SITE.name,
      url: path,
      title: fullTitle,
      description,
      images: [SHARE_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [SHARE_IMAGE],
    },
  };
}

const PERSON_ID = `${SITE.url}/#person`;
const INSTITUTE_ID = `${SITE.url}/#institute`;

export function siteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE.url}/#website`,
        url: SITE.url,
        name: SITE.name,
        description: SITE.description,
        inLanguage: "en-IN",
        about: { "@id": PERSON_ID },
      },
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: SITE.name,
        url: SITE.url,
        image: `${SITE.url}${IMG}/portrait-full.png`,
        jobTitle: "Kathak Dancer and Choreographer",
        description: SITE.description,
        email: `mailto:${SITE.email}`,
        telephone: SITE.phone,
        address: { "@type": "PostalAddress", addressLocality: "Delhi", addressCountry: "IN" },
        knowsAbout: ["Kathak", "Lucknow Gharana", "Indian classical dance", "Choreography", "Abhinaya"],
        alumniOf: { "@type": "EducationalOrganization", name: "Kathak Kendra, New Delhi" },
        award: ["CCRT National Scholarship", "Doordarshan B High Grade artist"],
        sameAs: [SITE.instagram],
      },
      {
        "@type": "EducationalOrganization",
        "@id": INSTITUTE_ID,
        name: "ArtisticSouls Kalanjali Institute of Dance",
        description: "A space to learn, express and grow through Kathak.",
        founder: { "@id": PERSON_ID },
        address: {
          "@type": "PostalAddress",
          addressLocality: "GTB Nagar, Delhi",
          addressCountry: "IN",
        },
        sameAs: [SITE.instituteInstagram],
      },
    ],
  };
}

export function profilePageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${SITE.url}/about`,
    name: `About ${SITE.name}`,
    mainEntity: { "@id": PERSON_ID },
  };
}
