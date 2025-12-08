import { Routes } from "@/lib/constants/routes";
import Link from "next/link";

const FOOTER_LINKS = [
  { href: Routes.TERMS, label: "Terms" },
  { href: Routes.PRIVACY, label: "Privacy" },
  { href: Routes.CONTACT, label: "Contact" },
  { href: Routes.DOCS, label: "Docs" },
] as const;

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t py-6 md:py-0">
      <div className="mx-4 flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
        <div className="text-primary ml-2 flex items-center text-2xl font-bold">
          <span>Wealth</span>
          <span className="text-green-800 dark:text-green-600">Sync</span>
        </div>
        <p className="text-muted-foreground text-center text-sm leading-loose md:text-left">
          © {currentYear} WealthSync. All rights reserved.
        </p>
        <nav className="flex gap-4" aria-label="Footer navigation">
          {FOOTER_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="text-muted-foreground hover:text-foreground text-sm transition-colors"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
