export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.07] px-6 py-14">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
        <a href="#top" className="flex items-baseline gap-[2px]">
          <span className="font-fraunces text-xl font-semibold text-ascend-cream">
            Ascend
          </span>
          <span className="font-fraunces text-xl font-semibold italic text-ascend-gold">
            her
          </span>
        </a>

        <p className="order-3 text-center text-xs text-ascend-cream/40 md:order-2">
          © {new Date().getFullYear()} Ascendher. Coaching, not therapy or medical
          advice. Made with intention.
        </p>

        <a
          href="#waitlist"
          className="order-2 text-sm font-semibold text-ascend-gold transition-colors hover:text-ascend-cream md:order-3"
        >
          Join the waitlist →
        </a>
      </div>
    </footer>
  );
}
