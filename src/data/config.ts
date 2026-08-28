const config = {
  title: "Amaan Saify | Full-Stack Developer",
  titleTemplate: "%s | Amaan Saify",
  description: {
    long: "Official portfolio of Amaan Saify (Amaan) — full-stack developer specializing in scalable web apps, Generative AI & RAG systems, and polished client websites. Explore projects, experience, and get in touch.",
    short:
      "Amaan Saify (Amaan) — full-stack developer building scalable web apps, AI systems, and production-ready client sites.",
  },
  keywords: [
    "Amaan Saify",
    "Amaan",
    "Amaan Saify portfolio",
    "Amaan Saify developer",
    "Amaan Saify full stack",
    "Amaans04",
    "amaan saify github",
    "amaan saify linkedin",
    "full-stack developer",
    "web developer India",
    "Generative AI",
    "RAG",
    "LangChain",
    "React",
    "Next.js",
    "Node.js",
    "Python",
    "FastAPI",
    "Alliance University",
  ],
  author: "Amaan Saify",
  alternateNames: ["Amaan", "Amaans04", "Amaan Saify"],
  jobTitle: "Full-Stack Developer",
  email: "amaansaify64@gmail.com",
  phone: "+91-9019850972",
  site: "https://amaansaify.in",
  locale: "en_IN",
  resume: "/assets/amaan-saify-resume.pdf",
  profileImage: "/assets/me.jpg",

  githubUsername: "Amaans04",
  githubRepo: "",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  get profileImageUrl() {
    return this.site + this.profileImage;
  },
  social: {
    twitter: "",
    linkedin: "https://www.linkedin.com/in/amaan-saify",
    instagram: "",
    facebook: "",
    github: "https://github.com/Amaans04",
    leetcode: "https://leetcode.com/u/Amaans_04",
  },
  get sameAs() {
    return [
      this.social.github,
      this.social.linkedin,
      this.social.leetcode,
    ].filter(Boolean);
  },
};
export { config };
