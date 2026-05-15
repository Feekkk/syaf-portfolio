import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ArticleCard from "@/components/ArticleCard";
import FeaturedCard from "@/components/FeaturedCard";
import Button from "@/components/Button";
import { articles } from "@/data/articles";

const experience = [
  {
    year: "2025 — Present",
    role: "Actuary Science Student",
    place: "Universiti Teknologi MARA Shah Alam",
    detail: "Coursework in life contingencies, loss models, financial mathematics, and statistical learning.",
  },
  {
    year: "2024",
    role: "Risk Analytics Intern",
    place: "Insurance Sector",
    detail: "Supported reserving and reporting workflows; automated monthly claims summaries in Excel + VBA.",
  },
  {
    year: "2024",
    role: "SOA Exam FAM",
    place: "Self-study",
    detail: "Sat for the Fundamentals of Actuarial Mathematics exam. Currently preparing for ASA modules.",
  },
];

const skills = [
  "R", "Python", "Excel", "SQL", "Power BI",
  "Survival Analysis", "Loss Reserving", "Monte Carlo", "Risk Modeling", "Pricing",
];

const Index = () => {
  const [visibleArticles, setVisibleArticles] = useState(6);

  const loadMore = () => {
    setVisibleArticles((prev) => Math.min(prev + 3, articles.length));
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* Hero */}
        <section className="px-5 md:px-20 pt-12 md:pt-20 pb-8 md:pb-12">
          <div className="max-w-5xl mx-auto text-center">
            <p className="uppercase text-sm md:text-base font-bold tracking-widest mb-6 opacity-70">
              Actuarial Science Student · Universiti Teknologi MARA
            </p>
            <h1 className="text-6xl md:text-[160px] font-extrabold uppercase text-center mb-10 max-[700px]:mb-[30px] leading-[0.72] tracking-[-3px] max-[700px]:tracking-[-1px]">
              SYAF
            </h1>
            <p className="text-lg md:text-xl leading-relaxed text-foreground/80 max-w-3xl mx-auto mb-8">
              Hello I'm Fatin Syafiqah — an actuarial science student building a versatile
              toolkit across pricing, reserving, risk modeling, and data analytics.
              This is where I share the projects, exams, and ideas shaping my path
              into the actuarial profession.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a href="#projects">
                <Button variant="filled">SEE MY WORK</Button>
              </a>
              <a href="#contact">
                <Button variant="transparent">GET IN TOUCH</Button>
              </a>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="px-5 md:px-20 py-12 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16 max-w-6xl mx-auto">
            <div className="md:col-span-1">
              <p className="uppercase text-sm font-bold tracking-widest opacity-60">About</p>
              <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter leading-[0.85] mt-3">
                Numbers with a story.
              </h2>
            </div>
            <div className="md:col-span-2 space-y-5 text-base md:text-lg leading-relaxed">
              <p>
                I gravitated toward actuarial science because it sits at the
                intersection of mathematics, business, and human risk. From mortality
                tables to portfolio theory, I love translating uncertainty into models
                that help people make better decisions.
              </p>
              <p>
                Outside coursework, I build small data projects, write notes on what I
                learn, and grind through SOA exam questions. I'm always looking for an
                internship or research opportunity where I can keep sharpening that
                toolkit.
              </p>
              <div className="pt-4">
                <p className="uppercase text-xs font-bold tracking-widest opacity-60 mb-3">Toolkit</p>
                <div className="flex flex-wrap gap-2">
                  {skills.map((s) => (
                    <span
                      key={s}
                      className="px-4 py-2 rounded-full border-2 border-foreground text-xs font-bold uppercase"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Project */}
        <section id="projects" className="px-5 md:px-20 pt-8 md:pt-12 pb-8 md:pb-12">
          <div className="flex items-end justify-between mb-8 md:mb-12">
            <div>
              <p className="uppercase text-sm font-bold tracking-widest opacity-60">Selected Work</p>
              <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter leading-[0.85] mt-2">
                Projects
              </h2>
            </div>
          </div>
          <FeaturedCard {...articles[0]} />
        </section>

        {/* Project Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 p-5 gap-x-5 gap-y-8 md:pt-8 md:px-20 md:pb-8 md:gap-x-16 md:gap-y-8">
          {articles.slice(1, visibleArticles).map((article) => (
            <ArticleCard key={article.id} {...article} />
          ))}
        </section>

        {visibleArticles < articles.length && (
          <div className="text-center py-12">
            <Button onClick={loadMore} variant="transparent">
              LOAD MORE
            </Button>
          </div>
        )}

        {/* Experience */}
        <section id="experience" className="px-5 md:px-20 py-16 md:py-24">
          <div className="max-w-6xl mx-auto">
            <p className="uppercase text-sm font-bold tracking-widest opacity-60">Resume</p>
            <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter leading-[0.85] mt-2 mb-12">
              Experience
            </h2>
            <div className="divide-y-2 divide-foreground/20 border-y-2 border-foreground/20">
              {experience.map((item) => (
                <div
                  key={item.role}
                  className="grid grid-cols-1 md:grid-cols-12 gap-4 py-8 md:py-10 group"
                >
                  <div className="md:col-span-3 uppercase text-sm font-bold tracking-widest opacity-70">
                    {item.year}
                  </div>
                  <div className="md:col-span-4">
                    <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight">{item.role}</h3>
                    <p className="uppercase text-xs font-bold opacity-60 mt-1">{item.place}</p>
                  </div>
                  <p className="md:col-span-5 text-base md:text-lg leading-relaxed opacity-80">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="px-5 md:px-20 pb-16 md:pb-24">
          <div className="rounded-3xl bg-vibrant-yellow !text-black p-8 md:p-16 lg:p-24 text-center">
            <p className="uppercase text-sm font-bold tracking-widest opacity-70 mb-4">Let's talk</p>
            <h2 className="text-5xl md:text-8xl font-extrabold tracking-tighter leading-[0.85] mb-6">
              Open to internships<br />and collaborations.
            </h2>
            <p className="text-base md:text-lg max-w-2xl mx-auto opacity-80 mb-8">
              If you have an actuarial, risk, or data project — or just want to say hi —
              my inbox is always open.
            </p>
            <a href="mailto:fatin@example.com">
              <Button
                variant="transparent"
                className="!text-black !border-black hover:!bg-black hover:!text-white text-sm md:text-base py-3 px-8"
              >
                fatin@example.com
              </Button>
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
