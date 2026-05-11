import { Link, useLocation } from "react-router-dom";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";

const XIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const navItems = [
  { name: "Home", path: "/" },
  { name: "Introduction", path: "/introduction" },
  { name: "Vlogs", path: "/vlogs" },
  { name: "Press", path: "/press" },
  { name: "Speaking", path: "/speaking" },
  { name: "Consulting", path: "/consulting" },
  { name: "Contact", path: "/contact" },
];

const socialLinks = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: XIcon, href: "#", label: "X" },
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Youtube, href: "#", label: "YouTube" },
];

export default function Navbar() {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <nav className={cn(
      "fixed top-0 w-full z-[999] transition-all duration-500",
      isHome ? "bg-transparent" : "bg-brand-paper/80 backdrop-blur-md border-b border-brand-ink/5"
    )}>
      <div className="flex justify-between items-center w-full px-6 md:px-12 py-1 max-w-screen-2xl mx-auto">
        {!isHome ? (
          <Link to="/" className="text-xl md:text-2xl font-headline font-bold text-brand-ink tracking-tight">
            Shweta Maval
          </Link>
        ) : (
          <div /> // Empty space for layout balance on Home
        )}
        
        {!isHome && (
          <div className="hidden md:flex items-center gap-8 font-medium text-[10px] uppercase tracking-widest">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={cn(
                  "transition-colors hover:text-brand-coral",
                  location.pathname === item.path ? "text-brand-coral" : "text-brand-ink/70"
                )}
              >
                {item.name}
              </Link>
            ))}
          </div>
        )}

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            {socialLinks.map((social, idx) => (
              <motion.a
                key={idx}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                whileHover={{ scale: 1.15, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300",
                  isHome
                    ? "bg-white/10 text-white/80 hover:bg-brand-coral hover:text-white hover:shadow-lg hover:shadow-brand-coral/30"
                    : "bg-brand-ink/5 text-brand-ink/50 hover:bg-brand-coral hover:text-white hover:shadow-lg hover:shadow-brand-coral/30"
                )}
              >
                <social.icon size={18} />
              </motion.a>
            ))}
          </div>
          {!isHome && (
            <button className="bg-brand-coral text-white px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-lg shadow-brand-coral/20">
              Booking
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
