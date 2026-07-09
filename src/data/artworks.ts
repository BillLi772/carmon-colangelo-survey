export type Category =
  | 'painting'
  | 'digital-print'
  | 'print'
  | 'work-on-paper'
  | 'other'

export type SizeCategory = 'small' | 'medium' | 'large' | 'oversized' | 'variable'

export interface Artwork {
  id: string
  title: string
  year: string
  medium: string
  dimensions: string
  dimensionsCm: string
  edition?: string
  printedAt?: string
  price: number | null
  priceLabel: string
  category: Category
  categoryLabel: string
  sizeCategory: SizeCategory
  maxDimension: number | null
  image: string
  notes?: string
  forSale: boolean
}

const CATEGORY_LABELS: Record<Category, string> = {
  painting: 'Painting',
  'digital-print': 'Archival / Digital Print',
  print: 'Printmaking',
  'work-on-paper': 'Work on Paper',
  other: 'Studio Material',
}

function money(n: number): string {
  return `$${n.toLocaleString('en-US')}`
}

function sizeOf(max: number | null): SizeCategory {
  if (max === null) return 'variable'
  if (max < 16) return 'small'
  if (max < 40) return 'medium'
  if (max <= 60) return 'large'
  return 'oversized'
}

interface RawArtwork {
  id: string
  title: string
  year: string
  medium: string
  dimensions: string
  dimensionsCm: string
  edition?: string
  printedAt?: string
  price: number | null
  priceLabel?: string
  category: Category
  maxDimension: number | null
  image: string
  notes?: string
}

