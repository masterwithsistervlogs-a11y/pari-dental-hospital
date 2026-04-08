import type { ReactNode } from "react";
import FloatingWhatsApp from "./FloatingWhatsApp";
import Navbar from "./Navbar";

interface LayoutProps {
  children: ReactNode;
}

const currentYear = new Date().getFullYear();
const hostname =
  typeof window !== "undefined"
    ? encodeURIComponent(window.location.hostname)
    : "";

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      {/* Page offset for sticky navbar */}
      <main className="flex-1 pt-16 md:pt-18">{children}</main>

      <footer className="bg-card border-t border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                  <span className="text-primary-foreground font-display font-bold text-sm">
                    P
                  </span>
                </div>
                <span className="font-display font-bold text-foreground text-base">
                  Pari Dental Hospital
                </span>
              </div>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                Advanced dental care with a gentle touch. Your smile is our
                mission.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-display font-semibold text-foreground text-sm mb-3">
                Quick Links
              </h3>
              <ul className="space-y-2">
                {["Services", "Doctor", "Why Us", "Gallery", "Contact"].map(
                  (item) => (
                    <li key={item}>
                      <a
                        href={`#${item.toLowerCase().replace(" ", "-")}`}
                        className="font-body text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
                      >
                        {item}
                      </a>
                    </li>
                  ),
                )}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-display font-semibold text-foreground text-sm mb-3">
                Contact Us
              </h3>
              <address className="not-italic space-y-2">
                <p className="font-body text-sm text-muted-foreground">
                  Velachery – Tambaram Main Road
                  <br />
                  Chennai, Tamil Nadu 600073
                </p>
                <a
                  href="tel:+919884242784"
                  className="font-body text-sm text-primary font-medium hover:underline"
                >
                  +91 98842 42784
                </a>
                <p className="font-body text-xs text-muted-foreground">
                  Mon–Sat: 9 AM – 8 PM
                  <br />
                  Sun: 10 AM – 4 PM
                </p>
              </address>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-2">
            <p className="font-body text-xs text-muted-foreground">
              © {currentYear} Pari Dental Hospital. All rights reserved.
            </p>
            <p className="font-body text-xs text-muted-foreground">
              Built with love using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>

      <FloatingWhatsApp />
    </div>
  );
}
