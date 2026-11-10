import Link from "next/link";
import { Music2, MapPin, Mail, Phone, ArrowRight } from "lucide-react";
import { LogoFacebook } from "@gravity-ui/icons";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "All Concerts", href: "/concerts" },
  { name: "Categories", href: "/categories" },
  { name: "Artists", href: "/artists" },
  { name: "About Us", href: "/about" },
  { name: "Contact", href: "/contact" },
];

const supportLinks = [
  { name: "Help Center", href: "/help" },
  { name: "FAQs", href: "/faq" },
  { name: "Privacy Policy", href: "/privacy" },
  { name: "Terms & Conditions", href: "/terms" },
  { name: "Refund Policy", href: "/refund" },
];

export default function Footer() {
  return (
    <footer className="bg-[#100D1C] text-white border-t border-purple-500/20">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-5">
              <div className="bg-purple-600 p-2 rounded-xl">
                <Music2 size={25} />
              </div>
              <span className="text-2xl font-extrabold">
                Bangla<span className="text-fuchsia-500">Concert</span>
              </span>
            </Link>

            <p className="text-gray-400 text-sm leading-7 mb-6">
              Experience the magic of live music! Discover your favorite
              artists, explore upcoming concerts, and book your tickets with
              Bangla Concert.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6">Quick Links</h3>

            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 text-sm hover:text-fuchsia-400 transition flex items-center gap-2"
                  >
                    <ArrowRight size={14} />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-bold mb-6">Customer Support</h3>

            <ul className="space-y-4">
              {supportLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 text-sm hover:text-fuchsia-400 transition"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-6">Get In Touch</h3>

            <div className="space-y-5 text-sm text-gray-400">
              <div className="flex gap-3 items-start">
                <MapPin className="text-fuchsia-500 shrink-0" size={19} />
                <p>Dhaka, Bangladesh</p>
              </div>

              <div className="flex gap-3 items-center">
                <Mail className="text-fuchsia-500 shrink-0" size={19} />
                <a href="mailto:info@banglaconcert.com">
                  info@banglaconcert.com
                </a>
              </div>

              <div className="flex gap-3 items-center">
                <Phone className="text-fuchsia-500 shrink-0" size={19} />
                <p>+880 1XXXXXXXXX</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm text-center">
            © {new Date().getFullYear()} Bangla Concert. All rights reserved.
          </p>

          <p className="text-gray-500 text-sm">Made with ❤️ in Bangladesh</p>
        </div>
      </div>
    </footer>
  );
}
