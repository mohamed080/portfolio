/**
 * JSON-LD structured data (schema.org) for search engines.
 *
 * Only facts that are true and visible on the page:
 * - Person: who I am, where, what I work with, education, profiles
 * - WebSite: the portfolio itself, in English and Arabic
 */

const SITE_URL = "https://portfolio-ma-rouge.vercel.app";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Mohamed Ayman",
  url: SITE_URL,
  image: `${SITE_URL}/images/profile.jpg`,
  jobTitle: "Full-Stack Developer (Frontend-focused)",
  description:
    "Frontend-focused Full-Stack Developer in Cairo, Egypt, working with React, Next.js, TypeScript, Node.js and MongoDB.",
  email: "mailto:mohayman080@gmail.com",
  nationality: "Egyptian",
  knowsAbout: [
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Tailwind CSS",
    "Node.js",
    "Express.js",
    "MongoDB",
    "REST APIs",
    "Frontend Development",
    "Full-Stack Development",
  ],
  knowsLanguage: ["ar", "en"],
  alumniOf: [
    {
      "@type": "CollegeOrUniversity",
      name: "Mansoura University",
    },
    {
      "@type": "EducationalOrganization",
      name: "National Telecommunication Institute (NTI)",
    },
  ],
  sameAs: [
    "https://github.com/mohamed080",
    "https://www.linkedin.com/in/mohamedayman13/",
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Cairo",
    addressCountry: "EG",
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Mohamed Ayman — Portfolio",
  url: SITE_URL,
  description:
    "Portfolio of Mohamed Ayman, a frontend-focused Full-Stack Developer working with React, Next.js, TypeScript and Node.js.",
  author: {
    "@type": "Person",
    name: "Mohamed Ayman",
  },
  inLanguage: ["en", "ar"],
};

export default function JsonLd() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  );
}
