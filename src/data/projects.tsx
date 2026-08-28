import { Button } from "@/components/ui/button";
import { TypographyP } from "@/components/ui/typography";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";
import { RiNextjsFill, RiNodejsFill, RiReactjsFill } from "react-icons/ri";
import {
  SiJavascript,
  SiMongodb,
  SiPython,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";

const BASE_PATH = "/assets/projects-screenshots/client";

const ProjectsLinks = ({ live, repo }: { live: string; repo?: string }) => {
  if (!live && !repo) return null;
  return (
    <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8">
      {live && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_blank"
          href={live}
        >
          <Button variant={"default"} size={"sm"}>
            Visit Website
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
      {repo && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_blank"
          href={repo}
        >
          <Button variant={"default"} size={"sm"}>
            Github
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};

const PROJECT_SKILLS = {
  next: {
    title: "Next.js",
    bg: "black",
    fg: "white",
    icon: <RiNextjsFill />,
  },
  react: {
    title: "React",
    bg: "black",
    fg: "white",
    icon: <RiReactjsFill />,
  },
  node: {
    title: "Node.js",
    bg: "black",
    fg: "white",
    icon: <RiNodejsFill />,
  },
  js: {
    title: "JavaScript",
    bg: "black",
    fg: "white",
    icon: <SiJavascript />,
  },
  ts: {
    title: "TypeScript",
    bg: "black",
    fg: "white",
    icon: <SiTypescript />,
  },
  tailwind: {
    title: "Tailwind",
    bg: "black",
    fg: "white",
    icon: <SiTailwindcss />,
  },
  python: {
    title: "Python",
    bg: "black",
    fg: "white",
    icon: <SiPython />,
  },
  mongo: {
    title: "MongoDB",
    bg: "black",
    fg: "white",
    icon: <SiMongodb />,
  },
  vercel: {
    title: "Vercel",
    bg: "black",
    fg: "white",
    icon: <SiVercel />,
  },
};

export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode | any;
  github?: string;
  live: string;
};

const webSkills = {
  frontend: [
    PROJECT_SKILLS.js,
    PROJECT_SKILLS.react,
    PROJECT_SKILLS.tailwind,
  ],
  backend: [PROJECT_SKILLS.node],
};

const projects: Project[] = [
  {
    id: "featherwood",
    category: "Client website",
    title: "Featherwood",
    src: `${BASE_PATH}/featherwood.jpg`,
    screenshots: ["featherwood.jpg"],
    skills: webSkills,
    live: "https://www.featherwood.in/",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono">
            Marketing site for Featherwood — a polished, responsive brand
            experience focused on clarity, conversion, and performance.
          </TypographyP>
          <ProjectsLinks live={this.live} />
        </div>
      );
    },
  },
  {
    id: "zeenpipeline",
    category: "Client website",
    title: "Zeen Pipeline",
    src: `${BASE_PATH}/zeenpipeline.jpg`,
    screenshots: ["zeenpipeline.jpg"],
    skills: webSkills,
    live: "https://www.zeenpipeline.com/",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono">
            Corporate web presence for Zeen Pipeline — clean layout, strong brand
            hierarchy, and a mobile-first experience.
          </TypographyP>
          <ProjectsLinks live={this.live} />
        </div>
      );
    },
  },
  {
    id: "promec",
    category: "Client website",
    title: "Promec",
    src: `${BASE_PATH}/promec.jpg`,
    screenshots: ["promec.jpg"],
    skills: {
      frontend: [
        PROJECT_SKILLS.js,
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.vercel,
      ],
      backend: [],
    },
    live: "https://www.promec.qa/",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono">
            Product/marketing site for Promec (Qatar) with a modern UI,
            responsive sections, and a clear brand presence.
          </TypographyP>
          <ProjectsLinks live={this.live} />
        </div>
      );
    },
  },
  {
    id: "rsdharmendra",
    category: "Client website",
    title: "RSD Harmendra",
    src: `${BASE_PATH}/rsdharmendra.jpg`,
    screenshots: ["rsdharmendra.jpg"],
    skills: webSkills,
    live: "https://www.rsdharmendra.in/",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono">
            Business website for RSD Harmendra — clean layout, clear service
            messaging, and a mobile-friendly experience.
          </TypographyP>
          <ProjectsLinks live={this.live} />
        </div>
      );
    },
  },
  {
    id: "hutaibmachinery",
    category: "Client website",
    title: "Hutaib Machinery",
    src: `${BASE_PATH}/hutaibmachinery.jpg`,
    screenshots: ["hutaibmachinery.jpg"],
    skills: webSkills,
    live: "https://www.hutaibmachinery.com/",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono">
            Industrial brand website for Hutaib Machinery — product-focused
            presentation with a responsive, conversion-ready layout.
          </TypographyP>
          <ProjectsLinks live={this.live} />
        </div>
      );
    },
  },
  {
    id: "thecardetailing",
    category: "Client website",
    title: "The Car Detailing",
    src: `${BASE_PATH}/thecardetailing.jpg`,
    screenshots: ["thecardetailing.jpg"],
    skills: webSkills,
    live: "https://www.thecardetailing.in/",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono">
            Business website for a car detailing brand — service highlights,
            visual storytelling, and a conversion-focused layout.
          </TypographyP>
          <ProjectsLinks live={this.live} />
        </div>
      );
    },
  },
  {
    id: "moaiveg",
    category: "Client website",
    title: "Moai Veg",
    src: `${BASE_PATH}/moaiveg.jpg`,
    screenshots: ["moaiveg.jpg"],
    skills: webSkills,
    live: "http://moaiveg.com/",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono">
            Brand website for Moai Veg — fresh product presentation and a
            responsive browsing experience.
          </TypographyP>
          <ProjectsLinks live={this.live} />
        </div>
      );
    },
  },
  {
    id: "eatrepeatindia",
    category: "F&B website",
    title: "Eat Repeat India",
    src: `${BASE_PATH}/eatrepeatindia.jpg`,
    screenshots: ["eatrepeatindia.jpg"],
    skills: webSkills,
    live: "https://www.eatrepeatindia.com/",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono">
            Hospitality brand site for Eat Repeat India — appetite-led visuals
            and a smooth, mobile-friendly browsing flow.
          </TypographyP>
          <ProjectsLinks live={this.live} />
        </div>
      );
    },
  },
  {
    id: "macawbystories",
    category: "Hospitality",
    title: "Macaw by Stories",
    src: `${BASE_PATH}/macawbystories.jpg`,
    screenshots: ["macawbystories.jpg"],
    skills: webSkills,
    live: "https://macawbystoriesindia.com/",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono">
            Restaurant/hospitality website for Macaw by Stories — immersive brand
            storytelling and clear calls to action.
          </TypographyP>
          <ProjectsLinks live={this.live} />
        </div>
      );
    },
  },
  {
    id: "storiesbrewery",
    category: "Hospitality",
    title: "Stories Brewery",
    src: `${BASE_PATH}/storiesbrewery.jpg`,
    screenshots: ["storiesbrewery.jpg"],
    skills: webSkills,
    live: "https://storiesbrewery.com/",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono">
            Brand site for Stories Brewery — atmosphere-first design with
            responsive layouts across devices.
          </TypographyP>
          <ProjectsLinks live={this.live} />
        </div>
      );
    },
  },
  {
    id: "storiesbarandkitchen",
    category: "Hospitality",
    title: "Stories Bar & Kitchen",
    src: `${BASE_PATH}/storiesbarandkitchen.jpg`,
    screenshots: ["storiesbarandkitchen.jpg"],
    skills: webSkills,
    live: "https://storiesbarandkitchen.com/",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono">
            Website for Stories Bar &amp; Kitchen — menu-forward presentation and
            a polished dining brand experience.
          </TypographyP>
          <ProjectsLinks live={this.live} />
        </div>
      );
    },
  },
  {
    id: "fernwaybystories",
    category: "Hospitality",
    title: "Fernway by Stories",
    src: `${BASE_PATH}/fernwaybystories.jpg`,
    screenshots: ["fernwaybystories.jpg"],
    skills: webSkills,
    live: "https://fernwaybystories.com/",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono">
            Hospitality website for Fernway by Stories — elegant visuals and a
            calm, premium browsing feel.
          </TypographyP>
          <ProjectsLinks live={this.live} />
        </div>
      );
    },
  },
  {
    id: "storiesloungedubai",
    category: "Hospitality",
    title: "Stories Lounge Dubai",
    src: `${BASE_PATH}/storiesloungedubai.jpg`,
    screenshots: ["storiesloungedubai.jpg"],
    skills: webSkills,
    live: "https://storiesloungedubai.com/",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono">
            Lounge website for Stories Lounge Dubai — international brand
            presence with a refined, responsive UI.
          </TypographyP>
          <ProjectsLinks live={this.live} />
        </div>
      );
    },
  },
  {
    id: "drsheesha",
    category: "Client website",
    title: "Dr Sheesha",
    src: `${BASE_PATH}/drsheesha.jpg`,
    screenshots: ["drsheesha.jpg"],
    skills: webSkills,
    live: "https://drsheesha.com/",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono">
            Brand website for Dr Sheesha — bold product presentation and a
            conversion-oriented landing experience.
          </TypographyP>
          <ProjectsLinks live={this.live} />
        </div>
      );
    },
  },
  {
    id: "kadakeggs",
    category: "E-commerce website",
    title: "Kadak Eggs",
    src: `${BASE_PATH}/kadakeggs.jpg`,
    screenshots: ["kadakeggs.jpg"],
    skills: webSkills,
    live: "https://www.kadakeggs.in/",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono">
            E-commerce site for Kadak Eggs — premium Kadaknath egg delivery across
            Bengaluru with product packs, subscriptions, and WhatsApp ordering.
          </TypographyP>
          <ProjectsLinks live={this.live} />
        </div>
      );
    },
  },
];

export default projects;
