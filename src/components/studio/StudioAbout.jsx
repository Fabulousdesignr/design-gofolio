import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { EASE_OUT } from '../../lib/motion';

const STATEMENT =
  'I started in product design. Now I build the product too: the interface, the AI layer and the system behind it.';

// The three things the portfolio needs to prove, each carrying two of the
// working disciplines.
const PILLARS = [
  {
    n: '01',
    title: 'Product & experience',
    line: 'I understand the people, the problem and what is worth building.',
    items: [
      { name: 'Product strategy', note: 'Framing the problem, the user and the scope.' },
      { name: 'User experience design', note: 'Flows, interfaces and systems people can trust.' },
    ],
  },
  {
    n: '02',
    title: 'AI technologies',
    line: 'I work with models and APIs inside real products, not demos.',
    items: [
      {
        name: 'AI-powered product development',
        note: 'Designing and shipping products with an AI core.',
      },
      {
        name: 'LLM integration & experimentation',
        note: 'Prompts, schemas and model calls shaped for a product.',
      },
    ],
  },
  {
    n: '03',
    title: 'Beyond the interface',
    line: 'I think about the product, its users and the technology behind it.',
    items: [
      { name: 'Rapid prototyping', note: 'Testing an idea in working software, fast.' },
      {
        name: 'Complex problems, practical products',
        note: 'Turning messy problems into something useful.',
      },
    ],
  },
];

const FACTS = [
  { value: '10', label: 'Years in digital design' },
  { value: '4', label: 'Years in product design' },
  { value: '03', label: 'Live AI products' },
];

export default function StudioAbout() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative border-t border-line py-24 md:py-36"
    >
      <div className="site-shell">
        <p className="studio-label" id="about-heading">
          (About)
        </p>
        <ScrollStatement text={STATEMENT} />

        <div className="mt-20 grid grid-cols-1 gap-12 md:mt-28 lg:grid-cols-12 lg:gap-16">
          <Portrait />

          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ duration: 0.9, ease: EASE_OUT }}
              className="prose-site"
            >
              <p>
                I have spent around ten years in digital design, four of them in product design,
                across SaaS, fintech, education and AI. More recently I moved from designing AI
                products to building them: the backend, the data model, authentication and
                deployment, not only the screen.
              </p>
              <p>
                I am not an ML researcher. My strength is applied AI: putting models and APIs inside
                products people can actually use, with a clear interface and a sensible technical
                boundary.
              </p>
            </motion.div>

            <dl className="mt-10 grid grid-cols-3 border-y border-line">
              {FACTS.map((fact, i) => (
                <motion.div
                  key={fact.label}
                  className={`flex flex-col-reverse py-5 ${i ? 'border-l border-line pl-4 sm:pl-6' : ''}`}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: EASE_OUT, delay: i * 0.1 }}
                >
                  <dt className="mt-1 text-xs text-text-tertiary">{fact.label}</dt>
                  <dd className="font-display text-4xl font-bold tracking-[-0.05em] text-text-primary sm:text-5xl">
                    {fact.value}
                  </dd>
                </motion.div>
              ))}
            </dl>

            <Link
              to="/about"
              className="group mt-8 inline-flex items-center gap-2 text-sm font-medium text-text-primary transition-colors hover:text-signal"
            >
              More about my path
              <ArrowUpRight
                size={15}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>

        <div className="mt-24 grid grid-cols-1 border-t border-line md:mt-32 md:grid-cols-3">
          {PILLARS.map((pillar, i) => (
            <Pillar key={pillar.n} pillar={pillar} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

// Words brighten as the statement scrolls through the viewport.
function ScrollStatement({ text }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.4'] });
  const words = text.split(' ');

  return (
    <p
      ref={ref}
      className="mt-8 max-w-[22ch] font-display text-[clamp(2rem,4.6vw,4.4rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-text-primary"
      aria-label={text}
    >
      {words.map((word, i) => (
        <Word
          key={`${word}-${i}`}
          word={word}
          progress={scrollYProgress}
          range={[i / words.length, (i + 1) / words.length]}
          still={reduce}
          accent={word.startsWith('AI') || word === 'build'}
        />
      ))}
    </p>
  );
}

function Word({ word, progress, range, still, accent }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <span aria-hidden="true">
      <motion.span
        style={still ? undefined : { opacity }}
        className={accent ? 'font-serif-accent text-signal' : undefined}
      >
        {word}
      </motion.span>{' '}
    </span>
  );
}

function Portrait() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  const reduce = useReducedMotion();

  return (
    <div ref={ref} className="lg:col-span-5">
      <motion.figure
        className="relative overflow-hidden bg-[#f47a20]"
        initial={reduce ? false : { clipPath: 'inset(100% 0% 0% 0%)' }}
        whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
        viewport={{ once: true, margin: '0px 0px -10% 0px' }}
        transition={{ duration: 1.2, ease: EASE_OUT }}
      >
        <div className="aspect-[4/5] overflow-hidden">
          <motion.img
            src="/images/opt/portrait.webp"
            alt="Portrait of Godwin Okechukwu"
            loading="lazy"
            decoding="async"
            className="h-[112%] w-full object-cover object-[50%_30%]"
            style={reduce ? undefined : { y }}
          />
        </div>
        <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 text-paper-ink">
          <span className="font-display text-xl font-bold tracking-[-0.04em]">
            Godwin Okechukwu
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em]">Lagos, NG</span>
        </figcaption>
      </motion.figure>
    </div>
  );
}

function Pillar({ pillar, index }) {
  return (
    <motion.div
      className={`py-10 md:px-8 md:py-12 ${index ? 'border-t border-line md:border-l md:border-t-0' : 'md:pl-0'}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.9, ease: EASE_OUT, delay: index * 0.12 }}
    >
      <span className="font-mono text-[11px] text-signal">{pillar.n}</span>
      <h3 className="mt-4 text-2xl font-semibold tracking-[-0.035em] text-text-primary md:text-[1.75rem]">
        {pillar.title}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-text-secondary">{pillar.line}</p>
      <ul className="mt-7 border-t border-line">
        {pillar.items.map((item) => (
          <li key={item.name} className="group relative overflow-hidden border-b border-line py-4">
            <span
              aria-hidden="true"
              className="absolute inset-0 origin-left scale-x-0 bg-signal transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
            />
            <span className="relative block text-[15px] font-medium text-text-primary transition-colors duration-300 group-hover:text-paper-ink">
              {item.name}
            </span>
            <span className="relative mt-1 block text-xs text-text-tertiary transition-colors duration-300 group-hover:text-paper-ink/70">
              {item.note}
            </span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
