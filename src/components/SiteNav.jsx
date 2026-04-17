import { Link, useLocation } from "react-router-dom";
import { Sun, Moon, Menu, X } from "lucide-react";
import { useState } from "react";
import { useTheme } from "@/hooks/use-theme";
import { NavLink } from "@/components/ui/NavLink";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/utils";

export const navLinks = [
  { to: "#features", label: "Features" },
  { to: "#strategies", label: "Strategies" },
  { to: "#pricing", label: "Pricing" },
  { to: "#about", label: "About" },
];

export const SiteNav = () => {
  const { theme, toggleTheme } = useTheme();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="container mx-auto max-w-7xl mt-4 px-4">
        <div className="glass-strong rounded-2xl px-5 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center">
            <Logo />
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            {navLinks.map((l) => {
              const isHash = l.to.includes("#");
              if (isHash) {
                return (
                  <a key={l.to} href={l.to} className="hover:text-foreground transition-colors">
                    {l.label}
                  </a>
                );
              }
              return (
                <NavLink
                  key={l.to}
                  to={l.to}
                  className="hover:text-foreground transition-colors"
                  activeClassName="text-foreground"
                >
                  {l.label}
                </NavLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="w-9 h-9 grid place-items-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary/60 transition-all"
            >
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <a
              href="#pricing"
              className="hidden sm:inline-flex btn-primary !px-5 !py-2 !text-sm whitespace-nowrap"
            >
              Get started
            </a>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-label="Menu"
              className="md:hidden w-9 h-9 grid place-items-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary/60 transition-all"
            >
              {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="md:hidden glass-strong rounded-2xl mt-2 p-4 flex flex-col gap-1">
            {navLinks.map((l) =>
              l.to.includes("#") ? (
                <a
                  key={l.to}
                  href={l.to}
                  onClick={() => setOpen(false)}
                  className="px-3 py-2.5 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-secondary/60"
                >
                  {l.label}
                </a>
              ) : (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "px-3 py-2.5 rounded-lg text-sm hover:bg-secondary/60",
                    pathname === l.to ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {l.label}
                </Link>
              ),
            )}
          </div>
        )}
      </div>
    </header>
  );
};
