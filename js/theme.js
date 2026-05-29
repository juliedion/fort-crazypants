/* ============================================================
   FORT CRAZYPANTS — theme.js
   ─────────────────────────────────────────────────────────
   THIS IS THE ONLY FILE YOU NEED TO EDIT.

   Change colors, brand name, hero copy, product cards,
   and category cards here. Everything else updates
   automatically — no touching HTML or CSS required.
   ============================================================ */

const THEME = {

  /* ── Brand ──────────────────────────────────────────────
     name    : appears in <title> and can be used as logo text
     tagline : browser tab subtitle                          */
  brand: {
    name:    'Fort Crazypants',
    tagline: 'Family Gear That Actually Works',
  },

  /* ── Color palette ──────────────────────────────────────
     These map 1-to-1 with CSS custom properties.
     Change a value here → entire site re-themes.

     sky          hero background (dark base)
     skyMid       flagpole + subtle panels
     primary      fort body, merlon, awning stripe, badge glow
     primaryLight fort body gradient end, subheadline text
     primaryPale  card image inner background
     accent       pennant, btn-primary fill, badge bg
     glow         window light, star color
     surface      page background, product card bg
     secondary    doodle ring, hover accents             */
  colors: {
    sky:          '#0b1740',
    skyMid:       '#162254',
    primary:      '#ff3d8f',
    primaryLight: '#ffb5d5',
    primaryPale:  '#ffe8f2',
    accent:       '#c8ff40',
    glow:         '#ffd93d',
    surface:      '#fff7f0',
    secondary:    '#ff6b6b',
  },

  /* ── Hero section ───────────────────────────────────────
     badge    : small pill above headline
     headline : h1
     sub      : paragraph below headline
     cta      : two buttons — label shown, href linked     */
  hero: {
    badge:    'New Arrivals Just Dropped',
    headline: 'Life\'s Too Short for Boring Pants',
    sub:      'Family gear built for real life — chaos, laughter, and all.',
    cta: {
      primary:   { label: 'Shop New Arrivals', href: '#new-arrivals' },
      secondary: { label: 'Explore the Chaos', href: '#categories'   },
    },
  },

  /* ── Hero product cards (layer 3) ───────────────────────
     image : emoji OR an <img> src path, e.g. '/img/pack.png'
     name  : short product name
     price : price string displayed as-is                  */
  products: [],

  /* ── Categories section ─────────────────────────────────
     heading / sub : section title and tagline

     cards[] — one object per card:
       icon      emoji shown top-left
       label     small uppercase eyebrow (e.g. "Category 01")
       title     h3 card title
       linkText  CTA link label
       href      CTA link destination

       Card colors — each card is fully independent:
       bgFrom    gradient start color
       bgTo      gradient end color
       blobColor decorative circle in corner
       textColor heading + eyebrow color
       linkBg    CTA pill background
       linkColor CTA pill text                             */
  categories: {
    heading: 'Shop the Fort',
    sub:     'Pick your chaos level.',
    cards: [
      {
        icon:      '🏕️',
        label:     'Category 01',
        title:     'Family Gear',
        linkText:  'Shop now',
        href:      '#',
        bgFrom:    '#ffb5d5',
        bgTo:      '#ff3d8f',
        blobColor: '#ffffff',
        textColor: '#0b1740',
        linkBg:    'rgba(255,255,255,0.85)',
        linkColor: '#0b1740',
      },
      {
        icon:      '🎉',
        label:     'Category 02',
        title:     'Party + Play',
        linkText:  'Shop now',
        href:      '#',
        bgFrom:    '#162254',
        bgTo:      '#0b1740',
        blobColor: '#ff3d8f',
        textColor: '#ffffff',
        linkBg:    '#ff3d8f',
        linkColor: '#ffffff',
      },
      {
        icon:      '⚡',
        label:     'Category 03',
        title:     'Everyday Crazypants',
        linkText:  'Shop now',
        href:      '#',
        bgFrom:    '#c8ff40',
        bgTo:      '#a0d020',
        blobColor: '#0b1740',
        textColor: '#0b1740',
        linkBg:    '#0b1740',
        linkColor: '#ffffff',
      },
    ],
  },

};
