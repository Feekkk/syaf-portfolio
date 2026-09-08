import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="nav-edge">
      <Link to="/" className="wordmark">
        Syaf
      </Link>
      <a className="nav-cta" href="mailto:fatin@example.com">
        Email
      </a>
    </header>
  );
};

export default Header;
