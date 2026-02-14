import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Flag } from 'lucide-react';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/courses', label: 'Courses & Clubs' },
  { to: '/lessons', label: 'Lessons' },
  { to: '/holidays', label: 'Holidays' },
  { to: '/tournaments', label: 'Tournaments' },
  { to: '/faq', label: 'FAQ' },
  { to: '/blog', label: 'Blog' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const isHome = location.pathname === '/';
  const headerBg = scrolled || !isHome
    ? 'bg-white shadow-md'
    : 'bg-transparent';
  const textColor = scrolled || !isHome ? 'text-fairway-800' : 'text-white';
  const logoColor = scrolled || !isHome ? 'text-fairway-600' : 'text-white';

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${headerBg}`}>
      <div className="container-site flex items-center justify-between h-16 md:h-20 px-4 sm:px-6 lg:px-8">
        <Link to="/" className={`flex items-center gap-2 ${logoColor} transition-colors`}>
          <Flag className="w-7 h-7" />
          <span className="font-heading font-bold text-xl">Golf Mallorca</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                location.pathname === link.to
                  ? scrolled || !isHome
                    ? 'text-fairway-600 bg-fairway-50'
                    : 'text-white bg-white/20'
                  : `${textColor} hover:bg-fairway-50/80 hover:text-fairway-700`
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link to="/signup" className="btn-primary ml-3 text-sm py-2.5 px-6">
            Get Matched Free
          </Link>
        </nav>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`lg:hidden p-2 rounded-md ${textColor}`}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-lg">
          <nav className="flex flex-col px-4 py-4 gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                  location.pathname === link.to
                    ? 'text-fairway-600 bg-fairway-50'
                    : 'text-gray-700 hover:bg-fairway-50 hover:text-fairway-600'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link to="/signup" className="btn-primary mt-3 text-center">
              Get Matched Free
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
