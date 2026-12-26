export type ProjectItem = {
  id: string;
  title: string;
  category: string;
  description: string;
  url: string;
};

export const projects: ProjectItem[] = [
  {
    id: "bali-dining",
    title: "Bali Dining Guide",
    category: "Travel & Dining",
    description: "A curated guide to memorable restaurants across the island.",
    url: "https://www.discoverbalidining.my.id/",
  },
  {
    id: "isola-wine",
    title: "Isola Wine",
    category: "Winery",
    description: "The story and wines of a boutique winery in North Bali.",
    url: "https://isola-wine.vercel.app/",
  },
  {
    id: "radye-portfolio",
    title: "Radea Portfolio",
    category: "Personal Portfolio",
    description: "A showcase of front-end development and cybersecurity work.",
    url: "https://radye-portfolio.vercel.app/",
  },
  {
    id: "balco-coffee",
    title: "Balco Coffee",
    category: "Coffee Shop",
    description: "A warm digital home for a coffee brand.",
    url: "https://balcocoffe.vercel.app/",
  },
  {
    id: "spmb",
    title: "SPMB SMK TI Bali Global Badung",
    category: "School Admissions",
    description: "An online new student admission system.",
    url: "https://spmbsmktibaliglobalbadung.vercel.app/",
  },
];