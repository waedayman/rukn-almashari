# Rukn Almashari Almutanawwia Company

Bilingual Arabic/English corporate website for شركة ركن المشاريع المتنوعة. The localized homepages are `/ar` and `/en`; seven service categories are available under each language route.

## Development

```bash
npm install
npm run dev
npm test
npm run lint
npm run build
```

The Gemini assistant requires server-side `GEMINI_API_KEY` and `GEMINI_MODEL` environment values. The API key must never use a `NEXT_PUBLIC_` prefix.

The homepage uses a locally hosted, compressed architectural video with a still poster fallback. Video playback is disabled for visitors who prefer reduced motion, and the poster remains visible if playback is unavailable.

The site has no quotation-request form or submission flow. Customers can contact the company directly by WhatsApp, phone, email, or the AI assistant.

## Reference photography

The hero footage and all seven service images are illustrative stock media, not completed company projects. Hero video and poster assets are stored under `public/videos/` and `public/images/hero/`; the seven service images are stored under `public/images/services/` and cropped to a consistent 16:10 frame.

- Hero video and poster: [Pexels video 39576513 — “Luxurious Modern Home with Pool and Palm View”](https://www.pexels.com/video/luxurious-modern-home-with-pool-and-palm-view-39576513/) by Alef Morais — [Pexels License](https://www.pexels.com/license/). The 4K source was resized and compressed to a 1280×720 H.264 loop; the loop seam is crossfaded and the poster is a WebP frame from the same clip.

- `swimming-pools.webp`: [Pexels — luxury villa with a swimming pool at dusk](https://www.pexels.com/photo/a-luxury-villa-with-a-swimming-pool-at-dusk-28054849/) — [Pexels License](https://www.pexels.com/license/).
- `sauna.webp`: [Unsplash — modern wooden sauna with ambient lighting and stone heater](https://unsplash.com/photos/modern-wooden-sauna-with-ambient-lighting-and-stone-heater-IXHVsu6n5vA) — [Unsplash License](https://unsplash.com/license).
- `jacuzzi-hydrotherapy.webp`: [Pexels — indoor whirlpool tub with water and wood accents](https://www.pexels.com/photo/a-hot-tub-with-water-in-it-in-a-wooden-cabin-27669650/) — [Pexels License](https://www.pexels.com/license/).
- `waterfall-feature.webp`: [Pexels — contemporary waterfall feature against a stone wall](https://www.pexels.com/photo/a-view-of-modern-working-fountain-against-a-stone-wall-background-14524385/) — [Pexels License](https://www.pexels.com/license/).
- `landscaping.webp`: [Unsplash — modern house with palm trees and green lawn](https://unsplash.com/photos/modern-house-with-palm-trees-and-green-lawn-BnRBFRv2WZA) by Alef Morais — [Unsplash License](https://unsplash.com/license).
- `pump-servicing.webp`: [Pexels — technician adjusting a water pump](https://www.pexels.com/photo/focused-technician-working-with-water-pump-35290675/) — [Pexels License](https://www.pexels.com/license/).
- `water-heating-equipment.webp`: [Pexels — indoor heat-pump equipment installation](https://www.pexels.com/photo/alpha-innotec-heat-pomp-20046689/) — [Pexels License](https://www.pexels.com/license/).
