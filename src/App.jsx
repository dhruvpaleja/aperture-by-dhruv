import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ADVENT, JOB, TESTS, STATICS, WORKFLOW, ME } from "./data.js";

const BASE = "./";

function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Phone({ c, dark = false, label, tone = "a" }) {
  const v = useRef(null);
  const [muted, setMuted] = useState(true);
  const toggle = () => {
    const el = v.current;
    if (!el) return;
    el.muted = !el.muted;
    if (!el.muted) { el.currentTime = 0; el.play(); }
    setMuted(el.muted);
  };
  useEffect(() => {
    const el = v.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) el.play().catch(() => {});
      else el.pause();
    }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div>
      {label && (
        <div className={`label mb-3 flex items-center gap-2 ${tone === "b" ? "text-moss-deep" : "text-bark/70"}`}>
          <span className={`inline-block size-2 rounded-full ${tone === "b" ? "bg-moss" : "bg-bark/40"}`} />
          {label}
        </div>
      )}
      <div className={`${dark ? "phone-dark" : "phone"} relative mx-auto aspect-[9/16] w-full overflow-hidden rounded-[26px] bg-ink`}>
        <video
          ref={v}
          className="absolute inset-0 h-full w-full object-cover"
          src={`${BASE}${c.file}`}
          poster={`${BASE}${c.poster}`}
          muted
          loop
          playsInline
          preload="metadata"
        />
        <button
          onClick={toggle}
          className="absolute bottom-3 right-3 rounded-full bg-black/60 backdrop-blur px-3 py-1.5 text-[12px] text-white hover:bg-black/80 transition"
          aria-label={muted ? "Turn sound on" : "Turn sound off"}
        >
          {muted ? "Tap for sound" : "Sound on"}
        </button>
      </div>
    </div>
  );
}

function Nav() {
  return (
    <header className="fixed top-0 inset-x-0 z-40 border-b border-white/10 bg-ink/85 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-5 md:px-8 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <img src={`${BASE}img/aperture-logo-white.png`} alt="Aperture" className="h-5 shrink-0" />
          <span className="hidden sm:inline label text-white/50 truncate">· advent tests, cut by Dhruv Paleja</span>
        </div>
        <a href="#me" className="shrink-0 rounded-full bg-moss text-white text-sm px-4 py-2 hover:bg-moss-deep transition">Say hi</a>
      </div>
    </header>
  );
}

