const base = '/assets/watches/'

const extra = {
  'royal-gold': {
    tags: ['gold'],
    desc: 'Warm yellow gold from lug to clasp. A fluted bezel throws light across a champagne dial set with diamond and baguette markers: the quiet confidence of an object made to be worn for a lifetime.',
    table: [['Case', 'Yellow gold, fluted bezel'], ['Dial', 'Champagne, diamond hour markers'], ['Function', 'Hours, minutes, seconds, day & date'], ['Movement', 'Self-winding mechanical'], ['Bracelet', 'Three-link, solid gold']],
  },
  speedmaster: {
    tags: ['steel', 'chronograph'],
    desc: 'A chronograph shaped by exploration. Three sub-dials, a black tachymeter bezel and a dial built for legibility in the harshest light, tool-watch honesty with a jeweller\'s finish.',
    table: [['Case', 'Stainless steel'], ['Dial', 'Black, three sub-dials'], ['Bezel', 'Black, tachymeter scale'], ['Function', 'Chronograph'], ['Bracelet', 'Steel, brushed & polished links']],
  },
  patek: {
    tags: ['gold'],
    desc: 'Rose gold, softly polished, flowing into an integrated bracelet. The horizontally embossed dial turns light into texture, restrained, sculptural and unmistakably haute horlogerie.',
    table: [['Case', 'Rose gold, integrated bracelet'], ['Dial', 'Black, horizontally embossed'], ['Function', 'Hours, minutes, seconds, date'], ['Movement', 'Self-winding mechanical'], ['Finish', 'Satin and polished surfaces']],
  },
  cartier: {
    tags: ['steel'],
    desc: 'A square case drawn with architectural clarity: exposed screws, Roman numerals, blue steel hands and a cabochon crown. Elegance expressed through proportion alone.',
    table: [['Case', 'Square, stainless steel, exposed screws'], ['Dial', 'White, Roman numerals'], ['Hands', 'Blue steel, sword-shaped'], ['Function', 'Hours, minutes, date'], ['Movement', 'Automatic']],
  },
  carrera: {
    tags: ['steel', 'chronograph'],
    desc: 'Born on the racetrack, refined for the wrist. A black bezel frames a three-register chronograph dial, with the crisp, sporting geometry of motorsport heritage.',
    table: [['Case', 'Stainless steel'], ['Dial', 'Black, three sub-dials'], ['Bezel', 'Black, tachymeter scale'], ['Function', 'Chronograph'], ['Bracelet', 'Steel']],
  },
  tissot: {
    tags: ['steel'],
    desc: 'Understated and precise. A black sunray dial with applied indexes and a date window, in polished and brushed steel: the essential Swiss watch, quietly well made.',
    table: [['Case', 'Polished & brushed stainless steel'], ['Dial', 'Black sunray, applied indexes'], ['Function', 'Hours, minutes, seconds, date'], ['Movement', 'Automatic'], ['Bracelet', 'Steel']],
  },
}

