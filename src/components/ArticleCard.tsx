import { Link } from "react-router-dom";

interface ArticleCardProps {
  title: string;
  excerpt: string;
  date: string;
  slug: string;
}

const ArticleCard = ({ title, excerpt, date, slug }: ArticleCardProps) => {
  return (
    <Link to={`/article/${slug}`} className="split-row">
      <div className="split-row__lead">
        <time dateTime={date}>{date}</time>
        <h3>{title}</h3>
      </div>
      <p className="split-row__copy">{excerpt}</p>
    </Link>
  );
};

export default ArticleCard;
