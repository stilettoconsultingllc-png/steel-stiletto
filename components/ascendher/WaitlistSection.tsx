import Reveal from "./Reveal";
import WaitlistForm from "./WaitlistForm";

const perks = [
  "Founding-member pricing, locked for life",
  "First access when the private beta opens",
  "A say in the features we build next",
];

export default function WaitlistSection() {
  return (
    <section id="waitlist" className="relative px-6 py-24 md:py-32">
      <Reveal>
        <div className="ascend-grain relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-ascend-gold/20 p-10 md:p-16">
          {/* Dawn wash inside the card */}
          <div
            aria-hidden
            className="animate-dawn-drift pointer-events-none absolute inset-0 -z-10 opacity-90"
            style={{ background: "var(--dawn)" }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 bg-ascend-ink/55"
          />

          <div className="grid gap-12 md:grid-cols-[1.05fr_0.95fr] md:items-center">
            <div>
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-ascend-gold">
                The founding circle
              </p>
              <h2 className="font-fraunces text-4xl font-light leading-[1.08] text-ascend-cream md:text-[3.2rem]">
                Be among the first
                <br />
                to <span className="italic text-ascend-rose">ascend.</span>
              </h2>
              <p className="mt-6 max-w-md text-lg font-light leading-relaxed text-ascend-cream/70">
                We&apos;re opening Ascendher to a small founding circle of women.
                Add your name and we&apos;ll send your invitation first.
              </p>

              <ul className="mt-8 space-y-3">
                {perks.map((p) => (
                  <li
                    key={p}
                    className="flex items-start gap-3 text-[15px] text-ascend-cream/80"
                  >
                    <span className="mt-1 text-ascend-gold">✶</span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex justify-center md:justify-end">
              <WaitlistForm source="waitlist-section" />
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
