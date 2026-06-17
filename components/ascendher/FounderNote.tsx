import Reveal from "./Reveal";

export default function FounderNote() {
  return (
    <section className="ascend-grain relative overflow-hidden px-6 py-28 md:py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-60"
        style={{
          background:
            "radial-gradient(90% 70% at 50% 120%, rgba(231,154,147,0.22), transparent 60%)",
        }}
      />
      <Reveal className="mx-auto max-w-3xl text-center">
        <span className="font-fraunces text-6xl leading-none text-ascend-gold/40">“</span>
        <blockquote className="-mt-4 font-fraunces text-3xl font-light leading-[1.28] tracking-[-0.01em] text-ascend-cream md:text-[2.6rem]">
          Every woman deserves a coach in her corner. Not someday, when she can
          afford it — <span className="italic text-ascend-rose">tonight</span>,
          when the doubt is loudest.
        </blockquote>
        <p className="mt-8 text-sm uppercase tracking-[0.22em] text-ascend-cream/55">
          — The reason we&apos;re building Ascendher
        </p>
      </Reveal>
    </section>
  );
}
