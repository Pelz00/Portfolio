import Nav from "@/components/Nav";
import Motion from "@/components/Motion";
import ContactForm from "@/components/ContactForm";
import { email, links, projects, skills } from "@/lib/data";

const layers = [
  ["Interface", "Next.js, React, TypeScript"],
  ["API", "Python, Flask, JWT"],
  ["Data", "PostgreSQL, SQLAlchemy"],
  ["Live", "Vercel, Render"],
];
const section = "grid gap-8 border-b border-line py-20 md:grid-cols-[1fr_2.4fr]";
const h2 = "font-display text-4xl font-bold";
const h3 = "font-display text-xl font-bold";
const btn = "inline-block rounded-md border-2 border-blue px-6 py-3 font-semibold transition hover:-translate-y-1 hover:shadow-xl active:scale-95";
const delay = (s: number) => ({ animationDelay: `${s}s` });
const all = skills.flatMap((s) => s.items);

export default function Page() {
  return (
    <>
      <Motion />
      <Nav />
      <main className="overflow-x-clip">
        <div className="mx-auto max-w-6xl px-5">
          <section id="home" className="relative grid min-h-[85vh] items-center gap-10 py-16 md:grid-cols-[1.6fr_1fr]">
            <div aria-hidden className="absolute -z-10 right-0 top-10 size-72 animate-drift rounded-full bg-blue/20 blur-3xl" />
            <div aria-hidden className="absolute -z-10 bottom-0 left-1/3 size-60 animate-drift rounded-full bg-sun/30 blur-3xl [animation-delay:-7s]" />
            <div>
              <h1 className="font-display text-6xl font-extrabold leading-none tracking-tight md:text-8xl">
                {["Abdulqudus", "Adegbite"].map((w, i) => (
                  <span key={w} className="block animate-rise" style={delay(0.15 + i * 0.15)}>{w}</span>
                ))}
              </h1>
              <p className="my-8 max-w-md animate-rise text-xl" style={delay(0.5)}>
                I’m a full-stack developer in Lagos. I build web platforms end to end, from the interface to the database.
              </p>
              <div className="flex flex-wrap gap-3 animate-rise" style={delay(0.7)}>
                <a className={`${btn} bg-blue text-white`} href="#projects">See my projects</a>
                <a className={`${btn} text-blue`} href="#contact">Contact me</a>
              </div>
            </div>
            <div className="animate-float">
              <ol aria-label="How I build a product" className="overflow-hidden rounded-2xl shadow-2xl">
                {layers.map(([name, tech], i) => (
                  <li key={name} className="animate-slide border-b-4 border-sun bg-ink text-white" style={delay(0.4 + i * 0.15)}>
                    <div className="animate-glow px-6 py-4 transition-[padding] hover:pl-9" style={delay(i * 0.8)}>
                      <b className="block font-display text-2xl">{name}</b>{tech}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        </div>

        <div aria-hidden className=" overflow-hidden bg-ink py-4 text-white">
          <div className="flex w-max animate-marquee font-display text-2xl">
            {[...all, ...all].map((s, i) => (
              <span key={i} className="flex items-center gap-8 pr-8">{s}<i className="size-2 rounded-full bg-sun" /></span>
            ))}
          </div>
        </div>

        <div className="mx-auto max-w-6xl px-5">
          <section id="about" className={section}>
            <h2 data-reveal className={h2}>About me</h2>
            <div data-reveal className="max-w-2xl space-y-5">
              <h3 className="font-display text-3xl font-bold">From the first screen to the last database row</h3>
              <p>I started on the frontend with React and TypeScript, then moved across the stack with Flask and PostgreSQL. I’ve built storefronts, admin dashboards, verification workflows and the APIs behind them.</p>
              <h3 className={h3}>Education and training</h3>
              <p>B.Sc. Computer Science (Second Class Upper), Kwara State University, 2024. CodeSquad bootcamp and FemTech programme. Certifications from freeCodeCamp (HTML/CSS, JavaScript) and Scrimba (React, TypeScript).</p>
            </div>
          </section>

          <section id="skills" className={section}>
            <h2 data-reveal className={h2}>Skills</h2>
            <div className="space-y-8">
              {skills.map((s) => (
                <div data-reveal key={s.group}>
                  <h3 className={`${h3} mb-3`}>{s.group}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {s.items.map((i) => (
                      <li key={i} className="rounded-full border border-line bg-white px-4 py-1 transition hover:-translate-y-1 hover:rotate-3 hover:bg-blue hover:text-white">{i}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section id="projects" className={section}>
            <h2 data-reveal className={h2}>Projects</h2>
            <div className="space-y-5">
              {projects.map((p) => (
                <article data-reveal key={p.name}>
                  <div className="group grid gap-4 rounded-xl border border-line p-6 transition duration-300 hover:-translate-y-2 hover:bg-white hover:shadow-2xl sm:grid-cols-[1fr_2fr]">
                    <div>
                      <h3 className={`${h3} transition-colors group-hover:text-blue`}>{p.name}</h3>
                      <small className="text-slate-600">{p.role}</small>
                    </div>
                    <div className="space-y-3">
                      {p.image && (
                        <div className="overflow-hidden rounded-lg border border-line">
                          <img src={p.image} alt={`Screenshot of ${p.name}`} loading="lazy" className="w-full transition duration-700 group-hover:scale-110" />
                        </div>
                      )}
                      <p>{p.text}</p>
                      <small className="block text-slate-600">{p.stack}</small>
                      {p.liveUrl && (
                        <a href={p.liveUrl} target="_blank" rel="noreferrer" className="inline-block font-semibold text-blue underline underline-offset-4 transition-all hover:underline-offset-8">Visit {p.name}</a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section id="contact" className={section}>
            <h2 data-reveal className={h2}>Contact</h2>
            <div data-reveal className="max-w-2xl space-y-5">
              <p>Hiring, or have a product to build? Send a message or email <a className="text-blue underline" href={`mailto:${email}`}>{email}</a>.</p>
              <ContactForm />
              <p className="flex gap-6 text-blue">
                <a className="transition hover:-translate-y-1" href="https://github.com/Pelz00" target="blank">GitHub</a>
                <a className="transition hover:-translate-y-1" href="https://www.linkedin.com/in/abdulqudus-adegbite-652975286/" target="blank">LinkedIn</a>
              </p>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
