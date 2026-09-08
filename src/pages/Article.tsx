import { useParams, Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ArticleCard from "@/components/ArticleCard";
import { articles } from "@/data/articles";

const Article = () => {
  const { slug } = useParams();
  const article = articles.find((item) => item.slug === slug);

  if (!article) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="article-shell">
          <h1>Note not found</h1>
          <p className="article-body stack-md">
            That project is not in this file.
          </p>
          <p className="stack-xl">
            <Link to="/" className="link-typo">
              Home ↗
            </Link>
          </p>
        </main>
        <Footer />
      </div>
    );
  }

  const relatedArticles = articles.filter((item) => item.id !== article.id).slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <article className="article-shell">
          <h1>{article.title}</h1>
          <div className="article-meta">
            <time dateTime={article.date}>{article.date}</time>
            <span>{article.readTime}</span>
            <span>{article.author.name}</span>
          </div>
          {article.content ? (
            <div
              className="article-body"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />
          ) : (
            <div className="article-body">
              <p>{article.excerpt}</p>
            </div>
          )}
          <p className="stack-2xl">
            <Link to="/" className="link-typo">
              Home ↗
            </Link>
          </p>
        </article>
        <section className="page-shell work-index band">
          <header className="head-hang">
            <h2>Other notes</h2>
          </header>
          {relatedArticles.map((related) => (
            <ArticleCard key={related.id} {...related} />
          ))}
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Article;