const raw: RawArtwork[] = [
  { id: 'folded-yellow-thing', title: 'Folded Yellow Thing', year: '2016', medium: 'Monotype, relief on paper (folded)', dimensions: '39.25 x 34.25 in (framed)', dimensionsCm: '99.70 x 87 cm', price: 4500, category: 'print', maxDimension: 39.25, image: 'folded-yellow-thing.jpg' },
  { id: 'see', title: 'See', year: '2011', medium: 'Watercolor, acrylic and ink on paper', dimensions: '35 x 27.5 in (framed)', dimensionsCm: '88.9 x 69.85 cm', price: 4000, category: 'work-on-paper', maxDimension: 35, image: 'see.jpg' },
  { id: 'psychic-glacier-melt', title: 'Psychic Glacier Melt', year: '2026', medium: 'Acrylic, archival pigment print on canvas (2 layers)', dimensions: '72 x 48 in', dimensionsCm: '182.88 x 121.92 cm', price: 12000, category: 'painting', maxDimension: 72, image: 'psychic-glacier-melt.jpg' },
  { id: 'mind-over-matter', title: 'Mind over Matter', year: '2026', medium: 'Acrylic on canvas', dimensions: '60 x 48 in', dimensionsCm: '152.4 x 121.92 cm', price: 10000, category: 'painting', maxDimension: 60, image: 'mind-over-matter.jpg' },
  { id: 'wiggle-room', title: 'Wiggle Room', year: '2026', medium: 'Acrylic on canvas', dimensions: '60 x 48 in', dimensionsCm: '152.4 x 121.92 cm', price: 10000, category: 'painting', maxDimension: 60, image: 'wiggle-room.jpg' },
  { id: 'condit-squared', title: 'Condit Squared', year: '2026', medium: 'Acrylic on canvas', dimensions: '60 x 48 in', dimensionsCm: '152.4 x 121.92 cm', price: 10000, category: 'painting', maxDimension: 60, image: 'condit-squared.jpg' },
  { id: 'collapsing-boundries', title: 'Collapsing Boundries', year: '2026', medium: 'Acrylic on canvas', dimensions: '60 x 48 in', dimensionsCm: '152.4 x 121.92 cm', price: 10000, category: 'painting', maxDimension: 60, image: 'collapsing-boundries.jpg' },
  { id: 'drift-map-i', title: 'Drift Map I', year: '2026', medium: 'Acrylic on canvas', dimensions: '72 x 48 in', dimensionsCm: '182.88 x 121.92 cm', price: 12000, category: 'painting', maxDimension: 72, image: 'drift-map-i.jpg' },
  { id: 'drift-map-ii', title: 'Drift Map II', year: '2026', medium: 'Acrylic on canvas', dimensions: '72 x 48 in', dimensionsCm: '182.88 x 121.92 cm', price: 12000, category: 'painting', maxDimension: 72, image: 'drift-map-ii.jpg' },
  { id: 'bare-life-big-melt-i', title: 'Bare Life: Big Melt I', year: '2023', medium: 'Photogravure and lithograph on paper', dimensions: '23.5 x 23.5 in (framed), 20.5 x 20.5 in (paper)', dimensionsCm: '52 x 52 cm', edition: 'Edition of 6 + 1 AP', price: 2500, category: 'print', maxDimension: 23.5, image: 'bare-life-big-melt-i.jpg' },
  { id: 'bare-life-big-melt-ii', title: 'Bare Life: Big Melt II', year: '2023', medium: 'Photogravure and lithograph on paper', dimensions: '23.5 x 23.5 in (framed), 20.5 x 20.5 in (paper)', dimensionsCm: '52 x 52 cm', edition: 'Edition of 6 + 1 AP', price: 2500, category: 'print', maxDimension: 23.5, image: 'bare-life-big-melt-ii.jpg' },
  { id: 'bare-life-big-melt-iii', title: 'Bare Life: Big Melt III', year: '2023', medium: 'Photogravure and lithograph on paper', dimensions: '23.5 x 23.5 in (framed), 20.5 x 20.5 in (paper)', dimensionsCm: '52 x 52 cm', edition: 'Edition of 6 + 1 AP', price: 2500, category: 'print', maxDimension: 23.5, image: 'bare-life-big-melt-iii.jpg' },
  { id: 'o-land-o', title: 'O Land O (Portfolio)', year: '2012', medium: 'Letterpress, relief, digital, and color pencil on paper', dimensions: '14 prints, printed recto/verso, 20.5 x 17 in (each)', dimensionsCm: '52 x 43.18 cm', price: 15000, category: 'print', maxDimension: 20.5, image: 'o-land-o.jpg' },
  { id: 'mondrian-tower', title: 'Mondrian Tower', year: '2008', medium: 'Screen print, wax, wet and dry pigment, and oil paint on paper', dimensions: '42 x 35 in (framed)', dimensionsCm: '106.68 x 88.90 cm', edition: 'Edition of 7 + 1 AP', price: 4000, category: 'print', maxDimension: 42, image: 'mondrian-tower.jpg' },
  { id: 'topsy-turvy', title: 'Topsy Turvy', year: '2021', medium: 'Watercolor on paper', dimensions: '41.5 x 29.5 in (framed)', dimensionsCm: '105.41 x 74.93 cm', price: 5000, category: 'work-on-paper', maxDimension: 41.5, image: 'topsy-turvy.jpg' },
  { id: 'folded-blues', title: 'Folded Blues', year: '2016', medium: 'Monotype, relief on paper (folded)', dimensions: '47.5 x 35 in (framed)', dimensionsCm: '120.65 x 88.9 cm', price: 5500, category: 'print', maxDimension: 47.5, image: 'folded-blues.jpg' },
  { id: 'this-or-that-1', title: 'This or That #1', year: '2021', medium: 'Monoprint on paper', dimensions: '47 x 32 in (framed)', dimensionsCm: '119.38 x 81.28 cm', price: 5000, category: 'print', maxDimension: 47, image: 'this-or-that-1.jpg' },
  { id: 'remembering-the-bern', title: 'Remembering the Bern', year: '2016', medium: 'Monotype, relief on paper', dimensions: '45 x 33.75 in (framed)', dimensionsCm: '114.3 x 85.73 cm', price: 5500, category: 'print', maxDimension: 45, image: 'remembering-the-bern.jpg' },
  { id: 'agnes-and-andrew', title: 'Agnes & Andrew', year: '2014', medium: 'Intaglio, digital, relief printing and chine-collé on paper', dimensions: '28 x 41.5 in (framed)', dimensionsCm: '71.12 x 105.41 cm', edition: 'Edition of 8 + 1 AP', printedAt: 'Flying Horse Editions', price: 3500, category: 'print', maxDimension: 41.5, image: 'agnes-and-andrew.jpg' },
  { id: 'wendy-and-williams', title: 'Wendy & Williams', year: '2014', medium: 'Intaglio, digital, relief printing and chine-collé on paper', dimensions: '27.25 x 41 in (framed)', dimensionsCm: '69.21 x 104.14 cm', edition: 'Edition of 8 + 1 AP', printedAt: 'Flying Horse Editions', price: 3500, category: 'print', maxDimension: 41, image: 'wendy-and-williams.jpg' },
  { id: 'ernesto-and-emily', title: 'Ernesto & Emily', year: '2014', medium: 'Intaglio, digital, relief printing and chine-collé on paper', dimensions: '28.25 x 41.5 in (framed)', dimensionsCm: '71.75 x 105.41 cm', edition: 'Edition of 8 + 1 AP', printedAt: 'Flying Horse Editions', price: 3500, category: 'print', maxDimension: 41.5, image: 'ernesto-and-emily.jpg' },
  { id: 'happy-plan-8', title: 'Happy Plan 8', year: '2018', medium: 'Watercolour monotype with relief on Hahnemuhle Copperplate', dimensions: '31 x 22.25 in (framed)', dimensionsCm: '78.74 x 56.51 cm', price: 3800, category: 'print', maxDimension: 31, image: 'happy-plan-8.jpg' },
  { id: 'happy-plan-4', title: 'Happy Plan 4', year: '2018', medium: 'Watercolour monotype with relief on Hahnemuhle Copperplate', dimensions: '31 x 22.25 in (framed)', dimensionsCm: '78.74 x 56.51 cm', price: 3800, category: 'print', maxDimension: 31, image: 'happy-plan-4.jpg' },
  { id: 'blogger', title: 'Blogger', year: '2006', medium: 'Collagraph and digital print on paper', dimensions: '35.5 x 27.25 in (frame), 30 x 22 in (sheet)', dimensionsCm: '90.17 x 69.22 cm', price: 4200, category: 'print', maxDimension: 35.5, image: 'blogger.jpg' },
  { id: 'new', title: 'New', year: '2011', medium: 'Watercolour, graphite and ink on paper', dimensions: '35 x 27.5 in (framed), 30 x 22 in (sheet)', dimensionsCm: '76.2 x 55.88 cm', price: 4200, category: 'work-on-paper', maxDimension: 35, image: 'new.jpg' },
  { id: 'eye-spy-composition-2', title: 'Eye Spy Composition #2', year: '2016', medium: 'Monotype, relief print on paper', dimensions: '52 x 36 in (framed)', dimensionsCm: '132.08 x 91.44 cm', price: 5900, category: 'print', maxDimension: 52, image: 'eye-spy-composition-2.jpg' },
  { id: 'eye-spy-composition-1', title: 'Eye Spy Composition #1', year: '2016', medium: 'Monotype, relief print on paper', dimensions: '53 x 37 in (framed)', dimensionsCm: '134.62 x 94 cm', price: 5900, category: 'print', maxDimension: 53, image: 'eye-spy-composition-1.jpg' },
  { id: 'bare-life', title: 'Bare Life', year: '2023', medium: 'Archival pigment on canvas (3 layers)', dimensions: '48 x 36 in', dimensionsCm: '122 x 91.44 cm', price: 6500, category: 'digital-print', maxDimension: 48, image: 'bare-life.jpg' },
  { id: 'disruption', title: 'Disruption', year: '2023', medium: 'Archival pigment on canvas (3 layers)', dimensions: '48 x 36 in', dimensionsCm: '122 x 91.44 cm', price: 6500, category: 'digital-print', maxDimension: 48, image: 'disruption.jpg' },
  { id: 'field-guide', title: 'Field Guide: Flowers, Birds and Balls', year: '2025', medium: 'Archival pigment on paper', dimensions: '44 x 44 in (unframed)', dimensionsCm: '111.76 x 111.76 cm', price: 5000, category: 'digital-print', maxDimension: 44, image: 'field-guide.jpg' },
  { id: 'at-the-edge-2', title: 'At the Edge #2', year: '2026', medium: 'Archival pigment on paper (2 layers)', dimensions: '59 x 44 in (unframed)', dimensionsCm: '149.86 x 111.76 cm', price: 5000, category: 'digital-print', maxDimension: 59, image: 'at-the-edge-2.jpg' },
  { id: 'at-the-edge-1', title: 'At the Edge #1', year: '2026', medium: 'Digital print on paper (2 layers)', dimensions: '59 x 44 in (unframed)', dimensionsCm: '149.86 x 111.76 cm', price: 5000, category: 'digital-print', maxDimension: 59, image: 'at-the-edge-1.jpg' },
  { id: 'thumbnails-1-2', title: 'Thumbnails 1 - 2', year: '2011', medium: 'Watercolor, acrylic, graphite and ink on paper', dimensions: '30 x 44 in (diptych)', dimensionsCm: '76.2 x 111.76 cm', price: 6000, category: 'work-on-paper', maxDimension: 44, image: 'thumbnails-1-2.jpg' },
  { id: 'sketch-book-2020-26', title: 'Sketch Book', year: '2020-26', medium: 'Artist sketchbook', dimensions: '15 x 10.5 in (closed), 15 x 20.5 in (open)', dimensionsCm: '38.1 x 26.67 cm (closed), 38.1 x 52.07 cm (open)', price: null, category: 'other', maxDimension: 20.5, image: 'sketch-book-2020-26.jpg' },
  { id: 'sketch-book-2023-26', title: 'Sketch Book', year: '2023-26', medium: 'Artist sketchbook', dimensions: '18.5 x 14.5 in (closed), 18.5 x 29.5 in (open)', dimensionsCm: '47 x 36.83 cm (closed), 47 x 74.93 cm (open)', price: null, category: 'other', maxDimension: 29.5, image: 'sketch-book-2023-26.jpg' },
  { id: 'blur-rider', title: 'Blur Rider', year: '2021', medium: 'Archival pigment on canvas', dimensions: '48 x 36 in', dimensionsCm: '122 x 91.44 cm', price: 5400, category: 'digital-print', maxDimension: 48, image: 'blur-rider.jpg' },
  { id: 'thin-skin', title: 'Thin Skin', year: '2021', medium: 'Archival pigment on canvas', dimensions: '48 x 36 in', dimensionsCm: '122 x 91.44 cm', price: 5400, category: 'digital-print', maxDimension: 48, image: 'thin-skin.jpg' },
  { id: 'lovelace-algorithum', title: 'Lovelace Algorithum', year: '2018', medium: 'Archival pigment on canvas', dimensions: '61 x 44.5 in (framed)', dimensionsCm: '155 x 113 cm', price: 8500, category: 'digital-print', maxDimension: 61, image: 'lovelace-algorithum.jpg' },
  { id: 'zenos-paradox', title: "Zeno's Paradox", year: '2018', medium: 'Archival pigment on canvas', dimensions: '61 x 44.5 in (framed)', dimensionsCm: '155 x 113 cm', price: 8500, category: 'digital-print', maxDimension: 61, image: 'zenos-paradox.jpg' },
  { id: 'magic-mountain', title: 'Magic Mountain', year: '2018', medium: 'Archival pigment on canvas', dimensions: '61 x 44.5 in (framed)', dimensionsCm: '155 x 113 cm', price: 8500, category: 'digital-print', maxDimension: 61, image: 'magic-mountain.jpg' },
  { id: 'hidden-figures', title: 'Hidden Figures', year: '2018', medium: 'Archival pigment on canvas', dimensions: '61 x 44.5 in (framed)', dimensionsCm: '155 x 113 cm', price: 8500, category: 'digital-print', maxDimension: 61, image: 'hidden-figures.jpg' },
  { id: 'cartesian-shout-ii', title: 'Cartesian Shout II', year: '2018', medium: 'Archival pigment on canvas', dimensions: '61 x 44.5 in (framed)', dimensionsCm: '155 x 113 cm', price: 8500, category: 'digital-print', maxDimension: 61, image: 'cartesian-shout-ii.jpg' },
  { id: 'keplers-cloud-gate', title: "Kepler's Cloud Gate", year: '2018', medium: 'Archival pigment on canvas', dimensions: '61 x 44.5 in (framed)', dimensionsCm: '155 x 113 cm', price: 8500, category: 'digital-print', maxDimension: 61, image: 'keplers-cloud-gate.jpg' },
  { id: 'dear-view-mirror', title: 'Dear View Mirror', year: '2026', medium: 'Acrylic on canvas', dimensions: '48 x 36 in', dimensionsCm: '122 x 91.44 cm', price: 5400, category: 'painting', maxDimension: 48, image: 'dear-view-mirror.jpg' },
  { id: 'kiss', title: 'KISS', year: '2026', medium: 'Acrylic on canvas', dimensions: '48 x 36 in', dimensionsCm: '122 x 91.44 cm', price: 5400, category: 'painting', maxDimension: 48, image: 'kiss.jpg' },
  { id: 'give-and-take', title: 'GIVE & TAKE', year: '2026', medium: 'Acrylic on canvas', dimensions: '48 x 36 in', dimensionsCm: '122 x 91.44 cm', price: 5400, category: 'painting', maxDimension: 48, image: 'give-and-take.jpg' },
  { id: 'pinky-2-squared', title: 'PINKY 2 SQUARED', year: '2026', medium: 'Acrylic on canvas', dimensions: '48 x 36 in', dimensionsCm: '122 x 91.44 cm', price: 5400, category: 'painting', maxDimension: 48, image: 'pinky-2-squared.jpg' },
  { id: 'pinky', title: 'PINKY', year: '2026', medium: 'Acrylic on canvas (2 layers)', dimensions: '48 x 36 in', dimensionsCm: '122 x 91.44 cm', price: 5400, category: 'painting', maxDimension: 48, image: 'pinky.jpg' },
  { id: 'digital-decalcomania', title: 'Digital Decalcomania', year: '2021', medium: 'Archival ink on canvas (2 layers)', dimensions: '39 x 29.5 in', dimensionsCm: '99.06 x 74.93 cm', price: 4500, category: 'digital-print', maxDimension: 39, image: 'digital-decalcomania.jpg' },
  { id: 'morning-musings', title: 'Morning Musings', year: '2021', medium: 'Archival print on canvas (2 layers)', dimensions: '40 x 30 in', dimensionsCm: '101.6 x 76.2 cm', price: 4500, category: 'digital-print', maxDimension: 40, image: 'morning-musings.jpg' },
  { id: 'sinfonia-fun-studio', title: 'SINFONIA (Fun Studio)', year: '2021', medium: 'Acrylic, mixed media on canvas', dimensions: 'Each size variable', dimensionsCm: 'Size variable', price: 800, priceLabel: '$800 (each)', category: 'painting', maxDimension: null, image: 'sinfonia-fun-studio.jpg' },
  { id: 'air-mail-no-7', title: 'Air Mail No. 7 (Post Storms Series)', year: '2014', medium: 'Digital print on paper', dimensions: '39.5 x 27.5 in (framed)', dimensionsCm: '100.33 x 69.85 cm', price: 4200, category: 'digital-print', maxDimension: 39.5, image: 'air-mail-no-7.jpg' },
  { id: 'sketches-2-books', title: 'Sketches (2 books)', year: '2026', medium: 'Documentation video by Susan Colangelo — 5:28 min, one-channel color', dimensions: '—', dimensionsCm: '—', price: null, category: 'other', maxDimension: null, image: 'sketches-2-books.jpg', notes: 'On view in the Media Room' },
  { id: 'window-garden', title: 'Window Garden', year: '2026', medium: 'Acrylic and mixed media on canvas', dimensions: '48 x 72 in', dimensionsCm: '122 x 183 cm', price: 12000, category: 'painting', maxDimension: 72, image: 'window-garden.jpg', notes: 'On view 24/7 in the Window on Forsyth vitrine' },
  { id: 'odette-and-otto', title: 'Odette & Otto', year: '2014', medium: 'Intaglio, digital, relief printing on chine-collé on paper', dimensions: '27.5 x 41 in (framed)', dimensionsCm: '69.85 x 104.14 cm', edition: 'Edition of 8 + 1 AP', printedAt: 'Flying Horse Editions', price: 3500, category: 'print', maxDimension: 41, image: 'odette-and-otto.jpg' },
  { id: 'sinfonia-1', title: 'SINFONIA 1 (Fun Studio)', year: '2020', medium: 'Acrylic, mixed media on canvas', dimensions: '22 x 28 in', dimensionsCm: '55.88 x 71.12 cm', price: 1500, category: 'painting', maxDimension: 28, image: 'sinfonia-1.jpg' },
  { id: 'sinfonia-2', title: 'SINFONIA 2 (Fun Studio)', year: '2019', medium: 'Acrylic, mixed media on canvas', dimensions: '22 x 28 in', dimensionsCm: '55.88 x 71.12 cm', price: 1500, category: 'painting', maxDimension: 28, image: 'sinfonia-2.jpg' },
  { id: 'mondrian-skies-untitled-vii', title: 'Mondrian Skies Series (Untitled VII)', year: '2008', medium: 'Screen print, wax, dry pigment, oil paint on paper (framed)', dimensions: '22.75 x 28.50 in (paper)', dimensionsCm: '57.78 x 72.39 cm', price: 2500, category: 'print', maxDimension: 28.5, image: 'mondrian-skies-untitled-vii.jpg' },
  { id: 'mondrian-skies-untitled-i', title: 'Mondrian Skies Series (Untitled I)', year: '2008', medium: 'Screen print, wax, dry pigment, oil paint on paper (framed)', dimensions: '22.75 x 28.50 in (paper)', dimensionsCm: '57.78 x 72.39 cm', price: 2500, category: 'print', maxDimension: 28.5, image: 'mondrian-skies-untitled-i.jpg' },
  { id: 'big-melt', title: 'Big Melt', year: '2008', medium: 'Silkscreen and relief print with wax and glass beads on paper', dimensions: '37.50 x 30 in (paper)', dimensionsCm: '95.25 x 76.20 cm', edition: 'Edition 1 of 6', price: 2800, category: 'print', maxDimension: 37.5, image: 'big-melt.jpg' },
  { id: 'big-ban-w-web', title: 'Big Ban w/Web', year: '2008', medium: 'Silkscreen and relief print with wax and glass beads on paper', dimensions: '36.50 x 30.25 in (paper)', dimensionsCm: '92.71 x 76.83 cm', edition: 'Edition 4 of 7', price: 2800, category: 'print', maxDimension: 36.5, image: 'big-ban-w-web.jpg' },
]

