import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import heroImg1 from "@/assets/project1-images/LIVING ROOM UPDATED.png";
import heroImg2 from "@/assets/project7-images I Dont Want To Hear It/3 Shortened Brass Light Over Abstract Art.png";
import heroImg3 from "@/assets/services-moodboard.webp";
import idwthiCover from "@/assets/project7-images I Dont Want To Hear It/1 Warm Oak Built-In with Arched Shelves.png";

const steps = [
  {
    num: "01",
    title: "Intro call",
    meta: "20 min · free",
    items: ["We talk about your room, goals, and budget", "See if we're a fit"],
  },
  {
    num: "02",
    title: "Consultation",
    meta: "1 hour",
    items: [
      "Site visit, measurements, and photos",
      "Walk through how you use the space, study your existing habits, and identify where design can make a change",
    ],
  },
  {
    num: "03",
    title: "Agreement",
    meta: null,
    items: [
      "You receive a proposal and sign the design agreement",
      "50% of the design fee is due to begin",
    ],
  },
  {
    num: "04",
    title: "Design",
    meta: null,
    items: [
      "Layout options",
      "Design concept and mood board",
      "See your room in renders before you buy anything",
      "You review and approve the design before anything is ordered",
    ],
  },
  {
    num: "05",
    title: "Shopping list",
    meta: null,
    items: [
      "A list of every item for the room, with size, finish, quantity, and where to buy it",
    ],
  },
  {
    num: "06",
    title: "Ordering and installation",
    meta: null,
    items: [
      "I place every order and track it until it's delivered",
      "You get my full trade discount, typically 10 to 20% off retail, with no markups",
      "Your contractor installs everything based on my drawings",
    ],
  },
  {
    num: "07",
    title: "Styling and photography",
    meta: null,
    items: [
      "I style the room with pieces from my own collection and photograph the finished space",
      "Any styling piece you love is available to purchase",
    ],
  },
];

const included = [
  "Free 20-minute intro call",
  "1-hour consultation with site visit and measurements",
  "Layout options",
  "Design concept and mood board",
  "Renders of your room before you buy anything",
  "Complete shopping list",
  "Order placement and tracking through delivery",
  "My full trade discount, typically 10 to 20% off retail",
  "Styling and professional photos of your finished room",
];

const faqs = [
  {
    q: "Can I design just a small room or part of a room?",
    a: "Yes. Powder rooms, entries, laundry rooms, or a single area like a reading corner start at $2,500. Final scope and price are confirmed after the consultation.",
  },
  {
    q: "Is there pricing for multiple rooms?",
    a: "Yes. Multiple rooms get discounted package pricing, quoted after the consultation. Rooms designed together also share one concept, so your home feels connected.",
  },
  {
    q: "What happens to the $350 consultation fee?",
    a: "Move forward with the design, and your consultation is free. The full $350 is credited toward your project.",
  },
  {
    q: "What isn't included?",
    a: "Furniture, decor, contractor, and build costs. The design fee covers my design work only.",
  },
  {
    q: "How does furniture purchasing work?",
    a: "I order through my trade accounts and pass 100% of the trade discount to you, typically 10 to 20% off retail. No markups.",
  },
  {
    q: "Who installs everything?",
    a: "Your contractor, using my drawings. I answer their questions along the way.",
  },
  {
    q: "How much should I budget for the room?",
    a: "It depends on what you're changing. Furniture only costs very differently from new flooring or built-ins. After the consultation, I'll give you a recommended budget for your scope.",
  },
  {
    q: "Do you provide decor?",
    a: "Decor isn't part of the design service. For the final photos, I style the room with pieces from my own collection. If you like anything, you can purchase it from me.",
  },
  { q: "Where do you work?", a: "Northern Virginia." },
  {
    q: "Do you work with contractors?",
    a: "I provide the design details your contractor needs and answer their questions. Contractors are hired and paid by you directly.",
  },
];

