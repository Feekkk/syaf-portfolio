const Footer = () => {
  const socialLinks = [
    { label: "EMAIL", href: "mailto:fatin@example.com" },
    { label: "LINKEDIN", href: "https://linkedin.com" },
    { label: "GITHUB", href: "https://github.com" },
  ];

  return (
    <footer className="bg-background text-foreground">
      <div className="px-5 md:px-20 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-x-12 lg:gap-x-16 items-start">
          <div className="md:col-span-1">
            <div className="font-sans text-3xl md:text-4xl font-bold italic">Fatin</div>
            <p className="mt-3 text-sm uppercase opacity-70">Actuarial Science Student</p>
          </div>

          <div className="md:col-span-1">
            <h3 className="footer-header">ELSEWHERE</h3>
            <nav className="flex flex-col gap-2">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="footer-link"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="md:col-span-1">
            <h3 className="footer-header">SAY HELLO</h3>
            <a href="mailto:fatin@example.com" className="text-2xl md:text-3xl font-extrabold tracking-tighter break-words">
              fatin@example.com
            </a>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-foreground/20">
          <p className="text-sm text-center md:text-left uppercase">
            © 2025 FATIN SYAFIQAH. BUILT WITH CURIOSITY.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
