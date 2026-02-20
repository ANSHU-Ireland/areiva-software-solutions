import { Menu, X, Sun, Moon } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  const navigation = [
    { name: 'Features', href: '#features' },
    { name: 'Engagements', href: '#engagements' },
    { name: 'About', href: '/about' },
    { name: 'FAQ', href: '#faq' },
  ];

  const isActive = (path: string) => location.pathname === path;

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      
      // If we're not on the home page, navigate there first
      if (location.pathname !== '/' && location.pathname !== '/project-bolt-sb1-ldpfzrsg') {
        // Use React Router navigation
        window.location.href = '/' + href;
        return;
      }
      
      // Small delay to ensure DOM is ready
      setTimeout(() => {
        const element = document.querySelector(href);
        if (element) {
          const offsetTop = element.getBoundingClientRect().top + window.pageYOffset - 80;
          window.scrollTo({ top: offsetTop, behavior: 'smooth' });
          setMobileMenuOpen(false);
        }
      }, 100);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 dark:bg-neutral-04/95 backdrop-blur-md border-b border-gray-200 dark:border-neutral-03/10 transition-colors duration-300">
      <nav className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-[#551027] to-[#551027] dark:bg-gradient-01 flex items-center justify-center shadow-lg dark:shadow-glow transition-all duration-300">
                <span className="text-white dark:text-neutral-01 font-bold text-xl">A</span>
              </div>
              <div className="flex flex-col items-start justify-center">
                <span className="text-base font-bold tracking-[0.2em] gradient-text font-display leading-tight">AREIVA</span>
                <span className="text-[9px] font-medium text-gray-600 dark:text-neutral-03 tracking-[0.15em] uppercase leading-tight mt-0.5">SOFTWARE SOLUTIONS</span>
              </div>
            </Link>
          </div>

          <div className="hidden md:flex md:items-center md:gap-1">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="px-4 py-2 text-sm font-medium text-gray-800 dark:text-neutral-03 hover:text-[#551027] dark:hover:text-gradient-start transition-colors rounded-lg hover:bg-gray-100 dark:hover:bg-neutral-04/50"
              >
                {item.name}
              </a>
            ))}
            <button
              onClick={toggleTheme}
              className="ml-2 p-2 rounded-lg text-gray-700 dark:text-neutral-03 hover:bg-gray-100 dark:hover:bg-neutral-04/50 transition-all"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? (
                <Moon className="h-5 w-5" />
              ) : (
                <Sun className="h-5 w-5" />
              )}
            </button>
            <Link
              to="/contact"
              className="ml-4 rounded-full bg-gradient-to-r from-[#551027] to-[#551027] dark:bg-gradient-01 px-6 py-2.5 text-sm font-semibold text-white dark:text-neutral-01 shadow-lg dark:shadow-glow hover:shadow-xl dark:hover:shadow-glow-lg transition-all"
            >
              Book Discovery Call
            </Link>
          </div>

          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-gray-700 dark:text-neutral-03 hover:bg-gray-100 dark:hover:bg-neutral-04/50 transition-all"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? (
                <Moon className="h-5 w-5" />
              ) : (
                <Sun className="h-5 w-5" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-700 dark:text-neutral-03 p-2"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-6 border-t border-gray-200 dark:border-neutral-03/10">
            <div className="flex flex-col gap-1">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="px-4 py-3 text-base font-medium text-gray-800 dark:text-neutral-03 hover:text-[#551027] dark:hover:text-gradient-start hover:bg-gray-100 dark:hover:bg-neutral-04/50 rounded-lg transition-colors"
                >
                  {item.name}
                </a>
              ))}
              <Link
                to="/contact"
                className="mt-4 rounded-full bg-gradient-to-r from-[#551027] to-[#551027] dark:bg-gradient-01 px-6 py-3 text-base font-semibold text-white dark:text-neutral-01 text-center shadow-lg dark:shadow-glow"
              >
                Book Discovery Call
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
