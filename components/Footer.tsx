"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

interface FooterProps {
  context?: "home" | "work";
}

export default function Footer({ context = "home" }: FooterProps) {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const isHome = context === "home";

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>
          &copy; {year ?? ""} Lumina Studio. All rights reserved.
        </span>
        <div className="footer-links">
          <Link href={isHome ? "/work" : "/work"}>Work</Link>
          <Link href={isHome ? "#services" : "/#services"}>Services</Link>
          <Link href={isHome ? "#process" : "/#process"}>Process</Link>
          <Link href={isHome ? "#contact" : "/#contact"}>Contact</Link>
        </div>
      </div>
    </footer>
  );
}
