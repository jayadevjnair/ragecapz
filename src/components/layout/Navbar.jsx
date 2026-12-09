import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Cpu } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const RC_ARENA_URL = '/rc-arena.html';
const RC_ARENA_BADGE_END = new Date('2026-12-18T00:00:00+05:30').getTime();

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Programs', path: '/programs' },
  { name: 'Idea Lab', path: '/idea-lab' },
  { name: 'Internships', path: '/internships' },
  { name: 'School Programs', path: '/school-programs' },
  { name: 'Projects', path: '/projects' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Contact', path: '/contact' },
  {
    name: 'RC Arena',
    path: RC_ARENA_URL,
    external: true,
    title: "The RC Arena — LFVN's Rage Capz Idea Lab, 17 December 2026",
  },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showNewBadge, setShowNewBadge] = useState(() => Date.now() < RC_ARENA_BADGE_END);
  const location = useLocation();
  const normalizedPath = location.pathname.replace(/\/+$/, '') || '/';

  useEffect(() => {
    const remaining = RC_ARENA_BADGE_END - Date.now();
    if (remaining <= 0 || remaining > 2147483647) return undefined;
    const timer = setTimeout(() => setShowNewBadge(false), remaining);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-background/80 backdrop-blur-lg border-b border-white/10 py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group shrink-0">
            <img 
              src="/ChatGPT Image Sep 5, 2026, 12_46_07 AM.png" 
              alt="RAGECAPZ Logo" 
              className="h-12 lg:h-9 xl:h-14 2xl:h-16 w-auto rounded-lg object-contain" 
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-2 xl:gap-4 2xl:gap-6">
            {navLinks.map((link) => {
              const isActive = link.external
                ? normalizedPath === RC_ARENA_URL || normalizedPath === '/rc-arena'
                : location.pathname === link.path;

              if (link.external) {
                return (
                  <a
                    key={link.name}
                    href={link.path}
                    title={link.title}
                    aria-current={isActive ? 'page' : undefined}
                    className={`nav-link text-xs xl:text-sm inline-flex items-center gap-1.5 whitespace-nowrap ${
                      isActive ? 'text-primary' : ''
                    }`}
                  >
                    <span>{link.name}</span>
                    {showNewBadge && (
                      <span className="inline-flex items-center rounded-full bg-[#d9f23a] px-1.5 py-0.5 text-[10px] font-bold uppercase leading-none tracking-wider text-[#0a0a0a]">
                        New
                      </span>
                    )}
                  </a>
                );
              }

              return (
                <Link
                  key={link.name}
                  to={link.path}
                  aria-current={isActive ? 'page' : undefined}
                  className={`nav-link text-xs xl:text-sm whitespace-nowrap ${isActive ? 'text-primary' : ''}`}
                >
                  {link.name}
                </Link>
              );
            })}
            <Link to="/contact" className="btn-primary py-2 px-3 xl:px-5 2xl:px-6 ml-1 xl:ml-2 2xl:ml-4 text-xs xl:text-sm 2xl:text-base whitespace-nowrap shrink-0">
              Join RAGECAPZ
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2 text-gray-300 hover:text-white"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-white/10 bg-background/95 backdrop-blur-xl overflow-hidden"
          >
            <div className="container mx-auto px-4 py-6 flex flex-col gap-4">
              {navLinks.map((link) => {
                const isActive = link.external
                  ? normalizedPath === RC_ARENA_URL || normalizedPath === '/rc-arena'
                  : location.pathname === link.path;

                if (link.external) {
                  return (
                    <a
                      key={link.name}
                      href={link.path}
                      title={link.title}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={() => setIsOpen(false)}
                      className={`text-lg font-medium transition-colors inline-flex items-center gap-2 ${
                        isActive ? 'text-primary' : 'text-gray-300'
                      }`}
                    >
                      <span>{link.name}</span>
                      {showNewBadge && (
                        <span className="inline-flex items-center rounded-full bg-[#d9f23a] px-2 py-0.5 text-[10px] font-bold uppercase leading-none tracking-wider text-[#0a0a0a]">
                          New
                        </span>
                      )}
                    </a>
                  );
                }

                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => setIsOpen(false)}
                    className={`text-lg font-medium transition-colors ${
                      isActive ? 'text-primary' : 'text-gray-300'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
              <div className="pt-4 border-t border-white/10 mt-2">
                <Link to="/contact" className="btn-primary w-full py-3 text-center block">
                  Join RAGECAPZ
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
