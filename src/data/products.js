/**
 * Product catalogue, process steps, workshop notes, and craft credentials.
 * The Theyyam jacket is the real hero product; other pieces preserve existing placeholder copy and prices.
 * Real WebP crops in /public/img/ are generated via `npm run images`.
 */

export const heroProduct = {
  id: 'theyyam-leather-jacket',
  name: 'Theyyam painted leather jacket',
  type: 'Jackets',
  tag: 'One of one',
  material:
    'Full-grain buffalo hide, acrylic leather paint laid freehand, hand-set chandi nickel cone studs.',
  craftNote:
    'Motif adapted from northern Kerala Theyyam headgear and face paint on dark hide.',
  price: '₹1,25,000',
  image: '/img/theyyam-back.webp',
  imgWidth: 466,
  imgHeight: 582,
  alt: 'Hand-painted dark mahogany leather biker jacket featuring a crimson and ochre Theyyam motif across the back panel',
  views: [
    {
      id: 'back',
      label: 'Back',
      src: '/img/theyyam-back.webp',
      width: 466,
      height: 582,
      alt: 'Back view of the Theyyam painted dark mahogany leather jacket showing the full crimson and cream motif',
    },
    {
      id: 'front',
      label: 'Front',
      src: '/img/theyyam-front.webp',
      width: 446,
      height: 570,
      alt: 'Front view of the mahogany leather biker jacket showing ribbed shoulder panels, metal collar snaps, and full zip',
    },
    {
      id: 'side',
      label: 'Side',
      src: '/img/theyyam-side.webp',
      width: 340,
      height: 582,
      alt: 'Side profile of the mahogany leather jacket showing curved sleeve cut and waist pocket seam',
    },
    {
      id: 'detail',
      label: 'Close-up',
      src: '/img/theyyam-face.webp',
      width: 330,
      height: 414,
      alt: 'Close-up of the hand-painted Theyyam face motif with beaded crown border on leather',
    },
  ],
  hotspots: [
    {
      id: 'collar-studs',
      x: 49,
      y: 9,
      label: 'Collar studs',
      note: 'Hand-set chandi nickel cone studs punched through double-layer lapel hide (placeholder note).',
    },
    {
      id: 'theyyam-crown',
      x: 50,
      y: 37,
      label: 'Painted motif',
      note: 'Hand-painted with flexible acrylic leather paint over sealed buffalo grain (placeholder note).',
    },
    {
      id: 'shoulder-yoke',
      x: 20,
      y: 44,
      label: 'Buffalo hide',
      note: 'Drum-dyed full-grain buffalo hide, 1.4mm panel cut for structured drape (placeholder note).',
    },
    {
      id: 'cuff-rivets',
      x: 50,
      y: 82,
      label: 'Edge seal',
      note: 'Hand-burnished raw edge sealed with beeswax and pigment coat (placeholder note).',
    },
  ],
};

export const editorialStyling = {
  caption: 'Editorial styling study — Agni jacket (from styling board)',
  views: [
    {
      id: 'portrait',
      label: 'Portrait',
      src: '/img/agni-editorial-portrait.webp',
      width: 380,
      height: 472,
      alt: 'Editorial styling portrait wearing the black leather Agni jacket with flame-painted collar and red tinted glasses',
    },
    {
      id: 'back',
      label: 'Back view',
      src: '/img/agni-editorial-back.webp',
      width: 314,
      height: 492,
      alt: 'Editorial rear view of the Agni painted leather jacket styled in dark studio lighting',
    },
  ],
};

