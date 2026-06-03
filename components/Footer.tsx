import Link from "next/link";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-navy border-t border-white/10 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Logo + Tagline */}
          <div>
            <div className="mb-4">
              <div className="text-white font-bold text-2xl">
                Steel &amp; Stiletto
              </div>
              <div className="text-brown text-sm font-semibold tracking-widest uppercase">
                Consulting
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed">
              Business systems and contractor coaching built by people who have
              actually worked the trades. We help you run your company like the
              CEO you already are.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-5 tracking-wide uppercase text-sm">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/50 text-sm hover:text-brown transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold mb-5 tracking-wide uppercase text-sm">
              Contact
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:8039454013"
                  className="text-white/50 text-sm hover:text-brown transition-colors duration-200 block"
                >
                  📞 803-945-4013
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@steelandstilettoconsulting.com"
                  className="text-white/50 text-sm hover:text-brown transition-colors duration-200 block"
                >
                  ✉️ hello@steelandstilettoconsulting.com
                </a>
              </li>
              <li>
                <address className="text-white/50 text-sm not-italic leading-relaxed">
                  📍 1303 Main St, Suite 313
                  <br />
                  Newberry, SC 29108
                </address>
              </li>
              <li>
                <a
                  href="https://steelandstilettoconsulting.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/50 text-sm hover:text-brown transition-colors duration-200 block"
                >
                  🌐 steelandstilettoconsulting.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm">
            &copy; {new Date().getFullYear()} Steel &amp; Stiletto Consulting.
            All rights reserved.
          </p>
          <p className="text-white/30 text-sm">
            Newberry, SC &mdash; Built for the Trades
          </p>
        </div>
      </div>
    </footer>
  );
}
