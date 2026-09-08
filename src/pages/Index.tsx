import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { articles } from "@/data/articles";

const experience = [
  {
    when: "2025 — Present",
    role: "Actuarial science student",
    note: "UiTM Shah Alam. Life contingencies, loss models, financial mathematics, statistical learning.",
  },
  {
    when: "2024",
    role: "Risk analytics intern",
    note: "Insurance sector. Reserving and reporting support; monthly claims summaries in Excel and VBA.",
  },
  {
    when: "2024",
    role: "SOA Exam FAM",
    note: "Sat Fundamentals of Actuarial Mathematics. Preparing ASA modules.",
  },
];

const skills = [
  "R",
  "Python",
  "Excel",
  "SQL",
  "Power BI",
  "Survival analysis",
  "Loss reserving",
  "Monte Carlo",
  "Risk modeling",
  "Pricing",
];

const Index = () => {
  return (
    <div className="bg-background text-foreground min-h-screen">
      <a className="skip-link" href="#work">
        Skip to work
      </a>
      <Header />

      <main>
        <section className="page-shell hero-split">
          <div className="hero-split__copy">
            <h1 className="hero-split__display">
              Actuarial intern. Models first.
              <span className="mark" aria-hidden />
            </h1>
            <p className="hero-split__lede">
              Fatin Syafiqah. Pricing, reserving, and risk models, written so another analyst can rerun the file.
            </p>
            <div className="hero-split__cta">
              <a className="nav-cta" href="mailto:fatin@example.com">
                Email
              </a>
            </div>
          </div>
          <div className="hero-split__proof">
            <table className="spec-sheet">
              <caption>File</caption>
              <tbody>
                <tr>
                  <th scope="row">Programme</th>
                  <td>Actuarial Science</td>
                  <td className="note">UiTM Shah Alam</td>
                </tr>
                <tr>
                  <th scope="row">Seeking</th>
                  <td>Internship</td>
                  <td className="note">Pricing, reserving, risk</td>
                </tr>
                <tr>
                  <th scope="row">Exams</th>
                  <td>SOA FAM sat</td>
                  <td className="note">ASA modules in progress</td>
                </tr>
                <tr>
                  <th scope="row">Stack</th>
                  <td>R, Python, SQL</td>
                  <td className="note">Excel, Power BI, VBA</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="page-shell brief-split">
          <aside className="brief-split__aside">
            <ul className="stack-list">
              {skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </aside>
          <div>
            <p>
              I gravitated toward actuarial science because it sits at the intersection of mathematics, business, and human risk. From mortality tables to portfolio theory, I translate uncertainty into models that help people make better decisions.
            </p>
            <p>
              Outside coursework I build small data projects, write notes on what I learn, and grind through SOA exam questions. I want an internship or research seat where that toolkit gets used, not displayed.
            </p>
          </div>
        </section>

        <section className="page-shell record">
          <table className="spec-sheet">
            <caption>Record</caption>
            <tbody>
              {experience.map((item) => (
                <tr key={item.role}>
                  <th scope="row">{item.when}</th>
                  <td>{item.role}</td>
                  <td className="note">{item.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section id="work" className="page-shell band">
          <header className="head-hang">
            <h2>Selected work</h2>
          </header>
          {articles.map((article, index) => (
            <Link
              key={article.id}
              to={`/article/${article.slug}`}
              className={index % 2 === 1 ? "split-row is-flip" : "split-row"}
            >
              <div className="split-row__lead">
                <time dateTime={article.date}>{article.date}</time>
                <h3>{article.title}</h3>
              </div>
              <p className="split-row__copy">{article.excerpt}</p>
            </Link>
          ))}
        </section>

        <section className="plate">
          <div className="plate-inner">
            <h2>Open to internships and collaborations.</h2>
            <nav className="link-rail" aria-label="Contact">
              <a className="link-typo" href="mailto:fatin@example.com">
                Email ↗
              </a>
              <a
                className="link-typo"
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn ↗
              </a>
              <a
                className="link-typo"
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub ↗
              </a>
            </nav>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
