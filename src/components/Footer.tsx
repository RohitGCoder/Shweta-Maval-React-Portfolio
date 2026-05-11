import { Link } from "react-router-dom";
import { Instagram, Facebook, Linkedin, Youtube } from "lucide-react";

const XIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const socialLinks = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: XIcon, href: "#", label: "X" },
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Youtube, href: "#", label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="w-full py-12 px-6 md:px-12 bg-brand-paper border-t border-brand-ink/5">
      <div className="flex flex-col md:flex-row justify-between items-center gap-8 w-full max-w-screen-2xl mx-auto">
        <div className="text-lg font-headline font-bold text-brand-ink">
          Shweta Maval
        </div>
        
        <div className="flex gap-8 font-medium text-[10px] uppercase tracking-widest text-brand-muted">
          <Link to="/privacy" className="hover:text-brand-coral transition-colors">Privacy Policy</Link>
          <Link to="/terms" className="hover:text-brand-coral transition-colors">Terms of Service</Link>
          <Link to="/press-kit" className="hover:text-brand-coral transition-colors">Press Kit</Link>
        </div>
        
        <div className="font-medium text-brand-muted/50 text-[10px] uppercase tracking-widest">
          © 2026. ALL RIGHTS RESERVED.
        </div>

        <div className="flex items-center gap-3">
          {socialLinks.map((social, idx) => (
            <a
              key={idx}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="w-9 h-9 rounded-full bg-brand-ink/5 text-brand-ink/50 flex items-center justify-center hover:bg-brand-coral hover:text-white hover:shadow-lg hover:shadow-brand-coral/30 transition-all duration-300"
            >
              <social.icon size={16} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
