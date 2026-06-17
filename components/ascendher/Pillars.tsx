import Reveal from "./Reveal";

const pillars = [
  {
    label: "Confidence",
    line: "Quiet the inner critic. Build a voice that backs you.",
  },
  {
    label: "Career & purpose",
    line: "Negotiate, pivot, lead — with a strategist in your corner.",
  },
  {
    label: "Wellbeing",
    line: "Boundaries, rest, and rhythms that actually hold.",
  },
  {
    label: "Relationships",
    line: "Hard conversations, rehearsed and softened, before they happen.",
  },
];

export default function Pillars() {
  return (
    <section id="pillars" className="relative px-6 py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-[0.9fr_1.1fr] md:items-center">
        <Reveal>
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-ascend-gold">
            What she helps with
          </p>
          <h2 className="font-fraunces text-4xl font-light leading-[1.1] text-ascend-cream md:text-[3rem]">
            One companion for the
            <br />
            whole of <span className="italic text-ascend-rose">you.</span>
          </h2>
          <p className="mt-6 max-w-md text-lg font-light leading-relaxed text-ascend-cream/60">
            Life doesn&apos;t arrive in neat categories, and neither does Ascendher.
            She holds the full picture — and meets you wherever the growth is
            asking to happen.
          </p>
        </Reveal>

        <div className="flex flex-col">
          {pillars.map((p, i) => (
            <Reveal key={p.label} delay={i * 0.08}>
              <div className="group flex items-baseline gap-6 border-t border-white/[0.08] py-6 transition-colors hover:border-ascend-gold/30">
                <span className="font-fraunces text-sm text-ascend-gold/60">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="font-fraunces text-2xl font-medium text-ascend-cream transition-transform duration-300 group-hover:translate-x-1">
                    {p.label}
                  </h3>
                  <p className="mt-1 text-[15px] font-light text-ascend-cream/55">
                    {p.line}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
