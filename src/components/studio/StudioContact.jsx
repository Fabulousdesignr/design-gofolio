import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { site } from '../../data/site';
import { useContactModal } from '../../context/ContactModalContext';
import { EASE_OUT } from '../../lib/motion';
import Magnetic from './Magnetic';
import SplitWords from './SplitWords';

const PROFILES = [
  { label: 'LinkedIn', href: site.links.linkedin },
  { label: 'GitHub', href: site.links.github },
  { label: 'Dribbble', href: site.links.dribbble },
  { label: 'Behance', href: site.links.behance },
  { label: 'X', href: site.links.x },
];

export default function StudioContact() {
  const { openModal } = useContactModal();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden border-t border-line py-24 md:py-36"
    >
      <div className="site-shell">
        <p className="studio-label flex items-center gap-2">
          <span className="studio-pulse h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
          Available for remote opportunities, from Lagos, Nigeria
        </p>

        <h2
          id="contact-heading"
          className="mt-8 font-display text-[clamp(3rem,9vw,9.5rem)] font-bold leading-[0.88] tracking-[-0.065em] text-text-primary"
        >
          <SplitWords
            text="Let's build something useful."
            render={(word) =>
              word === 'useful.' ? (
                <span className="font-serif-accent text-signal">{word}</span>
              ) : (
                word
              )
            }
          />
        </h2>

        <div className="mt-14 grid grid-cols-1 gap-12 md:mt-20 md:grid-cols-12 md:items-end">
          <motion.div
            className="md:col-span-5"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: EASE_OUT }}
          >
            <p className="max-w-sm text-[15px] leading-relaxed text-text-secondary">
              Open to AI product engineering roles and product collaborations. Tell me about the
              problem, and I will tell you how I would approach it.
            </p>
            <button
              type="button"
              onClick={copy}
              className="group mt-7 inline-flex max-w-full items-center gap-3 border-b border-line-strong pb-1.5 text-lg font-medium text-text-primary transition-colors hover:border-signal hover:text-signal md:text-xl"
              aria-label={copied ? 'Email copied' : `Copy email address ${site.email}`}
            >
              <span className="truncate">{site.email}</span>
              {copied ? (
                <Check size={17} aria-hidden="true" />
              ) : (
                <Copy size={17} aria-hidden="true" className="opacity-60" />
              )}
            </button>
            <p
              className="mt-2 h-4 font-mono text-[10px] uppercase tracking-[0.12em] text-signal"
              aria-live="polite"
            >
              {copied ? 'Copied to clipboard' : ''}
            </p>
          </motion.div>

          <div className="flex md:col-span-3 md:justify-center">
            <Magnetic strength={0.4}>
              <button
                type="button"
                onClick={openModal}
                className="group relative flex h-40 w-40 items-center justify-center overflow-hidden rounded-full bg-signal text-paper-ink md:h-48 md:w-48"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 translate-y-full rounded-full bg-paper transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0"
                />
                <span className="relative flex flex-col items-center gap-1 text-sm font-semibold">
                  Start a
                  <span className="flex items-center gap-1">
                    conversation <ArrowUpRight size={15} aria-hidden="true" />
                  </span>
                </span>
              </button>
            </Magnetic>
          </div>

          <ul className="flex flex-wrap gap-x-6 gap-y-3 md:col-span-4 md:justify-end">
            {PROFILES.map((p) => (
              <li key={p.label}>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 text-sm text-text-secondary transition-colors hover:text-text-primary"
                >
                  {p.label}
                  <ArrowUpRight
                    size={13}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
