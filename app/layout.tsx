import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Abdulqudus Adegbite | Full-stack developer",
  description: "Full-stack developer in Lagos building web platforms with Next.js, TypeScript and Flask.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth scroll-pt-24 md:scroll-pt-16">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&family=Source+Sans+3:wght@400;600&display=swap" />
      </head>
      <body className="bg-paper font-sans text-lg text-ink">{children}</body>
    </html>
  );
}
