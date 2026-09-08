import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404: missing route", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="article-shell">
        <h1>404</h1>
        <p className="article-body stack-md">
          This path is not in the file.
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
};

export default NotFound;
