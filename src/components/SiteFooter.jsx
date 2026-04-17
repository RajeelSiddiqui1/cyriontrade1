import { Link } from "react-router-dom";
import { Logo } from "@/components/ui/Logo";
import { navLinks } from "./SiteNav";

export const SiteFooter = () => (
  <footer className="border-t border-border/60 py-14">
    <div className="container max-w-7xl mx-auto px-4">
      <div className="grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <Link to="/" className="flex flex-col items-start gap-2.5">
            <Logo />
          </Link>
          <p className="text-sm text-muted-foreground mt-4 max-w-xs leading-relaxed">
            Learn trading strategies, understand how they work, and execute with confidence across major exchanges.
          </p>
        </div>

        <div>
          <div className="text-sm font-semibold mb-4">Explore</div>
          <ul className="space-y-2.5">
            {navLinks.map((link) => (
              <li key={link.to}>
                <a href={link.to} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-12 pt-8 border-t border-border/60 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs text-muted-foreground">
        <div>© {new Date().getFullYear()} CyrionTrade. All rights reserved.</div>
        <div className="max-w-2xl text-right">
          Trading involves risk. Past performance does not guarantee future results.
        </div>
      </div>
    </div>
  </footer>
);
