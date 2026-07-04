# Steel & Stiletto Consulting — Production Website

Dark luxury SaaS website for Steel & Stiletto Consulting — AI systems and coaching for contractors.

## Structure

```
site/
├── index.html          Main HTML (all sections)
├── styles.css          Full custom CSS (no frameworks)
├── script.js           Vanilla JS animations & interactions
├── assets/
│   ├── icons/
│   │   └── favicon.svg Custom SVG favicon
│   └── images/         Add production images here
└── README.md
```

## Sections

1. Announcement Bar
2. Sticky Navigation (transparent → frosted glass on scroll)
3. Hero — full viewport, animated canvas background
4. Company Story
5. Why Choose Us
6. Services (6 cards)
7. How It Works (4-step process)
8. Case Studies / Portfolio
9. Statistics (animated counters)
10. Testimonials (auto-play slider)
11. Process Timeline
12. Pricing (4 tiers)
13. FAQ (smooth accordion)
14. Contact Form
15. Service Areas
16. Latest Articles
17. Call to Action
18. Footer

## Features

- **Canvas background** — animated grid + floating particles
- **Mouse glow** — radial gradient following cursor (desktop only)
- **Scroll progress bar** — neon green top bar
- **Reveal animations** — IntersectionObserver-driven, respects `prefers-reduced-motion`
- **Animated counters** — easeOutExpo, triggered on scroll
- **Testimonials slider** — auto-play, touch/swipe, keyboard nav
- **FAQ accordion** — smooth max-height transitions, accessible
- **Card tilt** — subtle 3D perspective on hover (desktop)
- **Button ripple** — click feedback on all buttons
- **Loading animation** — progress bar loader
- **Mobile menu** — full-screen overlay with focus trap

## Performance Notes

- Google Fonts loaded with `media="print"` swap technique (non-blocking)
- Canvas capped at ~30fps
- Mouse glow disabled on touch devices
- Parallax disabled on touch devices and reduced-motion
- All images should be WebP, lazy-loaded (add `loading="lazy"` to `<img>` tags)

## Images Needed (add to `assets/images/`)

| File              | Usage              | Recommended Size |
|-------------------|--------------------|-----------------|
| og-image.jpg      | OpenGraph / Twitter | 1200×630px      |
| hero-bg.jpg       | Hero background    | 1920×1080px     |
| story-photo.jpg   | Story section      | 800×1000px      |

## Contact

- **Phone:** 803-945-4013
- **Email:** info@steelandstiletto.com
- **Location:** Newberry, SC · Remote Nationwide
