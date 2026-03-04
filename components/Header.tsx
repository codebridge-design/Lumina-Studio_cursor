import Link from "next/link";

interface HeaderProps {
  activePage?: "home" | "work";
}

export default function Header({ activePage = "home" }: HeaderProps) {
  const isHome = activePage === "home";

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href={isHome ? "#top" : "/"} className="brand">
          <span className="brand-mark" aria-hidden="true"></span>
          <span className="brand-text">Lumina Studio</span>
        </Link>
        <nav className="main-nav" aria-label="Primary">
          <Link
            href={isHome ? "#work" : "/work"}
            className={`nav-link${activePage === "work" ? " nav-link-active" : ""}`}
          >
            Work
          </Link>
          <Link
            href={isHome ? "#services" : "/#services"}
            className="nav-link"
          >
            Services
          </Link>
          <Link
            href={isHome ? "#process" : "/#process"}
            className="nav-link"
          >
            Process
          </Link>
          <Link
            href={isHome ? "#about" : "/#about"}
            className="nav-link"
          >
            About
          </Link>
          <Link
            href={isHome ? "#contact" : "/#contact"}
            className="nav-link"
          >
            Contact
          </Link>
        </nav>
        <Link
          href={isHome ? "#contact" : "/#contact"}
          className="button button-primary"
        >
          Book a call
        </Link>
      </div>
    </header>
  );
}
