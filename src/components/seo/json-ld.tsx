import { config } from "@/data/config";

const JsonLd = () => {
  const person = {
    "@type": "Person",
    "@id": `${config.site}/#person`,
    name: config.author,
    alternateName: config.alternateNames,
    url: config.site,
    image: config.profileImageUrl,
    email: config.email,
    telephone: config.phone,
    jobTitle: config.jobTitle,
    description: config.description.short,
    sameAs: config.sameAs,
    knowsAbout: [
      "Full-Stack Development",
      "React",
      "Next.js",
      "Node.js",
      "Python",
      "Generative AI",
      "RAG",
      "LangChain",
      "FastAPI",
    ],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Alliance University",
    },
  };

  const website = {
    "@type": "WebSite",
    "@id": `${config.site}/#website`,
    url: config.site,
    name: config.author,
    alternateName: ["Amaan Saify Portfolio", "Amaan Portfolio"],
    description: config.description.short,
    publisher: { "@id": `${config.site}/#person` },
    inLanguage: "en-IN",
  };

  const profilePage = {
    "@type": "ProfilePage",
    "@id": `${config.site}/#profilepage`,
    url: config.site,
    name: config.title,
    isPartOf: { "@id": `${config.site}/#website` },
    about: { "@id": `${config.site}/#person` },
    mainEntity: { "@id": `${config.site}/#person` },
  };

  const graph = {
    "@context": "https://schema.org",
    "@graph": [person, website, profilePage],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
};

export default JsonLd;
