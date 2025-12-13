import Link from "next/link";
import {
  Twitter,
  Linkedin,
  Github,
  Instagram,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Factory,
} from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-linear-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                <Factory className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xl font-bold">ManufacturerConnect</span>
                <div className="text-xs text-gray-400">
                  AI-Powered B2B Platform
                </div>
              </div>
            </Link>
            <p className="text-gray-400 mb-8">
              Connecting brands with verified manufacturers through intelligent
              AI matching and seamless collaboration tools.
            </p>
            <div className="flex gap-4">
              {[Twitter, Linkedin, Facebook, Instagram, Github].map(
                (Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gray-700 hover:text-blue-400 transition-colors"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                )
              )}
            </div>
          </div>

          {/* Platform */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Platform</h3>
            <ul className="space-y-4">
              {[
                "Dashboard Overview",
                "For Brands",
                "For Manufacturers",
                "AI Brief Assistant",
                "Features",
                "Pricing",
              ].map((item) => (
                <li key={item}>
                  <Link
                    href={`/platform/${item
                      .toLowerCase()
                      .replace(/\s+/g, "-")}`}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Resources</h3>
            <ul className="space-y-4">
              {[
                "Blog",
                "Case Studies",
                "Guides & Tutorials",
                "Webinars",
                "Documentation",
                "API Reference",
              ].map((item) => (
                <li key={item}>
                  <Link
                    href={`/resources/${item
                      .toLowerCase()
                      .replace(/\s+/g, "-")}`}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Contact Us</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gray-400" />
                <a
                  href="mailto:hello@manufacturerconnect.ai"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  hello@manufacturerconnect.ai
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gray-400" />
                <a
                  href="tel:+11234567890"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  +1 (123) 456-7890
                </a>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-gray-400" />
                <span className="text-gray-400">
                  123 Tech Street, San Francisco, CA 94107
                </span>
              </div>
            </div>

            {/* Newsletter */}
            <div className="mt-8">
              <h4 className="font-medium mb-4">Stay Updated</h4>
              <form className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-blue-500"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-linear-to-r from-blue-600 to-purple-600 rounded-lg font-medium hover:opacity-90"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-400 text-sm">
            © {new Date().getFullYear()} ManufacturerConnect. All rights
            reserved.
          </div>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link
              href="/privacy"
              className="text-sm text-gray-400 hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-sm text-gray-400 hover:text-white transition-colors"
            >
              Terms of Service
            </Link>
            <Link
              href="/cookies"
              className="text-sm text-gray-400 hover:text-white transition-colors"
            >
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