export const featuredPieces = [
  {
    id: 'theyyam-leather-jacket',
    index: '01',
    name: 'Theyyam painted leather jacket',
    type: 'Jackets',
    tag: 'One of one',
    material:
      'Full-grain buffalo hide, acrylic leather paint laid freehand, chandi cone studs.',
    summary:
      'Hand-painted Theyyam crown and facial linework across the back panel with nickel cone studs.',
    price: '₹1,25,000',
    image: '/img/theyyam-back.webp',
    imgWidth: 466,
    imgHeight: 582,
    alt: 'Hand-painted dark mahogany leather jacket with crimson Theyyam motif across the back',
    views: [
      { id: 'back', label: 'Back', src: '/img/theyyam-back.webp', width: 466, height: 582 },
      { id: 'front', label: 'Front', src: '/img/theyyam-front.webp', width: 446, height: 570 },
      { id: 'detail', label: 'Detail', src: '/img/theyyam-face.webp', width: 330, height: 414 },
    ],
    isPlaceholder: false,
  },
  {
    id: 'kolam-crossbody-satchel',
    index: '02',
    name: 'Kolam linework satchel (placeholder)',
    type: 'Bags',
    tag: 'One of one',
    material:
      'Vegetable-tanned goat leather, chalk-cream and sindoor Kolam knot geometry, brass dome studs.',
    summary:
      'Structured satchel painted with continuous Tamil Kolam loop geometry along the storm flap.',
    price: '₹24,500',
    image: null,
    alt: 'Dark leather crossbody satchel painted with geometric Tamil Kolam loop patterns and brass studs',
    isPlaceholder: true,
  },
  {
    id: 'kalamkari-vest',
    index: '03',
    name: 'Kalamkari vine waistcoat (placeholder)',
    type: 'Jackets',
    tag: 'One of one',
    material:
      'Matte split cowhide, Srikalahasti-style hand-drawn floral vine in ochre and sindoor, steel rim studs.',
    summary:
      'Sleeveless cowhide vest bordered with hand-drawn botanical scrollwork and steel studs.',
    price: '₹42,000',
    image: null,
    alt: 'Sleeveless leather waistcoat with hand-drawn Kalamkari vines and steel rim studs',
    isPlaceholder: true,
  },
  {
    id: 'spiral-cuff-pair',
    index: '04',
    name: 'Double-wrap spiral cuff (placeholder)',
    type: 'Cuffs & belts',
    tag: 'One of one',
    material:
      '4mm harness leather, brushed line-pigment spiral stamp, twin rows of hand-peened nickel rivets.',
    summary:
      'Heavy wrist wrap stamped with a single coil mark and anchored by twin rivet rows.',
    price: '₹8,500',
    image: null,
    alt: 'Wide dark leather wrist cuff stamped with a spiral mark and two rows of silver rivets',
    isPlaceholder: true,
  },
];

// Full 20-piece archive (1 real Theyyam piece + 19 clearly marked placeholder pieces)
const PLACEHOLDER_ARCHIVE_ITEMS = [
  ['Teardrop moto jacket', 'Jackets', 'Drum-dyed buffalo hide, painted teardrop yoke, 64 cone studs.', '₹88,000', '/img/agni-back.webp', 416, 615],
  ['Haldi-ruled garrison belt', 'Cuffs & belts', '4mm bridle strap, hand-ruled pigment lines, brass roller buckle.', '₹12,000', null, null, null],
  ['Scroll-leaf guitar strap', 'Straps', 'Pull-up hide, Kalamkari scroll-leaf border, reinforced keeper.', '₹18,500', null, null, null],
  ['Kolam card sleeve', 'Bags', 'Vegetable-tanned goat leather, single-line Kolam motif, 4 corner rivets.', '₹5,500', null, null, null],
  ['Studded saddle pouch', 'Bags', 'Split cowhide, painted spiral flap, hand-peened chandi dome studs.', '₹19,000', null, null, null],
  ['Kalamkari camera strap', 'Straps', 'Supple harness hide, fine brush vinework, solid brass rings.', '₹14,000', null, null, null],
  ['Four-row wrist cuff', 'Cuffs & belts', 'Heavy shoulder leather, four parallel rows of nickel cone studs.', '₹9,500', null, null, null],
  ['Painted collar vest', 'Jackets', 'Matte buffalo vest, vermilion collar motif, steel eyelets.', '₹46,000', null, null, null],
  ['Spiral key tether', 'Cuffs & belts', 'Bridle leather loop, stamped spiral tag, cast brass snap.', '₹4,800', null, null, null],
  ['Theyyam sleeve-panel jacket', 'Jackets', 'Full-grain hide, painted forearm panels, chandi cuff studs.', '₹1,08,000', '/img/theyyam-front.webp', 446, 570],
  ['Chalk-grid field bag', 'Bags', 'Waxed canvas and goat leather trim, hand-painted Kolam grid.', '₹29,000', null, null, null],
  ['Hand-ruled bass strap', 'Straps', 'Extra-wide 80mm leather strap, painted border, steel rivets.', '₹21,000', null, null, null],
  ['Twin-buckle leather belt', 'Cuffs & belts', 'Double-tongue bridle belt, painted tip, brass keepers.', '₹15,500', null, null, null],
  ['Teardrop shoulder satchel', 'Bags', 'Structured cowhide box bag, teardrop border, nickel studs.', '₹31,000', null, null, null],
  ['Single-spiral jacket', 'Jackets', 'Minimal cut buffalo jacket, single large back spiral, clean cuffs.', '₹79,000', '/img/vayu-back.webp', 370, 566],
  ['Burnished studio apron', 'Straps', 'Work-grade split hide apron with brass grommets and paint marks.', '₹16,500', null, null, null],
  ['Kolam drum-case strap', 'Straps', 'Load-bearing harness strap, painted knot geometry, steel clasps.', '₹17,500', null, null, null],
  ['Chandi-rim belt', 'Cuffs & belts', 'Bridle leather belt lined end to end with flat silver rivets.', '₹13,500', null, null, null],
  ['Kalamkari tool roll', 'Bags', 'Eight-slot waxed hide roll for brushes and awls, tie-chord closure.', '₹11,500', null, null, null],
];

