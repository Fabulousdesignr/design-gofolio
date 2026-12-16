import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { EASE_OUT } from '../../lib/motion';
import { site } from '../../data/site';
import { useContactModal } from '../../context/ContactModalContext';
import GitHubMark from '../studio/GitHubMark';

const NAV = [
  { label: 'Home', to: '/' },
  { label: 'Work', to: '/work' },
  { label: 'Labs', to: '/labs' },
  { label: 'About', to: '/about' },
  { label: 'Capabilities', to: '/capabilities' },
  { label: 'Contact', to: '/contact' },
];

// transparentAtTop: let the page (the homepage gallery) show through until
// the visitor scrolls. The bar hides while scrolling down and returns on the
// way up, so long scroll scenes get the full screen.
export default function Navbar({ transparentAtTop = false }) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const { openModal } = useContactModal();
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      const delta = y - lastY.current;
      if (Math.abs(delta) > 6) {
        setHidden(delta > 0 && y > 320);
        lastY.current = y;
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) {
      document.body.style.overflow = '';
      return undefined;
    }

    document.body.style.overflow = 'hidden';
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  // Rounded hover surface; the active page gets a soft pill that slides
  // between links (shared layoutId).
  const linkClass = ({ isActive }) =>
    `nav-link px-2.5 text-[13px] font-medium lg:px-3.5 ${isActive ? 'is-active' : ''}`;

  const solid = scrolled || open || !transparentAtTop;

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-xl focus:bg-paper focus:px-4 focus:py-2 focus:text-paper-ink"
      >
        Skip to content
      </a>

      <motion.header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500 ${
          solid
            ? `${scrolled || open ? 'border-line' : 'border-transparent'} bg-bg-primary/90 backdrop-blur-md`
            : 'border-transparent bg-transparent'
        }`}
        initial={false}
        animate={{ y: hidden && !open ? '-100%' : '0%' }}
        transition={{ duration: 0.5, ease: EASE_OUT }}
      >
        <div className="site-shell flex h-16 items-center justify-between gap-6 md:h-[72px]">
          <Link
            to="/"
            className="group flex items-center gap-3"
            aria-label="Godwin Okechukwu, home"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-[11px] border border-line-strong font-mono text-[10px] font-medium tracking-[0.08em] text-text-primary transition-colors duration-300 ease-fluid group-hover:border-signal-border group-hover:text-signal">
              GO
            </span>
            <span className="hidden leading-tight sm:block">
              <span className="block text-[13px] font-semibold tracking-[-0.01em] text-text-primary">
                {site.name}
              </span>
              <span className="block font-mono text-[9px] uppercase tracking-[0.12em] text-text-tertiary">
                {site.role}
              </span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-0.5 md:flex">
            {NAV.slice(0, 5).map((item) => (
              <NavLink key={item.to} to={item.to} className={linkClass} end={item.to === '/'}>
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active"
                        className="nav-link-indicator"
                        transition={{ type: 'spring', stiffness: 420, damping: 38 }}
                      />
                    ) : null}
                  </>
                )}
              </NavLink>
            ))}
            <div className="ml-3 flex items-center gap-2">
              <a
                href={site.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile (opens in a new tab)"
                className="btn btn-secondary btn-sm px-2.5 lg:px-3.5"
              >
                <GitHubMark size={14} />
                <span className="hidden lg:inline">GitHub</span>
              </a>
              <Link
                to="/contact"
                className="btn btn-light btn-sm"
              >
                Contact
                <ArrowUpRight size={14} aria-hidden="true" className="btn-arrow" />
              </Link>
            </div>
          </nav>

          <div className="flex items-center gap-2 md:hidden">
            <a
              href={site.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile (opens in a new tab)"
              className="btn btn-secondary btn-icon btn-sm"
            >
              <GitHubMark size={17} />
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="btn btn-secondary btn-icon btn-sm"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            className="fixed inset-x-0 bottom-0 top-16 z-[60] overflow-y-auto border-t border-line bg-bg-primary md:hidden"
            initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
          >
            <nav aria-label="Mobile" className="site-shell flex min-h-full flex-col py-8">
              <div className="-mx-3 flex flex-col gap-1">
                {NAV.map((item, index) => (
                  <motion.div
                    key={item.to}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.12 + index * 0.06 }}
                  >
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      onClick={() => setOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center justify-between rounded-2xl px-4 py-4 transition-colors duration-300 ease-fluid ${
                          isActive
                            ? 'bg-[rgba(244,241,234,0.07)] text-text-primary'
                            : 'text-text-secondary hover:bg-[rgba(244,241,234,0.04)] hover:text-text-primary'
                        }`
                      }
                    >
                      <span className="text-2xl font-semibold tracking-[-0.035em]">
                        {item.label}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-text-tertiary">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </NavLink>
                  </motion.div>
                ))}
              </div>

              <div className="mt-auto pt-10">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-tertiary">
                  Start a conversation
                </p>
                <a
                  href={`mailto:${site.email}`}
                  className="mt-3 block break-all text-lg font-medium text-text-primary"
                >
                  {site.email}
                </a>

                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    openModal();
                  }}
                  className="btn btn-light btn-lg mt-6 w-full"
                >
                  Tell me about the project
                  <ArrowUpRight size={15} aria-hidden="true" className="btn-arrow" />
                </button>

                <a
                  href={site.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-lg mt-3 w-full"
                >
                  <GitHubMark size={16} />
                  View my GitHub
                </a>

                <div className="-mx-3 mt-5 flex flex-wrap gap-1 text-sm">
                  <a
                    href={site.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost btn-sm"
                  >
                    LinkedIn
                  </a>
                  <a href={site.links.cv} download className="btn btn-ghost btn-sm">
                    Download CV
                  </a>
                </div>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
