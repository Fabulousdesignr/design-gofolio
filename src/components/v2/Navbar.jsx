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

  const linkClass = ({ isActive }) =>
    `relative py-2 text-[13px] font-medium transition-colors ${
      isActive ? 'text-text-primary' : 'text-text-secondary hover:text-text-primary'
    }`;

  const solid = scrolled || open || !transparentAtTop;

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:bg-paper focus:px-4 focus:py-2 focus:text-paper-ink"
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
            <span className="flex h-8 w-8 items-center justify-center border border-line-strong font-mono text-[10px] font-medium tracking-[0.08em] text-text-primary transition-colors group-hover:border-signal-border group-hover:text-signal">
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

          <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
            {NAV.slice(0, 5).map((item) => (
              <NavLink key={item.to} to={item.to} className={linkClass} end={item.to === '/'}>
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute -bottom-0.5 left-0 right-0 h-px bg-signal"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    ) : null}
                  </>
                )}
              </NavLink>
            ))}
            <div className="flex items-center gap-2">
              <a
                href={site.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile (opens in a new tab)"
                className="inline-flex items-center gap-2 border border-line-strong px-3 py-2 text-[12px] font-medium text-text-primary transition-colors hover:border-text-primary lg:px-4"
              >
                <GitHubMark size={14} />
                <span className="hidden lg:inline">GitHub</span>
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 border border-line-strong px-4 py-2 text-[12px] font-medium text-text-primary transition-colors hover:border-signal-border hover:text-signal"
              >
                Contact
                <ArrowUpRight size={13} aria-hidden="true" />
              </Link>
            </div>
          </nav>

          <div className="flex items-center gap-2 md:hidden">
            <a
              href={site.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile (opens in a new tab)"
              className="inline-flex h-10 w-10 items-center justify-center border border-line text-text-primary"
            >
              <GitHubMark size={17} />
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="inline-flex h-10 w-10 items-center justify-center border border-line text-text-primary"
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
              <div className="flex flex-col">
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
                        `flex items-center justify-between border-b border-line py-5 ${
                          isActive ? 'text-text-primary' : 'text-text-secondary'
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
                  className="mt-6 flex w-full items-center justify-center gap-2 bg-paper px-5 py-3.5 text-sm font-semibold text-paper-ink"
                >
                  Tell me about the project
                  <ArrowUpRight size={15} aria-hidden="true" />
                </button>

                <a
                  href={site.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 flex w-full items-center justify-center gap-2 border border-line-strong px-5 py-3.5 text-sm font-semibold text-text-primary"
                >
                  <GitHubMark size={16} />
                  View my GitHub
                </a>

                <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-text-secondary">
                  <a
                    href={site.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-text-primary"
                  >
                    LinkedIn
                  </a>
                  <a href={site.links.cv} download className="hover:text-text-primary">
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