export const artworks: Artwork[] = raw.map((a) => ({
  ...a,
  priceLabel: a.priceLabel ?? (a.price === null ? 'Not for sale' : money(a.price)),
  categoryLabel: CATEGORY_LABELS[a.category],
  sizeCategory: sizeOf(a.maxDimension),
  forSale: a.price !== null,
}))

export const EXHIBITION = {
  gallery: 'Bruno David Gallery',
  title: 'Carmon Colangelo: 20-Year Survey',
  dates: 'April 24 – June 27, 2026',
  address: '7513 Forsyth Boulevard, Saint Louis, MO 63105 USA',
  phone: '1.314.696.2377',
  email: 'info@brunodavidgallery.com',
  website: 'brunodavidgallery.com',
  statement: `Bruno David Gallery is pleased to present Carmon Colangelo: 20-Year Survey, bringing together paintings and print-based works by the St. Louis–based artist. The exhibition traces the evolution of Carmon Colangelo's distinctive visual language from 2005 to the present—one grounded in layering, experimentation, and sustained inquiry into the systems that shape perception and contemporary life.

Over two decades, Colangelo has moved fluidly between printmaking and painting, analog process and conceptual investigation. Drawing and watercolor books remain integral to his studio practice, reinforcing a commitment to the intimacy of the hand. His works draw on cartography, environmental imagery, anatomical diagrams, and abstraction, creating dynamic surfaces where structure and improvisation coexist.

Across this two-decade arc, recurring themes emerge: environmental fragility, the permeability of borders, the collapse and reconstruction of meaning, and the human impulse to map the unknown. More recent works extend this inquiry into technological change—exploring the interplay between human and machine intelligence, between fascination and unease, at a moment of rapid transformation.`,
  bio: `Carmon Colangelo (b. Toronto, Canada) lives and works in St. Louis, Missouri. He is the Ralph J. Nagel Dean of the Sam Fox School of Design & Visual Arts and the E. Desmond Lee Professor for Collaboration in the Arts at Washington University in St. Louis. Colangelo's work has been featured in 30 solo exhibitions and more than 100 group exhibitions nationally and internationally. His work is held in the collections of the National Museum of American Art, Washington, D.C.; the Whitney Museum of American Art, New York; the Fogg Art Museum, Harvard University; and the Saint Louis Art Museum, among others.`,
}