export const allPieces = [
  ...featuredPieces,
  ...PLACEHOLDER_ARCHIVE_ITEMS.map(
    ([name, type, material, price, image, imgWidth, imgHeight], idx) => ({
      id: `placeholder-piece-${idx + 5}`,
      index: String(idx + 5).padStart(2, '0'),
      name: `${name} (placeholder)`,
      type,
      tag: 'One of one',
      material,
      summary: material,
      price,
      image,
      imgWidth: imgWidth || undefined,
      imgHeight: imgHeight || undefined,
      alt: `${name} crafted in dark leather with hand-painted motif and metal studs`,
      isPlaceholder: true,
    })
  ),
];

export const processSteps = [
  {
    step: '01',
    title: 'Sketch',
    copy: 'Chalk geometry and motif proportion are ruled directly onto paper templates before hide is touched.',
    image: null,
    caption: '01 Sketch — plain studio table photo pending',
    alt: 'Chalk grid and motif sketch ruled on kraft pattern paper beside leatherworking dividers',
  },
  {
    step: '02',
    title: 'Cut',
    copy: 'Full-grain buffalo or goat panels are cut by hand knife and skived cleanly along seam allowances.',
    image: '/img/theyyam-shoulder.webp',
    imgWidth: 258,
    imgHeight: 414,
    caption: '02 Cut — stitched shoulder panel',
    alt: 'Close-up of ribbed mahogany leather shoulder panels and double-stitched seam allowances',
  },
  {
    step: '03',
    title: 'Paint',
    copy: 'Flexible acrylic leather pigment is laid in thin coats so brushwork bends with the hide without flaking.',
    image: '/img/theyyam-pattern.webp',
    imgWidth: 320,
    imgHeight: 414,
    caption: '03 Paint — freehand brushwork',
    alt: 'Close-up of hand-painted crimson and cream brushwork over dark leather grain',
  },
  {
    step: '04',
    title: 'Stud',
    copy: 'Every hole is awl-punched by hand and chandi nickel or brass studs are peened down over an iron anvil.',
    image: '/img/indra-collar.webp',
    imgWidth: 326,
    imgHeight: 422,
    caption: '04 Stud — hand-set hardware',
    alt: 'Close-up of metal pyramid and cone studs set along a quilted leather collar and shoulder',
  },
];

export const workshopNotes = [
  {
    id: 'acrylic-over-hide',
    date: 'Placeholder note · 01',
    title: 'Why thin acrylic coats hold better on moving leather',
    excerpt: 'Heavy single-pass paint cracks at the elbow. Four thin layers move with the grain.',
    image: '/img/agni-chest.webp',
    imgWidth: 242,
    imgHeight: 498,
    alt: 'Close-up of hand-painted Devanagari lettering and metal zipper pull on grained black leather',
  },
  {
    id: 'crediting-motifs',
    date: 'Placeholder note · 02',
    title: 'Naming Theyyam, Kolam, and Kalamkari cleanly',
    excerpt: 'Every motif cites the craft lineage it draws from, and sacred imagery never touches footwear.',
    image: '/img/theyyam-face.webp',
    imgWidth: 330,
    imgHeight: 414,
    alt: 'Close-up of the painted Theyyam face motif and beaded border on dark mahogany hide',
  },
  {
    id: 'stud-spacing',
    date: 'Placeholder note · 03',
    title: 'Hand-punching stud spacing along a curved lapel',
    excerpt: 'Dividers set 18mm intervals so rivets sit square to the stitched edge without puckering hide.',
    image: '/img/theyyam-collar.webp',
    imgWidth: 274,
    imgHeight: 414,
    alt: 'Close-up of metal snap studs and collar zip hardware along curved mahogany leather',
  },
  {
    id: 'burnished-edges',
    date: 'Placeholder note · 04',
    title: 'Beeswax edge burnishing on 4mm harness straps',
    excerpt: 'Raw strap edges are bevelled, damped, and slicked with wood until the fibres seal.',
    image: null,
    alt: 'Wooden edge slicker resting beside a burnished dark bridle leather belt edge',
  },
];

export const craftCredentials = [
  {
    marker: '[1]',
    heading: 'How each piece is made',
    stat: 14,
    unit: 'hours',
    label: 'Average brushwork and setting time per jacket (studio estimate)',
    detail: 'Measured from chalk layout through four sealed pigment coats and hand-peened hardware.',
  },
  {
    marker: '[2]',
    heading: 'What it is made of',
    stat: 64,
    unit: 'studs',
    label: 'Hand-set chandi nickel or cast brass rivets on a full jacket (placeholder spec)',
    detail: 'Set through 1.4mm buffalo hide or 4mm bridle leather with zero synthetic backing.',
  },
];
