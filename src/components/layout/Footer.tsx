import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaSnowflake,
} from "react-icons/fa";

const footerLinks = {
  services: [
    { href: "/services/emergency-snow-plowing", label: "Emergency Snow Plowing" },
    { href: "/services/commercial-snow-removal", label: "Commercial Snow Removal" },
    { href: "/services/de-icing-salting", label: "De-Icing & Salting" },
    { href: "/services/sidewalk-clearing", label: "Sidewalk Clearing" },
  ],
  company: [
    { href: "/about", label: "About Us" },
    { href: "/portfolio", label: "Our Work" },
    { href: "/service-areas", label: "Service Areas" },
    { href: "/testimonials", label: "Testimonials" },
  ],
  resources: [
    { href: "/blog", label: "Winter Tips Blog" },
    { href: "/faq", label: "FAQ" },
    { href: "/careers", label: "Join Our Crew" },
    { href: "/contact", label: "Contact" },
  ],
};

const socialLinks = [
  { href: "https://facebook.com", icon: FaFacebookF, label: "Facebook" },
  { href: "https://instagram.com", icon: FaInstagram, label: "Instagram" },
  { href: "https://twitter.com", icon: FaTwitter, label: "Twitter" },
  { href: "https://linkedin.com", icon: FaLinkedinIn, label: "LinkedIn" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-gray-300">
      {/* Emergency CTA Banner */}
      <div className="bg-red-600 py-4">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-center items-center gap-4 text-white">
          <div className="flex items-center gap-2">
            <FaSnowflake className="animate-pulse text-xl" />
            <span className="font-bold text-lg">Snow Emergency? We&apos;re Ready 24/7</span>
          </div>
          <a
            href="tel:+18045551234"
            className="bg-white text-red-600 px-6 py-2 rounded-lg font-bold hover:bg-red-50 transition-colors"
          >
            Call (804) 555-1234
          </a>
        </div>
      </div>

      {/* Main footer content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company info */}
          <div>
            <h3 className="text-white text-xl font-bold mb-4 flex items-center gap-2">
              <FaSnowflake className="text-sky-400" />
              RVA Snow Removal
            </h3>
            <p className="mb-4 text-sm">
              Richmond&apos;s trusted emergency snow and ice removal service.
              Keeping your property safe and accessible all winter long.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-slate-800 p-2 rounded-full hover:bg-sky-600 transition-colors"
                  aria-label={label}
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-sky-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-sky-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="mt-1 text-sky-400 flex-shrink-0" />
                <span>Serving Greater Richmond, VA<br />Henrico, Chesterfield, Hanover</span>
              </li>
              <li className="flex items-center gap-3">
                <FaPhone className="text-sky-400 flex-shrink-0" />
                <a
                  href="tel:+18045551234"
                  className="hover:text-sky-400 transition-colors"
                >
                  (804) 555-1234
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-sky-400 flex-shrink-0" />
                <a
                  href="mailto:info@rvasnowremoval.com"
                  className="hover:text-sky-400 transition-colors"
                >
                  info@rvasnowremoval.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <FaClock className="mt-1 text-sky-400 flex-shrink-0" />
                <span>
                  <strong className="text-red-400">24/7 Emergency Service</strong>
                  <br />
                  Office: Mon-Fri 8AM-6PM
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <p>
              &copy; {currentYear} RVA Snow Removal. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link
                href="/privacy"
                className="hover:text-sky-400 transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="hover:text-sky-400 transition-colors"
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
