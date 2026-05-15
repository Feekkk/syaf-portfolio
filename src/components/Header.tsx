import { Link } from "react-router-dom";
import Button from "./Button";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-background border-b border-foreground/5">
      <div className="px-5 md:px-20 py-5 md:py-6">
        <div className="flex items-center justify-between">
          <Link to="/" className="font-sans text-2xl md:text-3xl font-bold italic">
            Fatin
          </Link>

          <nav className="hidden md:flex items-center gap-8 uppercase text-sm font-bold">
            <a href="#about" className="hover:opacity-60 transition-opacity">About</a>
            <a href="#projects" className="hover:opacity-60 transition-opacity">Projects</a>
            <a href="#experience" className="hover:opacity-60 transition-opacity">Experience</a>
          </nav>

          <div className="flex items-center gap-3 md:gap-4">
            <a href="#contact">
              <Button variant="filled" showArrow={false} className="text-xs py-2 px-5">
                CONTACT
              </Button>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
