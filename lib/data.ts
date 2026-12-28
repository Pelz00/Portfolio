export const email = "olaitanadegbite404@gmail.com";
export const links = {
  github: "https://github.com/pelz404",
  linkedin: "https://linkedin.com/in/abdulqudus-adegbite-652975286",
};
export const sections = ["home", "about", "skills", "projects", "contact"] as const;

export const skills: { group: string; items: string[] }[] = [
  { group: "Frontend", items: ["TypeScript", "JavaScript", "React", "Next.js (App Router)", "Tailwind CSS", "Vite", "HTML and CSS"] },
  { group: "Backend", items: ["Python", "Flask", "REST APIs", "JWT authentication", "SQLAlchemy", "Flask-Migrate"] },
  { group: "Data and delivery", items: ["PostgreSQL", "Supabase", "Cloudinary", "Brevo", "Vercel", "Render"] },
];

type Project = {
  name: string;
  role: string;
  text: string;
  stack: string;
  liveUrl: string; 
  image: string;
};

export const projects: Project[] = [
  {
    name: "TY-GOLD Shopping",
    role: "Personal project, built from scratch",
    text: "An e-commerce platform with a public storefront, admin dashboard and authentication. It runs on 14 database models and 12 Flask API blueprints, deployed on Vercel and Render.",
    stack: "Next.js, Flask, Supabase Postgres, Cloudinary, Brevo",
    liveUrl: "https://ty-gold-shopping.vercel.app/",
    image: "/projects/tygold.png",
  },
  {
    name: "Browser Extensions Manager",
    role: "Frontend Mentor challenge",
    text: "A responsive interface for managing browser extensions. Users can switch them on or off, filter by active or inactive, remove them from the list and choose a colour theme.",
    stack: "React",
    liveUrl: "https://browser-extension-rkcq.vercel.app/",
    image: "/projects/BE.png",
  },
  {
    name: "Product List with Cart",
    role: "Frontend Mentor challenge",
    text: "A responsive shopping interface with a working cart. Users can add and remove items, change quantities, confirm an order in a summary window and start a new one.",
    stack: "React",
    liveUrl: "https://product-list-opal-five.vercel.app/",
    image: "/projects/PL.png",
  },
  {
    name: "DevFlow",
    role: "Personal project, built at NIIT",
    text: "An AI-powered collaboration and project management platform for developers, built from my own multi-phase blueprint.",
    stack: "Next.js, TypeScript, Tailwind, Flask, Supabase",
    liveUrl: "https://frontend-nine-virid-20.vercel.app/",
    image: "/projects/devflow.png",
  },
];