// Collection: crops of the supplied six-brand reference image.
// Prices are fictional and for design demonstration only.
export const watches = [
  {
    slug: 'royal-gold', brand: 'Rolex', model: 'Day-Date', line: 'Perpetual Excellence',
    price: '$38,900', accent: '#d9a93c', glow: 'rgba(40,110,70,.45)',
    specs: ['18 ct yellow gold', 'Champagne dial · diamond markers', 'Fluted bezel · Presidential bracelet'],
  },
  {
    slug: 'speedmaster', brand: 'Omega', model: 'Speedmaster Professional', line: 'Legendary Precision',
    price: '$7,150', accent: '#6f9fd8', glow: 'rgba(60,110,190,.45)',
    specs: ['Stainless steel', 'Black tachymeter bezel', 'Chronograph · three sub-dials'],
  },
  {
    slug: 'patek', brand: 'Patek Philippe', model: 'Genève Rose Gold', line: 'Beginning Forever',
    price: '$52,000', accent: '#cf8d5a', glow: 'rgba(190,120,60,.45)',
    specs: ['Rose gold case & bracelet', 'Textured black dial', 'Date aperture at three'],
  },
  {
    slug: 'cartier', brand: 'Cartier', model: 'Santos Automatic', line: 'Timeless Elegance',
    price: '$7,800', accent: '#c0303f', glow: 'rgba(190,30,50,.45)',
    specs: ['Square steel case · exposed screws', 'Roman numerals · blue steel hands', 'Automatic movement'],
  },
  {
    slug: 'carrera', brand: 'TAG Heuer', model: 'Carrera Chronograph', line: 'Driven by Passion',
    price: '$6,300', accent: '#e24a3b', glow: 'rgba(200,200,200,.28)',
    specs: ['Stainless steel bracelet', 'Black bezel · tachymeter scale', 'Chronograph · date-free dial'],
  },
  {
    slug: 'tissot', brand: 'Tissot', model: 'Classic Automatic', line: 'Swiss Watches Since 1853',
    price: '$725', accent: '#c9ced6', glow: 'rgba(170,180,195,.32)',
    specs: ['Polished & brushed steel', 'Black sunray dial', 'Date at three'],
  },
].map((w) => ({ ...w, ...extra[w.slug], webp: `${base}${w.slug}.webp`, jpg: `${base}${w.slug}.jpg` }))

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Collections', to: '/collections' },
  { label: 'Craftsmanship', to: '/craftsmanship' },
  { label: 'Our Story', to: '/story' },
  { label: 'Contact', to: '/contact' },
]

// Spotlight positions are percentages inside the exploded-view still.
export const parts = [
  { id: 'glass', n: '01', name: 'Sapphire glass', text: 'Scratch-resistant crystal, polished to optical clarity.', x: 34, y: 54, rx: 10, ry: 40 },
  { id: 'bezel', n: '02', name: 'Fluted bezel', text: 'Hand-finished flutes catch light at every angle.', x: 23.5, y: 57, rx: 11, ry: 50 },
  { id: 'dial', n: '03', name: 'Champagne dial', text: 'Sunray-brushed, set with diamond hour markers.', x: 49, y: 58, rx: 13, ry: 44 },
  { id: 'movement', n: '04', name: 'Mechanical movement', text: 'Self-winding calibre of hundreds of precision parts.', x: 64, y: 58, rx: 10, ry: 42 },
  { id: 'case', n: '05', name: 'Watch case', text: 'Solid gold, water-resistant, sealed by a screw-down back.', x: 75, y: 57, rx: 11, ry: 52 },
  { id: 'crown', n: '06', name: 'Crown', text: 'Screw-down winding crown with a triple-sealed system.', x: 86, y: 58, rx: 7, ry: 28 },
  { id: 'bracelet', n: '07', name: 'Gold bracelet', text: 'Three-piece links, individually polished and assembled.', x: 92, y: 59, rx: 10, ry: 48 },
]

export const detailTabs = [
  { id: 'main', label: 'The Watch', img: '/assets/details/main', title: 'Presidential in solid gold', text: 'A solid 18 ct gold case, sapphire crystal and a champagne dial define the silhouette. Every surface alternates between satin and mirror polish.', mat: 'Solid 18 ct yellow gold', craft: '42 hours hand-finishing' },
  { id: 'dial', label: 'Dial', img: '/assets/details/dial', title: 'Champagne sunray dial', text: 'Applied diamond and baguette markers sit on a sunray-brushed surface. The day and date windows are framed in polished gold.', mat: 'Gold · diamonds · lacquer', craft: 'Hand-set markers' },
  { id: 'bezel', label: 'Fluted bezel', img: '/assets/details/bezel', title: 'The fluted bezel', text: 'Each flute is cut and polished so light breaks across the bezel in a fine, rhythmic pattern, a signature of the house.', mat: 'Solid gold', craft: 'Cut & polished by hand' },
  { id: 'bracelet', label: 'Bracelet', img: '/assets/details/bracelet', title: 'Three-link gold bracelet', text: 'Every link is machined, then brushed and polished individually. The articulation is supple against the wrist.', mat: 'Solid gold links', craft: 'Individually polished' },
  { id: 'movement', label: 'Movement', img: '/assets/details/movement', title: 'Mechanical movement', text: 'A self-winding calibre, regulated and tested in multiple positions and temperatures before leaving the atelier.', mat: 'Steel · rubies · gold rotor', craft: 'Chronometer-tested' },
]
