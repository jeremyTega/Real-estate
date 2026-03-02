import Link from "next/link";
import { Building2, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <Building2 className="h-8 w-8 text-primary" />
              <div className="flex flex-col">
                <span className="font-serif text-xl font-bold text-background leading-tight">
                  Trade locker Estates
                </span>
                <span className="text-xs text-background/60 tracking-widest uppercase">
                  Estates
                </span>
              </div>
            </Link>
            <p className="text-background/70 text-sm leading-relaxed">
              Revolutionizing real estate investment through tokenized
              ownership. Own a piece of luxury properties worldwide.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-4 text-background">
              Quick Links
            </h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/"
                  className="text-background/70 hover:text-primary text-sm transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/properties"
                  className="text-background/70 hover:text-primary text-sm transition-colors"
                >
                  Buy Estate
                </Link>
              </li>
              <li>
                <Link
                  href="/#about"
                  className="text-background/70 hover:text-primary text-sm transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/#testimonials"
                  className="text-background/70 hover:text-primary text-sm transition-colors"
                >
                  Testimonials
                </Link>
              </li>
            </ul>
          </div>

          {/* Properties */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-4 text-background">
              Properties
            </h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/properties?country=USA"
                  className="text-background/70 hover:text-primary text-sm transition-colors"
                >
                  USA Properties
                </Link>
              </li>
              <li>
                <Link
                  href="/properties?country=UK"
                  className="text-background/70 hover:text-primary text-sm transition-colors"
                >
                  UK Properties
                </Link>
              </li>
              <li>
                <Link
                  href="/properties?country=Canada"
                  className="text-background/70 hover:text-primary text-sm transition-colors"
                >
                  Canada Properties
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-4 text-background">
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-background/70 text-sm">
                <Mail className="h-4 w-4 text-primary" />
                info@tradelocker.com
              </li>
              <li className="flex items-center gap-2 text-background/70 text-sm">
                <Phone className="h-4 w-4 text-primary" />
                +13212360824
              </li>
              <li className="flex items-start gap-2 text-background/70 text-sm">
                <MapPin className="h-4 w-4 text-primary mt-0.5" />
                <span>Global Offices: New York, London, Toronto</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-background/50 text-sm">
              © 2024 Trade Locker Estates. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link
                href="#"
                className="text-background/50 hover:text-primary text-sm transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="#"
                className="text-background/50 hover:text-primary text-sm transition-colors"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
