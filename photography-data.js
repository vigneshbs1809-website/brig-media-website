/**
 * Brig Media — Centralized Photography Archive Configuration
 *
 * 47 unique optimized WebP photographs from photos/ with accurate dimensions,
 * responsive srcset, category/tag metadata, and descriptive alt text.
 * Featured homepage Masonry uses 10 cards across 3 columns (4 left, 2 centre, 4 right).
 */
(function (global) {
  "use strict";

  const categories = [
    {
      id: "product-commercial",
      num: "01",
      title: "Product & Commercial",
      description: "Precision studio lighting and commercial campaigns crafted to elevate physical products."
    },
    {
      id: "food-hospitality",
      num: "02",
      title: "Food & Hospitality",
      description: "Atmospheric culinary, café, restaurant and hospitality imagery rich in texture and mood."
    },
    {
      id: "fashion-lifestyle",
      num: "03",
      title: "Fashion & Lifestyle",
      description: "Editorial portraits, lookbooks and human-centred brand storytelling."
    },
    {
      id: "events-experiences",
      num: "04",
      title: "Events & Experiences",
      description: "Live concerts, corporate launches, celebrations and cultural moments captured as they unfold."
    },
    {
      id: "automotive",
      num: "05",
      title: "Automotive",
      description: "Superbikes, luxury SUVs and classic automotive photography."
    }
  ];

  const photos = [
    // === HOMEPAGE FEATURED MASONRY (10 cards: 4 left, 2 centre, 4 right) ===
    // Left Column (4 cards)
    {
      id: "feat-01",
      src: "assets/photography/ducati-panigale-front.webp",
      thumbSrc: "assets/photography/ducati-panigale-front-thumb.webp",
      srcset: "assets/photography/ducati-panigale-front-thumb.webp 640w, assets/photography/ducati-panigale-front.webp 1200w",
      width: 1200,
      height: 1800,
      aspect: "portrait",
      ratio: "2 / 3",
      objectPosition: "center center",
      column: 0,
      category: "product-commercial",
      tags: ["automotive"],
      alt: "Red Ducati Panigale superbike three-quarter front commercial photograph",
      featured: true,
      order: 1
    },
    {
      id: "feat-02",
      src: "assets/photography/procston-cm-bouquet-group.webp",
      thumbSrc: "assets/photography/procston-cm-bouquet-group-thumb.webp",
      srcset: "assets/photography/procston-cm-bouquet-group-thumb.webp 880w, assets/photography/procston-cm-bouquet-group.webp 1600w",
      width: 1600,
      height: 1067,
      aspect: "landscape",
      ratio: "16 / 10",
      objectPosition: "center 20%",
      column: 0,
      category: "events-experiences",
      alt: "Procston corporate launch event with Karnataka Chief Minister Siddaramaiah receiving a floral bouquet",
      featured: true,
      order: 2
    },
    {
      id: "feat-07",
      src: "assets/photography/ducati-aerodynamic-winglet.webp",
      thumbSrc: "assets/photography/ducati-aerodynamic-winglet-thumb.webp",
      srcset: "assets/photography/ducati-aerodynamic-winglet-thumb.webp 640w, assets/photography/ducati-aerodynamic-winglet.webp 1200w",
      width: 1200,
      height: 1800,
      aspect: "portrait",
      ratio: "16 / 10",
      objectPosition: "center 38%",
      column: 0,
      category: "product-commercial",
      tags: ["automotive"],
      alt: "Close-up of red Ducati Panigale front fairing, headlamp and aerodynamic winglet",
      featured: true,
      order: 7
    },
    {
      id: "feat-08",
      src: "assets/photography/superbikes-ducati-kawasaki.webp",
      thumbSrc: "assets/photography/superbikes-ducati-kawasaki-thumb.webp",
      srcset: "assets/photography/superbikes-ducati-kawasaki-thumb.webp 640w, assets/photography/superbikes-ducati-kawasaki.webp 1200w",
      width: 1200,
      height: 1800,
      aspect: "portrait",
      ratio: "16 / 10",
      objectPosition: "center 45%",
      column: 0,
      category: "fashion-lifestyle",
      tags: ["automotive"],
      alt: "Red Ducati and black Kawasaki Ninja superbikes parked side by side outdoors",
      featured: true,
      order: 8
    },

    // Centre Column (2 tall cards — preserved untouched)
    {
      id: "feat-03",
      src: "assets/photography/porsche-cayenne-foliage.webp",
      thumbSrc: "assets/photography/porsche-cayenne-foliage-thumb.webp",
      srcset: "assets/photography/porsche-cayenne-foliage-thumb.webp 640w, assets/photography/porsche-cayenne-foliage.webp 1200w",
      width: 1200,
      height: 1800,
      aspect: "portrait",
      ratio: "2 / 3",
      objectPosition: "center center",
      column: 1,
      category: "fashion-lifestyle",
      tags: ["automotive"],
      alt: "Black Porsche SUV framed through tropical foliage in warm Bengaluru afternoon light",
      featured: true,
      order: 3
    },
    {
      id: "feat-04",
      src: "assets/photography/ducati-brembo-detail.webp",
      thumbSrc: "assets/photography/ducati-brembo-detail-thumb.webp",
      srcset: "assets/photography/ducati-brembo-detail-thumb.webp 640w, assets/photography/ducati-brembo-detail.webp 1200w",
      width: 1200,
      height: 1800,
      aspect: "portrait",
      ratio: "2 / 3",
      objectPosition: "center center",
      column: 1,
      category: "product-commercial",
      tags: ["automotive"],
      alt: "Close-up commercial photograph of Ducati Brembo brake caliper and gold Ohlins front fork",
      featured: true,
      order: 4
    },

    // Right Column (4 cards)
    {
      id: "feat-05",
      src: "assets/photography/hayabusa-night-shell.webp",
      thumbSrc: "assets/photography/hayabusa-night-shell-thumb.webp",
      srcset: "assets/photography/hayabusa-night-shell-thumb.webp 641w, assets/photography/hayabusa-night-shell.webp 1202w",
      width: 1202,
      height: 1800,
      aspect: "portrait",
      ratio: "2 / 3",
      objectPosition: "center center",
      column: 2,
      category: "fashion-lifestyle",
      tags: ["automotive"],
      alt: "White Suzuki Hayabusa superbike parked under warm neon fuel station lights at night",
      featured: true,
      order: 5
    },
    {
      id: "feat-06",
      src: "assets/photography/procston-cm-conference-portrait.webp",
      thumbSrc: "assets/photography/procston-cm-conference-portrait-thumb.webp",
      srcset: "assets/photography/procston-cm-conference-portrait-thumb.webp 880w, assets/photography/procston-cm-conference-portrait.webp 1600w",
      width: 1600,
      height: 1456,
      aspect: "landscape",
      ratio: "16 / 10",
      objectPosition: "center 18%",
      column: 2,
      category: "events-experiences",
      alt: "Karnataka Chief Minister Siddaramaiah seated at the conference table during the Procston event",
      featured: true,
      order: 6
    },
    {
      id: "feat-09",
      src: "assets/photography/ducati-rear-ohlins.webp",
      thumbSrc: "assets/photography/ducati-rear-ohlins-thumb.webp",
      srcset: "assets/photography/ducati-rear-ohlins-thumb.webp 640w, assets/photography/ducati-rear-ohlins.webp 1200w",
      width: 1200,
      height: 1800,
      aspect: "portrait",
      ratio: "16 / 10",
      objectPosition: "center 45%",
      column: 2,
      category: "product-commercial",
      tags: ["automotive"],
      alt: "Detailed commercial shot of Ducati rear Ohlins suspension, carbon guard and alloy rearset",
      featured: true,
      order: 9
    },
    {
      id: "feat-10",
      src: "assets/photography/mercedes-w124-monoblock.webp",
      thumbSrc: "assets/photography/mercedes-w124-monoblock-thumb.webp",
      srcset: "assets/photography/mercedes-w124-monoblock-thumb.webp 640w, assets/photography/mercedes-w124-monoblock.webp 1200w",
      width: 1200,
      height: 1800,
      aspect: "portrait",
      ratio: "16 / 10",
      objectPosition: "center 55%",
      column: 2,
      category: "fashion-lifestyle",
      tags: ["automotive"],
      alt: "Classic dark Mercedes-Benz sedan rear quarter and polished alloy wheel in dappled shade",
      featured: true,
      order: 10
    },

    // === ADDITIONAL ARCHIVE PHOTOGRAPHS (Collection Page /photography) ===
    {
      id: "arch-11",
      src: "assets/photography/mercedes-convoy-festive.webp",
      thumbSrc: "assets/photography/mercedes-convoy-festive-thumb.webp",
      srcset: "assets/photography/mercedes-convoy-festive-thumb.webp 960w, assets/photography/mercedes-convoy-festive.webp 1800w",
      width: 1800,
      height: 1200,
      aspect: "landscape",
      category: "events-experiences",
      tags: ["automotive"],
      alt: "Festive Ayudha Puja convoy of garlanded Mercedes-Benz and SUVs under sunlit trees",
      featured: false,
      order: 11
    },
    {
      id: "arch-12",
      src: "assets/photography/mercedes-heritage-garland.webp",
      thumbSrc: "assets/photography/mercedes-heritage-garland-thumb.webp",
      srcset: "assets/photography/mercedes-heritage-garland-thumb.webp 960w, assets/photography/mercedes-heritage-garland.webp 1800w",
      width: 1800,
      height: 1200,
      aspect: "landscape",
      category: "events-experiences",
      tags: ["automotive"],
      alt: "Lineup of classic and modern Mercedes-Benz cars adorned with marigold garlands for celebration",
      featured: false,
      order: 12
    },
    {
      id: "arch-13",
      src: "assets/photography/ducati-golden-hour.webp",
      thumbSrc: "assets/photography/ducati-golden-hour-thumb.webp",
      srcset: "assets/photography/ducati-golden-hour-thumb.webp 640w, assets/photography/ducati-golden-hour.webp 1200w",
      width: 1200,
      height: 1800,
      aspect: "portrait",
      category: "fashion-lifestyle",
      tags: ["automotive"],
      alt: "Red Ducati Panigale parked outdoors with riders socializing in warm morning light",
      featured: false,
      order: 13
    },
    {
      id: "arch-14",
      src: "assets/photography/mercedes-thars-garage-puja.webp",
      thumbSrc: "assets/photography/mercedes-thars-garage-puja-thumb.webp",
      srcset: "assets/photography/mercedes-thars-garage-puja-thumb.webp 640w, assets/photography/mercedes-thars-garage-puja.webp 1200w",
      width: 1200,
      height: 1800,
      aspect: "portrait",
      category: "events-experiences",
      tags: ["automotive"],
      alt: "Garlanded off-roader and Mercedes-Benz parked in a covered garage for Ayudha Puja",
      featured: false,
      order: 14
    },
    {
      id: "arch-15",
      src: "assets/photography/mercedes-tree-lined-drive.webp",
      thumbSrc: "assets/photography/mercedes-tree-lined-drive-thumb.webp",
      srcset: "assets/photography/mercedes-tree-lined-drive-thumb.webp 638w, assets/photography/mercedes-tree-lined-drive.webp 1195w",
      width: 1195,
      height: 1800,
      aspect: "portrait",
      category: "events-experiences",
      tags: ["automotive"],
      alt: "Classic garlanded Mercedes-Benz parked on a sunlit tree-lined residential street",
      featured: false,
      order: 15
    },
    {
      id: "arch-16",
      src: "assets/photography/riders-group-outdoors.webp",
      thumbSrc: "assets/photography/riders-group-outdoors-thumb.webp",
      srcset: "assets/photography/riders-group-outdoors-thumb.webp 880w, assets/photography/riders-group-outdoors.webp 1600w",
      width: 1600,
      height: 1067,
      aspect: "landscape",
      category: "fashion-lifestyle",
      tags: ["automotive", "events-experiences"],
      alt: "Group of women motorcycle riders holding coffee cups outdoors before a group ride",
      featured: false,
      order: 16
    },
    {
      id: "arch-17",
      src: "assets/photography/riders-hillside-steps.webp",
      thumbSrc: "assets/photography/riders-hillside-steps-thumb.webp",
      srcset: "assets/photography/riders-hillside-steps-thumb.webp 587w, assets/photography/riders-hillside-steps.webp 1067w",
      width: 1067,
      height: 1600,
      aspect: "portrait",
      category: "fashion-lifestyle",
      tags: ["events-experiences"],
      alt: "Group of riders seated on misty hillside steps surrounded by lush greenery",
      featured: false,
      order: 17
    },
    {
      id: "arch-19",
      src: "assets/photography/saree-blue-marigold.webp",
      thumbSrc: "assets/photography/saree-blue-marigold-thumb.webp",
      srcset: "assets/photography/saree-blue-marigold-thumb.webp 587w, assets/photography/saree-blue-marigold.webp 1067w",
      width: 1067,
      height: 1600,
      aspect: "portrait",
      category: "fashion-lifestyle",
      alt: "Smiling portrait in a blue silk saree framed by marigold flower garlands",
      featured: false,
      order: 19
    },
    {
      id: "arch-21",
      src: "assets/photography/oxidized-silver-jewelry.webp",
      thumbSrc: "assets/photography/oxidized-silver-jewelry-thumb.webp",
      srcset: "assets/photography/oxidized-silver-jewelry-thumb.webp 587w, assets/photography/oxidized-silver-jewelry.webp 1067w",
      width: 1067,
      height: 1600,
      aspect: "portrait",
      category: "product-commercial",
      tags: ["fashion-lifestyle"],
      alt: "Editorial close-up of oxidized silver statement earring and ring",
      featured: false,
      order: 21
    },
    {
      id: "arch-22",
      src: "assets/photography/saree-copper-seated.webp",
      thumbSrc: "assets/photography/saree-copper-seated-thumb.webp",
      srcset: "assets/photography/saree-copper-seated-thumb.webp 587w, assets/photography/saree-copper-seated.webp 1067w",
      width: 1067,
      height: 1600,
      aspect: "portrait",
      category: "fashion-lifestyle",
      alt: "Evening portrait of a woman seated in a lustrous copper silk saree",
      featured: false,
      order: 22
    },
    {
      id: "arch-23",
      src: "assets/photography/saree-copper-standing.webp",
      thumbSrc: "assets/photography/saree-copper-standing-thumb.webp",
      srcset: "assets/photography/saree-copper-standing-thumb.webp 587w, assets/photography/saree-copper-standing.webp 1067w",
      width: 1067,
      height: 1600,
      aspect: "portrait",
      category: "fashion-lifestyle",
      alt: "Full-length evening portrait in a copper silk saree with festive lighting",
      featured: false,
      order: 23
    },
    {
      id: "arch-26",
      src: "assets/photography/saree-olive-smile.webp",
      thumbSrc: "assets/photography/saree-olive-smile-thumb.webp",
      srcset: "assets/photography/saree-olive-smile-thumb.webp 587w, assets/photography/saree-olive-smile.webp 1067w",
      width: 1067,
      height: 1600,
      aspect: "portrait",
      category: "fashion-lifestyle",
      alt: "Candid smiling portrait in an olive silk saree during an evening celebration",
      featured: false,
      order: 26
    },
    {
      id: "arch-27",
      src: "assets/photography/saree-olive-portrait.webp",
      thumbSrc: "assets/photography/saree-olive-portrait-thumb.webp",
      srcset: "assets/photography/saree-olive-portrait-thumb.webp 587w, assets/photography/saree-olive-portrait.webp 1067w",
      width: 1067,
      height: 1600,
      aspect: "portrait",
      category: "fashion-lifestyle",
      alt: "Warm editorial portrait in an olive and cream silk saree",
      featured: false,
      order: 27
    },
    {
      id: "arch-28",
      src: "assets/photography/festive-floral-rangoli.webp",
      thumbSrc: "assets/photography/festive-floral-rangoli-thumb.webp",
      srcset: "assets/photography/festive-floral-rangoli-thumb.webp 587w, assets/photography/festive-floral-rangoli.webp 1067w",
      width: 1067,
      height: 1600,
      aspect: "portrait",
      category: "events-experiences",
      tags: ["fashion-lifestyle"],
      alt: "Woman arranging fresh marigold petals and diyas around a festive floral rangoli",
      featured: false,
      order: 28
    },
    {
      id: "arch-29",
      src: "assets/photography/saree-orange-evening.webp",
      thumbSrc: "assets/photography/saree-orange-evening-thumb.webp",
      srcset: "assets/photography/saree-orange-evening-thumb.webp 587w, assets/photography/saree-orange-evening.webp 1067w",
      width: 1067,
      height: 1600,
      aspect: "portrait",
      category: "fashion-lifestyle",
      alt: "Evening portrait of a woman in a vibrant orange silk saree",
      featured: false,
      order: 29
    },
    {
      id: "arch-30",
      src: "assets/photography/saree-duo-evening.webp",
      thumbSrc: "assets/photography/saree-duo-evening-thumb.webp",
      srcset: "assets/photography/saree-duo-evening-thumb.webp 587w, assets/photography/saree-duo-evening.webp 1067w",
      width: 1067,
      height: 1600,
      aspect: "portrait",
      category: "fashion-lifestyle",
      tags: ["events-experiences"],
      alt: "Two women seated in orange and magenta silk sarees during a festive evening gathering",
      featured: false,
      order: 30
    },
    {
      id: "arch-32",
      src: "assets/photography/stunt-wheelie-rear.webp",
      thumbSrc: "assets/photography/stunt-wheelie-rear-thumb.webp",
      srcset: "assets/photography/stunt-wheelie-rear-thumb.webp 695w, assets/photography/stunt-wheelie-rear.webp 1263w",
      width: 1263,
      height: 1600,
      aspect: "portrait",
      category: "events-experiences",
      tags: ["automotive"],
      alt: "Motorcycle stunt rider performing a wheelie before a cheering crowd",
      featured: false,
      order: 32
    },
    {
      id: "arch-33",
      src: "assets/photography/ktm-stunt-vertical-wheelie.webp",
      thumbSrc: "assets/photography/ktm-stunt-vertical-wheelie-thumb.webp",
      srcset: "assets/photography/ktm-stunt-vertical-wheelie-thumb.webp 670w, assets/photography/ktm-stunt-vertical-wheelie.webp 1217w",
      width: 1217,
      height: 1600,
      aspect: "portrait",
      category: "events-experiences",
      tags: ["automotive"],
      alt: "Orange KTM stunt rider executing a vertical wheelie at a live motorsport show",
      featured: false,
      order: 33
    },
    {
      id: "arch-34",
      src: "assets/photography/ktm-stunt-crowd-wheelie.webp",
      thumbSrc: "assets/photography/ktm-stunt-crowd-wheelie-thumb.webp",
      srcset: "assets/photography/ktm-stunt-crowd-wheelie-thumb.webp 590w, assets/photography/ktm-stunt-crowd-wheelie.webp 1073w",
      width: 1073,
      height: 1600,
      aspect: "portrait",
      category: "events-experiences",
      tags: ["automotive"],
      alt: "Stunt motorcyclist balancing an upright wheelie in front of spectators",
      featured: false,
      order: 34
    },
    {
      id: "arch-35",
      src: "assets/photography/stunt-rider-arena.webp",
      thumbSrc: "assets/photography/stunt-rider-arena-thumb.webp",
      srcset: "assets/photography/stunt-rider-arena-thumb.webp 644w, assets/photography/stunt-rider-arena.webp 1171w",
      width: 1171,
      height: 1600,
      aspect: "portrait",
      category: "events-experiences",
      tags: ["automotive"],
      alt: "Motorcycle stunt performer riding past spectators at an outdoor arena event",
      featured: false,
      order: 35
    },
    {
      id: "arch-36",
      src: "assets/photography/bmw-s1000rr-headlamps.webp",
      thumbSrc: "assets/photography/bmw-s1000rr-headlamps-thumb.webp",
      srcset: "assets/photography/bmw-s1000rr-headlamps-thumb.webp 587w, assets/photography/bmw-s1000rr-headlamps.webp 1067w",
      width: 1067,
      height: 1600,
      aspect: "portrait",
      category: "product-commercial",
      tags: ["automotive"],
      alt: "Dramatic front commercial photograph of a black BMW S1000RR superbike with glowing LED headlamps",
      featured: false,
      order: 36
    },
    {
      id: "arch-37",
      src: "assets/photography/toyota-hilux-maroon.webp",
      thumbSrc: "assets/photography/toyota-hilux-maroon-thumb.webp",
      srcset: "assets/photography/toyota-hilux-maroon-thumb.webp 680w, assets/photography/toyota-hilux-maroon.webp 1236w",
      width: 1236,
      height: 1600,
      aspect: "portrait",
      category: "automotive",
      tags: ["product-commercial"],
      alt: "Maroon Toyota Hilux pickup truck three-quarter front commercial exterior shot",
      featured: false,
      order: 37
    },
    {
      id: "arch-38",
      src: "assets/photography/toyota-hilux-grille.webp",
      thumbSrc: "assets/photography/toyota-hilux-grille-thumb.webp",
      srcset: "assets/photography/toyota-hilux-grille-thumb.webp 587w, assets/photography/toyota-hilux-grille.webp 1067w",
      width: 1067,
      height: 1600,
      aspect: "portrait",
      category: "automotive",
      tags: ["product-commercial"],
      alt: "Front grille and chrome badge close-up of a maroon Toyota Hilux",
      featured: false,
      order: 38
    },
    {
      id: "arch-39",
      src: "assets/photography/mercedes-w123-classic-front.webp",
      thumbSrc: "assets/photography/mercedes-w123-classic-front-thumb.webp",
      srcset: "assets/photography/mercedes-w123-classic-front-thumb.webp 587w, assets/photography/mercedes-w123-classic-front.webp 1066w",
      width: 1066,
      height: 1600,
      aspect: "portrait",
      category: "automotive",
      tags: ["fashion-lifestyle"],
      alt: "Classic white Mercedes-Benz W123 sedan front chrome grille and headlamp portrait",
      featured: false,
      order: 39
    },
    {
      id: "arch-40",
      src: "assets/photography/procston-puja-ceremony.webp",
      thumbSrc: "assets/photography/procston-puja-ceremony-thumb.webp",
      srcset: "assets/photography/procston-puja-ceremony-thumb.webp 587w, assets/photography/procston-puja-ceremony.webp 1067w",
      width: 1067,
      height: 1600,
      aspect: "portrait",
      category: "events-experiences",
      alt: "Traditional inauguration puja ceremony inside the Procston office",
      featured: false,
      order: 40
    },
    {
      id: "arch-41",
      src: "assets/photography/procston-puja-altar.webp",
      thumbSrc: "assets/photography/procston-puja-altar-thumb.webp",
      srcset: "assets/photography/procston-puja-altar-thumb.webp 587w, assets/photography/procston-puja-altar.webp 1067w",
      width: 1067,
      height: 1600,
      aspect: "portrait",
      category: "events-experiences",
      alt: "Marigold-draped inauguration altar beneath the Procston office wall logo",
      featured: false,
      order: 41
    },
    {
      id: "arch-42",
      src: "assets/photography/procston-puja-blessings.webp",
      thumbSrc: "assets/photography/procston-puja-blessings-thumb.webp",
      srcset: "assets/photography/procston-puja-blessings-thumb.webp 666w, assets/photography/procston-puja-blessings.webp 1210w",
      width: 1210,
      height: 1600,
      aspect: "portrait",
      category: "events-experiences",
      alt: "Priest offering traditional blessings during the Procston office launch ceremony",
      featured: false,
      order: 42
    },
    {
      id: "arch-43",
      src: "assets/photography/procston-inauguration-garland.webp",
      thumbSrc: "assets/photography/procston-inauguration-garland-thumb.webp",
      srcset: "assets/photography/procston-inauguration-garland-thumb.webp 702w, assets/photography/procston-inauguration-garland.webp 1276w",
      width: 1276,
      height: 1600,
      aspect: "portrait",
      category: "events-experiences",
      alt: "Garlanded ceremonial portrait framed by fresh banana leaves at the Procston launch",
      featured: false,
      order: 43
    },
    {
      id: "arch-44",
      src: "assets/photography/procston-floral-arch.webp",
      thumbSrc: "assets/photography/procston-floral-arch-thumb.webp",
      srcset: "assets/photography/procston-floral-arch-thumb.webp 880w, assets/photography/procston-floral-arch.webp 1600w",
      width: 1600,
      height: 1182,
      aspect: "landscape",
      category: "events-experiences",
      alt: "Fresh floral arch and marigold garlands decorating the Procston inauguration venue",
      featured: false,
      order: 44
    },
    {
      id: "arch-45",
      src: "assets/photography/procston-conference-hall.webp",
      thumbSrc: "assets/photography/procston-conference-hall-thumb.webp",
      srcset: "assets/photography/procston-conference-hall-thumb.webp 704w, assets/photography/procston-conference-hall.webp 1280w",
      width: 1280,
      height: 1600,
      aspect: "portrait",
      category: "events-experiences",
      alt: "Corporate conference room styled with floral doorway decor for the Procston launch",
      featured: false,
      order: 45
    },
    {
      id: "arch-46",
      src: "assets/photography/procston-cm-arrival.webp",
      thumbSrc: "assets/photography/procston-cm-arrival-thumb.webp",
      srcset: "assets/photography/procston-cm-arrival-thumb.webp 880w, assets/photography/procston-cm-arrival.webp 1600w",
      width: 1600,
      height: 1067,
      aspect: "landscape",
      category: "events-experiences",
      alt: "Karnataka Chief Minister Siddaramaiah arriving at the Procston corporate launch event",
      featured: false,
      order: 46
    },
    {
      id: "arch-47",
      src: "assets/photography/procston-cm-greeting.webp",
      thumbSrc: "assets/photography/procston-cm-greeting-thumb.webp",
      srcset: "assets/photography/procston-cm-greeting-thumb.webp 880w, assets/photography/procston-cm-greeting.webp 1600w",
      width: 1600,
      height: 1115,
      aspect: "landscape",
      category: "events-experiences",
      alt: "Host welcoming Karnataka Chief Minister Siddaramaiah at the Procston event",
      featured: false,
      order: 47
    }
  ];

  global.BRIG_PHOTOGRAPHY = {
    categories,
    photos,
    getFeaturedPhotos: function (catId) {
      const list = photos
        .filter((p) => p.featured)
        .sort((a, b) => (a.order || 0) - (b.order || 0));
      if (!catId || catId === "all") return list;
      return photos
        .filter((p) => p.category === catId || (Array.isArray(p.tags) && p.tags.includes(catId)))
        .sort((a, b) => (a.order || 0) - (b.order || 0));
    },
    getPhotosByCategory: function (catId) {
      const sorted = photos.slice().sort((a, b) => (a.order || 0) - (b.order || 0));
      if (!catId || catId === "all") return sorted;
      return sorted.filter((p) => p.category === catId || (Array.isArray(p.tags) && p.tags.includes(catId)));
    },
    getCategoryById: function (catId) {
      return categories.find((c) => c.id === catId) || null;
    }
  };
})(window);