function Hero() {
  const t = TESTS[0];
  return (
    <section className="relative overflow-hidden bg-sand pt-32 md:pt-40 pb-20 md:pb-24">
      <div className="grain absolute inset-0 pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8 grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
        <div>
          <Reveal><div className="label text-bark">For the Video Editor role · Aperture advent calendar</div></Reveal>
          <Reveal delay={0.05}>
            <h1 className="display mt-5 text-[clamp(2.6rem,5.8vw,5.3rem)] text-ink">
              You wrote <span className="text-moss-deep">“what to test”.</span>
              <br />I cut the tests.
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-7 max-w-xl text-lg text-ink/75 leading-relaxed">
              Every day of the{" "}
              <a href={ADVENT} target="_blank" rel="noreferrer" className="underline decoration-moss decoration-2 underline-offset-4">advent calendar</a>{" "}
              ends with a test idea. I took three of the video ads and made the B version each note describes, from the same footage. Original on the left, my cut on the right.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#tests" className="rounded-full bg-ink text-white px-6 py-3 hover:bg-bark transition">Watch the three tests</a>
              <a href="#statics" className="rounded-full border border-ink/30 px-6 py-3 hover:border-ink transition">Ideas for the static days</a>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <div className="mx-auto w-[62%] sm:w-[46%] lg:w-[62%] max-w-[300px] rotate-[2deg]">
            <Phone c={t.b} label={`Day ${t.day} · ${t.brand} · B`} tone="b" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Tests() {
  return (
    <section id="tests" className="bg-paper py-20 md:py-28 scroll-mt-16">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="label text-bark">Three tests, A against B</div>
          <h2 className="h2 mt-4 text-[clamp(2rem,4vw,3.4rem)] max-w-3xl">One change per ad. Everything else stays put.</h2>
        </Reveal>
        <div className="mt-14 space-y-16 md:space-y-24">
          {TESTS.map((t, i) => (
            <Reveal key={t.day}>
              <article className="grid lg:grid-cols-[0.95fr_1.05fr] gap-10 lg:gap-14 items-start">
                <div className={i % 2 ? "lg:order-2" : ""}>
                  <div className="label text-bark/70">Day {String(t.day).padStart(2, "0")} · {t.brand}</div>
                  <h3 className="h2 mt-3 text-[clamp(1.6rem,2.6vw,2.3rem)]">{t.title}</h3>
                  <figure className="mt-6 border-l-2 border-moss pl-5">
                    <div className="label text-moss-deep">Your note</div>
                    <blockquote className="mt-2 text-lg text-ink/85 leading-snug">“{t.note}”</blockquote>
                  </figure>
                  <div className="mt-6">
                    <div className="label text-bark/70">What I changed</div>
                    <p className="mt-2 text-ink/75 leading-relaxed">{t.change}</p>
                  </div>
                  <div className="mt-5 rounded-xl bg-sand-2/70 px-5 py-4">
                    <div className="label text-bark/70">What I’d watch</div>
                    <p className="mt-1.5 text-ink/80 leading-relaxed">{t.watch}</p>
                  </div>
                </div>
                <div className={`grid grid-cols-2 gap-4 sm:gap-7 max-w-[560px] w-full mx-auto ${i % 2 ? "lg:order-1" : ""}`}>
                  <Phone c={t.a} label="A · original" />
                  <Phone c={t.b} label={t.bLabel} tone="b" />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Statics() {
  return (
    <section id="statics" className="bg-ink text-white py-20 md:py-28 scroll-mt-16">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="label text-moss">The static days</div>
          <h2 className="h2 mt-4 text-[clamp(2rem,4vw,3.3rem)] max-w-3xl">Three of your stills, and the video I’d test against each.</h2>
        </Reveal>
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {STATICS.map((s, i) => (
            <Reveal key={s.day} delay={i * 0.07}>
              <div className="h-full rounded-2xl border border-white/12 bg-white/[0.04] overflow-hidden">
                <div className="aspect-[4/3] overflow-hidden bg-black">
                  <img src={`${BASE}${s.img}`} alt={`${s.brand} ad from day ${s.day}`} className="h-full w-full object-cover object-top" loading="lazy" />
                </div>
                <div className="p-6">
                  <div className="label text-white/50">Day {String(s.day).padStart(2, "0")} · {s.brand}</div>
                  <p className="mt-3 text-white/85 leading-relaxed">{s.idea}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Workflow() {
  return (
    <section className="bg-sand py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="label text-bark">How I’d work with your strategists</div>
          <h2 className="h2 mt-4 text-[clamp(2rem,4vw,3.3rem)] max-w-3xl">Edits that answer a question.</h2>
        </Reveal>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WORKFLOW.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.07}>
              <div className="h-full rounded-2xl bg-paper p-6 border border-bark/10">
                <div className="mono tabnum text-moss-deep text-sm">0{i + 1}</div>
                <div className="mt-3 text-xl font-semibold">{t}</div>
                <p className="mt-2 text-ink/70 leading-relaxed">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Me() {
  return (
    <section id="me" className="bg-paper py-20 md:py-28 scroll-mt-16">
      <div className="mx-auto max-w-4xl px-5 md:px-8 text-center">
        <Reveal>
          <div className="label text-bark">Who made this</div>
          <h2 className="h2 mt-4 text-[clamp(2rem,4.4vw,3.5rem)]">
            Hi, I’m Dhruv. I’d love to <span className="text-moss-deep">make these with you.</span>
          </h2>
          <p className="mt-6 text-lg text-ink/75 leading-relaxed max-w-2xl mx-auto">
            I planned Reels and wrote the hooks and captions for a creator account with 58K followers, and helped another grow to 4K.
            I edit in Premiere Pro, DaVinci Resolve and CapCut, make AI video with Google Flow, and run content and YouTube at Soul Yatri
            while finishing a B.Tech in AI. Happy on UK hours, and I can join immediately. I’ve applied for the{" "}
            <a href={JOB} target="_blank" rel="noreferrer" className="underline decoration-moss decoration-2 underline-offset-4">Video Editor role</a> too.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a href={`mailto:${ME.email}`} className="rounded-full bg-ink text-white px-6 py-3 hover:bg-bark transition">{ME.email}</a>
            <a href={ME.portfolio} target="_blank" rel="noreferrer" className="rounded-full border border-ink/30 px-6 py-3 hover:border-ink transition">Editing portfolio</a>
            <a href={ME.linkedin} target="_blank" rel="noreferrer" className="rounded-full border border-ink/30 px-6 py-3 hover:border-ink transition">LinkedIn</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-ink border-t border-white/10 py-8 text-white/55">
      <div className="mx-auto max-w-7xl px-5 md:px-8 flex flex-col md:flex-row gap-3 justify-between text-sm">
        <span>An unofficial concept by Dhruv Paleja for Aperture’s Video Editor opening. Not affiliated with Aperture or the brands shown.</span>
        <span>Ads from Aperture’s public advent calendar, re-cut for this concept only.</span>
      </div>
    </footer>
  );
}

export default function App() {
  useEffect(() => {
    let lenis;
    import("lenis").then(({ default: Lenis }) => {
      lenis = new Lenis({ lerp: 0.1 });
      const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    });
    return () => lenis && lenis.destroy();
  }, []);
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Tests />
        <Statics />
        <Workflow />
        <Me />
      </main>
      <Footer />
    </>
  );
}