const CheckIcon = () => (
  <svg
    aria-hidden="true"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    className="shrink-0 mt-0.5 text-primary"
  >
    <path d="M4 12.5l5 5L20 6.5" />
  </svg>
);

const Services = () => {
  // Page title
  useEffect(() => {
    document.title = "Sillage Interiors";
    return () => {
      document.title = "Areej Ghazenfer — Portfolio";
    };
  }, []);

  // Scroll-based active step for timeline
  const [activeStep, setActiveStep] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      const threshold = window.innerHeight * 0.4;
      let current = 0;
      stepRefs.current.forEach((el, i) => {
        if (!el) return;
        if (el.getBoundingClientRect().top <= threshold) current = i;
      });
      setActiveStep(current);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main>
      {/* ── Hero ──────────────────────────────────────── */}
      <section className="pt-24 md:pt-32 px-6 md:px-16 lg:px-24 pb-20 md:pb-28">
        <div className="max-w-[1200px] mx-auto flex flex-wrap gap-14 items-stretch">
          {/* Left copy */}
          <div className="flex-1 min-w-0 basis-[480px] flex flex-col">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-body text-xs tracking-ultra-wide uppercase text-primary mb-6"
            >
              Services
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="font-display font-light text-4xl md:text-5xl lg:text-6xl leading-[1.02] tracking-tight mb-7"
            >
              A finished room, designed, sourced, and ordered for you.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="font-body text-sm md:text-base text-muted-foreground leading-relaxed mb-10 max-w-lg"
            >
              Residential interior design in Loudoun County and Northern
              Virginia, for homeowners who want a fully designed room, start to
              finish.
            </motion.p>
            <div className="flex-1" />
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.26 }}
              className="flex flex-wrap gap-4 items-center"
            >
              <Link
                to="/contact"
                className="inline-flex items-center min-h-[48px] px-7 bg-foreground text-background font-body text-xs tracking-widest uppercase hover:bg-primary transition-colors duration-300"
              >
                Book your free 20-minute intro call
              </Link>
              <a
                href="#pricing"
                className="font-body text-xs tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors duration-300 py-3"
              >
                See pricing
              </a>
            </motion.div>
          </div>

          {/* Right image grid placeholder */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex-1 min-w-0 basis-[400px] flex flex-col gap-3"
          >
            {/* Living room — full width, natural aspect ratio, no crop */}
            <div className="w-full overflow-hidden">
              <img src={heroImg1} alt="" className="w-full h-auto block" />
            </div>
            <div className="flex gap-3">
              {/* Brass light — square, no crop */}
              <div className="flex-1 overflow-hidden">
                <img src={heroImg2} alt="" className="w-full h-auto block" />
              </div>
              {/* Moodboard — cropped to match brass light height */}
              <div className="flex-1 overflow-hidden">
                <img src={heroImg3} alt="" className="w-full h-full object-cover object-center" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Never Handle This Again ─────────────────── */}
      <section className="bg-foreground text-background">
        <div className="max-w-[1200px] mx-auto px-6 md:px-16 lg:px-24 py-20 md:py-28">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display font-light text-3xl md:text-4xl lg:text-5xl leading-tight mb-12"
          >
            Never Handle This Again
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10">
            {[
              "Make hundreds of tiny decisions on your own",
              "Scroll through endless options online",
              "Guess whether a piece will fit",
              "Chase vendors or track orders",
              "Buy something and hope it works",
              "Match colors, finishes, and fabrics yourself",
            ].map((item, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="font-body text-base md:text-lg py-5 border-t border-background/20 group cursor-default"
              >
                <span
                  className="transition-all duration-300"
                  style={{ textDecorationColor: "#C9956A", textDecorationThickness: "2.5px" }}
                  onMouseEnter={e => (e.currentTarget.style.textDecoration = "line-through")}
                  onMouseLeave={e => (e.currentTarget.style.textDecoration = "none")}
                >
                  {item}
                </span>
              </motion.p>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ──────────────────────────────── */}
      <section className="px-6 md:px-16 lg:px-24 py-20 md:py-28">
        <div className="max-w-[1200px] mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display font-light text-3xl md:text-4xl lg:text-5xl mb-14"
          >
            How it works
          </motion.h2>

          <div className="relative max-w-3xl">
            {/* Vertical connector */}
            <div
              aria-hidden="true"
              className="absolute left-[27px] top-7 bottom-7 w-px bg-border"
            />

            <div className="space-y-10">
              {steps.map((step, i) => {
                const isActive = activeStep === i;
                return (
                  <motion.div
                    key={step.num}
                    ref={(el) => { stepRefs.current[i] = el; }}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.6, delay: i * 0.04 }}
                    className="flex gap-8"
                  >
                    {/* Circle */}
                    <div
                      className={`shrink-0 w-14 h-14 rounded-full border flex items-center justify-center font-display text-xl font-light relative z-10 transition-all duration-500 ${
                        isActive
                          ? "border-foreground bg-foreground text-background"
                          : "border-primary/40 bg-background text-primary/70"
                      }`}
                    >
                      {step.num}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0 pt-3 flex flex-wrap gap-y-2 gap-x-10">
                      <div className="basis-[220px] shrink-0">
                        <h3
                          className={`font-display font-light text-2xl leading-tight transition-colors duration-500 ${
                            isActive ? "text-foreground" : "text-foreground/50"
                          }`}
                        >
                          {step.title}
                        </h3>
                        {step.meta && (
                          <p className="font-body text-xs text-primary mt-1">
                            {step.meta}
                          </p>
                        )}
                      </div>
                      <ul className="flex-1 min-w-[260px] mt-0.5 space-y-2">
                        {step.items.map((item, j) => (
                          <li
                            key={j}
                            className={`font-body text-xs md:text-sm leading-relaxed flex items-start gap-2 transition-colors duration-500 ${
                              isActive
                                ? "text-muted-foreground"
                                : "text-muted-foreground/40"
                            }`}
                          >
                            <span className="mt-1.5 w-1 h-1 rounded-full bg-current shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── Pricing ───────────────────────────────────── */}
      <section id="pricing" className="bg-card">
        <div className="max-w-[1200px] mx-auto px-6 md:px-16 lg:px-24 py-20 md:py-28">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display font-light text-3xl md:text-4xl lg:text-5xl mb-12"
          >
            Pricing
          </motion.h2>

          {/* Price cards */}
          <div className="flex flex-wrap gap-6 items-stretch mb-16">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="flex-1 basis-[300px] border border-border bg-background p-10 flex flex-col gap-4"
            >
              <p className="font-body text-xs tracking-ultra-wide uppercase text-muted-foreground">
                Full room design
              </p>
              <p className="font-display font-light text-7xl md:text-8xl line-through decoration-2 decoration-muted-foreground/50 text-muted-foreground">
                $5,000
              </p>
              <p className="font-body text-xs tracking-widest uppercase text-muted-foreground">
                Regular rate
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="flex-[1.4] basis-[380px] bg-foreground text-background p-10 flex flex-col gap-5"
            >
              <p className="font-body text-xs tracking-ultra-wide uppercase text-background/50">
                First 3 homeowners
              </p>
              <p className="font-display font-light text-8xl md:text-9xl leading-none">
                $1,000
              </p>
              <p className="font-body text-sm text-background/70 leading-relaxed max-w-md">
                I'm just starting out, so my first 3 homeowners get the full
                service at this rate. In exchange, I photograph your finished
                room for my portfolio and you share a short review.
              </p>
              <Link
                to="/contact"
                className="self-start mt-2 inline-flex items-center min-h-[46px] px-6 border border-background/40 font-body text-xs tracking-widest uppercase text-background hover:bg-background hover:text-foreground transition-colors duration-300"
              >
                Book your free 20-minute intro call
              </Link>
            </motion.div>
          </div>

          {/* Everything included + Costs */}
          <div className="flex flex-wrap gap-14">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="flex-1 basis-[400px]"
            >
              <h3 className="font-display font-light text-2xl md:text-3xl mb-6">
                Everything included
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8">
                {included.map((item, i) => (
                  <div
                    key={i}
                    className="flex gap-3 items-start py-3 border-t border-border"
                  >
                    <CheckIcon />
                    <span className="font-body text-xs md:text-sm leading-relaxed">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="flex-1 basis-[320px]"
            >
              <h3 className="font-display font-light text-2xl md:text-3xl mb-6">
                Costs and payment
              </h3>
              <div className="bg-background border border-border p-6 mb-4">
                <p className="font-body text-xs tracking-widest uppercase text-primary mb-2">
                  Consultation: $350
                </p>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  Move forward with the design, and it's free: the full amount
                  is credited toward your project.
                </p>
              </div>
              {[
                "Multiple rooms: discounted package pricing, quoted after the consultation",
                "Payment: 50% to begin, 45% after design revisions, 5% at project completion",
                "Furniture, contractor, and build costs are not part of the design fee. You pay for them directly.",
              ].map((item, i) => (
                <p
                  key={i}
                  className="font-body text-xs md:text-sm text-muted-foreground leading-relaxed py-3 border-t border-border"
                >
                  {item}
                </p>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Recent work ───────────────────────────────── */}
      <section className="px-6 md:px-16 lg:px-24 py-20 md:py-28">
        <div className="max-w-[1200px] mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display font-light text-3xl md:text-4xl lg:text-5xl mb-12"
          >
            Recent work
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {[
              { label: "I Don't Want To Hear It", slug: "/work/i-dont-want-to-hear-it", image: idwthiCover },
              { label: "The Adaptive Frame", slug: "/work/the-adaptive-frame", image: heroImg1 },
            ].map((project, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
              >
                <Link
                  to={project.slug}
                  className="group flex flex-col gap-4 no-underline"
                >
                  <div className="h-[380px] overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.label}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex justify-between items-baseline">
                    <span className="font-display font-light text-2xl">
                      {project.label}
                    </span>
                    <span className="font-body text-xs tracking-widest uppercase text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                      View project
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────────────── */}
      <section className="border-t border-border">
        <div className="max-w-[1200px] mx-auto px-6 md:px-16 lg:px-24 py-20 md:py-28">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display font-light text-3xl md:text-4xl lg:text-5xl mb-12"
          >
            FAQ
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-x-14"
          >
            {[faqs.slice(0, Math.ceil(faqs.length / 2)), faqs.slice(Math.ceil(faqs.length / 2))].map((col, ci) => (
              <Accordion key={ci} type="single" collapsible>
                {col.map((faq, i) => (
                  <AccordionItem
                    key={i}
                    value={`faq-${ci}-${i}`}
                    className="border-t border-border border-b-0"
                  >
                    <AccordionTrigger className="font-body text-sm text-left py-5 hover:no-underline hover:text-foreground/80 tracking-wide font-normal">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="font-body text-xs md:text-sm text-muted-foreground leading-relaxed pb-5">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Get started ───────────────────────────────── */}
      <section id="start" style={{ backgroundColor: "#6C2915" }} className="mt-20 md:mt-32">
        <div className="max-w-[1200px] mx-auto px-6 md:px-16 lg:px-24 py-24 md:py-32 flex flex-col items-center text-center gap-7">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-body text-xs tracking-ultra-wide uppercase text-white/50"
          >
            Get started
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="font-display font-light text-3xl md:text-4xl lg:text-5xl max-w-2xl leading-tight text-white"
          >
            A finished room, designed, sourced, and ordered for you.
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.16 }}
          >
            <Link
              to="/contact"
              className="inline-flex items-center min-h-[52px] px-8 border border-white/40 font-body text-xs tracking-widest uppercase text-white hover:bg-white hover:text-foreground transition-colors duration-300"
            >
              Book your free 20-minute intro call
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default Services;
