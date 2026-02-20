import { Link } from 'react-router-dom';
import { Mail, MapPin, Twitter, Linkedin, Github } from 'lucide-react';

export default function Footer() {
  const footerLinks = {
    product: [
      { name: 'Features', href: '/#features' },
      { name: 'Engagements', href: '/#engagements' },
      { name: 'FAQ', href: '/#faq' },
    ],
    company: [
      { name: 'About', href: '/about' },
      { name: 'Careers', href: '/careers' },
      { name: 'Contact', href: '/contact' },
    ],
    legal: [
      { name: 'Privacy', href: '/privacy' },
      { name: 'Terms', href: '/terms' },
      { name: 'Security', href: '/security' },
      { name: 'Cookies', href: '/cookies' },
    ],
  };

  return (
    <footer className="bg-gray-900 dark:bg-neutral-04 text-gray-300 dark:text-neutral-03 border-t border-gray-700 dark:border-neutral-03/10">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:grid-cols-6">
          <div className="col-span-1 sm:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-[#551027] to-[#551027] dark:bg-gradient-01 flex items-center justify-center shadow-lg dark:shadow-glow">
                <span className="text-white dark:text-neutral-01 font-bold text-xl">A</span>
              </div>
              <div className="flex flex-col items-start justify-center">
                <span className="text-base font-bold tracking-[0.2em] text-[#551027] dark:text-gradient-start font-display leading-tight">AREIVA</span>
                <span className="text-[9px] font-medium text-gray-400 dark:text-neutral-03 tracking-[0.15em] uppercase leading-tight mt-0.5">SOFTWARE SOLUTIONS</span>
              </div>
            </div>
            <p className="text-sm leading-6 text-gray-400 dark:text-neutral-03 max-w-xs mb-6">
              Custom software solutions that transform your business vision into powerful, scalable applications.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 dark:text-neutral-03 hover:text-[#551027] dark:hover:text-gradient-start transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 dark:text-neutral-03 hover:text-[#551027] dark:hover:text-gradient-start transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 dark:text-neutral-03 hover:text-[#551027] dark:hover:text-gradient-start transition-colors">
                <Github className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#551027] dark:text-gradient-start mb-4">Product</h3>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className="text-sm text-gray-400 dark:text-neutral-03 hover:text-[#551027] dark:hover:text-gradient-start transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#551027] dark:text-gradient-start mb-4">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className="text-sm text-gray-400 dark:text-neutral-03 hover:text-[#551027] dark:hover:text-gradient-start transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#551027] dark:text-gradient-start mb-4">Legal</h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className="text-sm text-gray-400 dark:text-neutral-03 hover:text-[#551027] dark:hover:text-gradient-start transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#551027] dark:text-gradient-start mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-gray-400 dark:text-neutral-03">
                <Mail className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <a href="mailto:info@areiva.com" className="hover:text-[#551027] dark:hover:text-gradient-start transition-colors">
                  info@areiva.com
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-gray-400 dark:text-neutral-03">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>Global</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-gray-700 dark:border-neutral-03/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400 dark:text-neutral-03">
            &copy; {new Date().getFullYear()} Areiva Software Solutions. All rights reserved.
          </p>
          <p className="text-sm text-gray-400 dark:text-neutral-03">
            Made with ❤️ for builders worldwide
          </p>
        </div>
      </div>
    </footer>
  );
}
