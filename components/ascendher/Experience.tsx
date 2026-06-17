import Reveal from "./Reveal";

const features = [
  {
    glyph: "✶",
    title: "A coach who remembers everything",
    body: "She holds your goals, your patterns, and last week's hard conversation — so every session starts where you left off, never from zero.",
    span: "md:col-span-3",
  },
  {
    glyph: "◇",
    title: "Growth plans that adapt",
    body: "Tell her where you want to go. Ascendher reverse-engineers a weekly plan and quietly reshapes it as your life shifts.",
    span: "md:col-span-3",
  },
  {
    glyph: "❍",
    title: "Always awake",
    body: "Spiraling at midnight? Big meeting in five? She's there — steady, present, and fully yours.",
    span: "md:col-span-2",
  },
  {
    glyph: "✦",
    title: "Gentle accountability",
    body: "Automated nudges, check-ins, and reflections that feel like a friend texting — not a to-do list nagging.",
    span: "md:col-span-2",
  },
  {
    glyph: "❖",
    title: "Reflection on tap",
    body: "Voice or type a brain-dump and get it mirrored back as clarity: themes, blind spots, and your next true step.",
    span: "md:col-span-2",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative px-6 py-28 md:py-36">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-ascend-gold">
            The experience
          </p>
          <h2 className="font-fraunces text-4xl font-light leading-[1.08] tracking-[-0.01em] text-ascend-cream md:text-[3.1rem]">
            Coaching that finally moves
            <br />
            at the speed of <span className="italic text-ascend-rose">your life.</span>
          </h2>
          <p className="mt-6 text-lg font-light text-ascend-cream/60">
            Not another app full of generic affirmations. A genuine companion —
            powered by AI automation, shaped entirely around you.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-6">
          {features.map((f, i) => (
            <Reveal
              key={f.title}
              delay={(i % 2) * 0.08}
              className={f.span}
            >
              <article className="group ascend-grain relative h-full overflow-hidden rounded-3xl border border-white/[0.07] bg-ascend-panel/60 p-8 transition-colors duration-500 hover:border-ascend-gold/30">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-ascend-gold/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                />
                <span className="text-2xl text-ascend-gold">{f.glyph}</span>
                <h3 className="mt-5 font-fraunces text-2xl font-medium leading-snug text-ascend-cream">
                  {f.title}
                </h3>
                <p className="mt-3 text-[15px] font-light leading-relaxed text-ascend-cream/60">
                  {f.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
