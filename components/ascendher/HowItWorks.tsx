import Reveal from "./Reveal";

const steps = [
  {
    n: "01",
    title: "She gets to know you",
    body: "A warm, unhurried intake — your season of life, your hopes, what's been heavy. No forms that feel like a job application.",
  },
  {
    n: "02",
    title: "Your plan takes shape",
    body: "Ascendher translates the big, blurry vision into a clear weekly rhythm of small, doable moves — and books them into your real days.",
  },
  {
    n: "03",
    title: "You rise, together",
    body: "Daily check-ins, on-demand coaching, and automated reflections keep momentum alive. You grow; she keeps pace and keeps notes.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="relative px-6 py-24 md:py-32">
      {/* soft top hairline */}
      <div className="mx-auto mb-20 h-px max-w-6xl ascend-hairline border-t" />
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-2xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-ascend-gold">
            How it works
          </p>
          <h2 className="font-fraunces text-4xl font-light leading-[1.08] text-ascend-cream md:text-[3.1rem]">
            Three steps from{" "}
            <span className="italic text-ascend-rose">stuck</span> to soaring.
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.04] md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.1}>
              <div className="ascend-grain relative h-full bg-ascend-ink/60 p-9">
                <span className="font-fraunces text-5xl font-light text-ascend-gold/35">
                  {s.n}
                </span>
                <h3 className="mt-6 font-fraunces text-2xl font-medium text-ascend-cream">
                  {s.title}
                </h3>
                <p className="mt-3 text-[15px] font-light leading-relaxed text-ascend-cream/60">
                  {s.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
