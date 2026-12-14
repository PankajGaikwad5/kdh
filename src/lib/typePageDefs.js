/**
 * Product-type landing pages.
 *
 * Collections and product pages rank for the brand ("Matilda 2026 Center Table").
 * Nothing on the site answered the generic query a buyer actually types —
 * "side table", "bench", "marble dining table". These pages are that layer:
 * one page per product type, listing every piece of that type across all
 * collections, with the type as the H1.
 *
 * `match` holds getProductType() labels. Types overlap on purpose
 * (a bar stool belongs on both /furniture/chairs and /furniture/bar-furniture)
 * so both queries have a page to land on.
 */
export const TYPE_PAGES = [
  {
    slug: 'side-tables',
    label: 'Side Tables',
    singular: 'side table',
    match: ['Side Table', 'Bedside Table'],
    blurb:
      'Sculptural side tables and bedside tables carved from marble, stone and charred wood — compact surfaces built to hold their own beside a sofa, armchair or bed.',
    related: ['center-tables', 'coffee-tables', 'console-tables', 'benches'],
  },
  {
    slug: 'benches',
    label: 'Benches',
    singular: 'bench',
    match: ['Bench', 'Ottoman'],
    blurb:
      'Benches and ottomans that sit between seating and sculpture — monolithic marble slabs, carved wood and upholstered forms for entryways, foot-of-bed and lounge settings.',
    related: ['chairs', 'side-tables', 'sofas', 'console-tables'],
  },
  {
    slug: 'console-tables',
    label: 'Console Tables',
    singular: 'console table',
    match: ['Console Table', 'Storage Console'],
    blurb:
      'Designer console tables and storage consoles — long, narrow architectural surfaces for entrance halls, corridors and behind-the-sofa placement, several with concealed storage.',
    related: ['side-tables', 'chest-of-drawers', 'center-tables', 'mirrors'],
  },
  {
    slug: 'dining-tables',
    label: 'Dining Tables',
    singular: 'dining table',
    match: ['Dining Table', 'Round Dining Table'],
    blurb:
      'Marble and solid-wood dining tables, rectangular and round, sized for four to twelve — each built around a single sculptural base rather than four legs.',
    related: ['dining-chairs', 'center-tables', 'bar-furniture', 'chairs'],
  },
  {
    slug: 'center-tables',
    label: 'Center Tables',
    singular: 'center table',
    match: ['Center Table', 'U Table'],
    blurb:
      'Center tables as the anchor of a living room — heavy marble tops, cantilevered stone and interlocking geometric bases that read as art objects when the room is empty.',
    related: ['coffee-tables', 'side-tables', 'console-tables', 'benches'],
  },
  {
    slug: 'coffee-tables',
    label: 'Coffee Tables',
    singular: 'coffee table',
    match: ['Coffee Table'],
    blurb:
      'Low sculptural coffee tables in marble, onyx and charred wood, designed to be walked around — veining, carving and silhouette resolved from every side.',
    related: ['center-tables', 'side-tables', 'benches', 'sofas'],
  },
  {
    slug: 'dining-chairs',
    label: 'Dining Chairs',
    singular: 'dining chair',
    match: ['Dining Chair', 'Kids Chair'],
    blurb:
      'Dining chairs built as a set and as individual pieces — carved and upholstered seating with sculptural backs, including a scaled-down kids chair.',
    related: ['dining-tables', 'chairs', 'bar-furniture', 'benches'],
  },
  {
    slug: 'chairs',
    label: 'Chairs',
    singular: 'chair',
    match: ['Chair', 'Dining Chair', 'Kids Chair', 'Bar Stool'],
    blurb:
      'Designer chairs across dining, lounge and bar heights — charred wood, upholstery and marble, each a seat that works as a sculpture in its own right.',
    related: ['dining-chairs', 'benches', 'sofas', 'bar-furniture'],
  },
  {
    slug: 'sofas',
    label: 'Sofas & Seating',
    singular: 'sofa',
    match: ['Sofa', 'Ottoman'],
    blurb:
      'Upholstered sofas and ottomans with sculpted, architectural frames — soft seating that keeps the hard-edged language of the rest of the collections.',
    related: ['benches', 'chairs', 'center-tables', 'coffee-tables'],
  },
  {
    slug: 'desks',
    label: 'Desks & Study Tables',
    singular: 'desk',
    match: ['Desk', 'Study Table', 'Conference Table'],
    blurb:
      'Desks, study tables and conference tables for home offices and boardrooms — stone and wood work surfaces on sculpted bases, scaled from single-user to full table.',
    related: ['bookshelves', 'chairs', 'dining-tables', 'console-tables'],
  },
  {
    slug: 'bookshelves',
    label: 'Bookshelves & Shelving',
    singular: 'bookshelf',
    match: ['Bookshelf', 'Shelving Unit'],
    blurb:
      'Library units, bookshelves and open shelving — freestanding storage treated as architecture, with carved frames and art-edition variants.',
    related: ['desks', 'console-tables', 'chest-of-drawers', 'partition-screens'],
  },
  {
    slug: 'mirrors',
    label: 'Mirrors',
    singular: 'mirror',
    match: ['Mirror'],
    blurb:
      'Sculptural mirrors with carved stone and wood frames, for entryways, bathrooms and dressing areas — framed as objects first, mirrors second.',
    related: ['console-tables', 'wash-basins', 'decor', 'chest-of-drawers'],
  },
  {
    slug: 'wash-basins',
    label: 'Wash Basins',
    singular: 'wash basin',
    match: ['Wash Basin'],
    blurb:
      'Marble wash basins carved from solid stone — countertop and pedestal basins that turn a bathroom vanity into a single sculpted mass.',
    related: ['bathtubs', 'mirrors', 'planters-vases', 'console-tables'],
  },
  {
    slug: 'bathtubs',
    label: 'Bathtubs',
    singular: 'bathtub',
    match: ['Bathtub'],
    blurb:
      'Freestanding stone bathtubs carved as monoliths — the centrepiece of a bathroom rather than a fixture placed against a wall.',
    related: ['wash-basins', 'mirrors', 'planters-vases', 'benches'],
  },
  {
    slug: 'floor-lamps',
    label: 'Floor Lamps',
    singular: 'floor lamp',
    match: ['Floor Lamp'],
    blurb:
      'Sculptural floor lamps in stone, metal and wood — standing light sources that read as totems when switched off.',
    related: ['table-lamps', 'chandeliers', 'decor', 'side-tables'],
  },
  {
    slug: 'table-lamps',
    label: 'Table Lamps',
    singular: 'table lamp',
    match: ['Table Lamp'],
    blurb:
      'Table lamps carved and assembled from marble and metal, scaled for consoles, bedsides and desks.',
    related: ['floor-lamps', 'chandeliers', 'side-tables', 'decor'],
  },
  {
    slug: 'chandeliers',
    label: 'Chandeliers & Pendant Lights',
    singular: 'chandelier',
    match: ['Chandelier', 'Pendant Light'],
    blurb:
      'Chandeliers and pendant lights designed as suspended sculpture — clustered, branching and monolithic forms for double-height volumes and dining tables.',
    related: ['floor-lamps', 'table-lamps', 'dining-tables', 'decor'],
  },
  {
    slug: 'planters-vases',
    label: 'Planters & Vases',
    singular: 'planter',
    match: ['Planter', 'Vase'],
    blurb:
      'Stone planters and vases carved from the same marble blocks as the furniture — vessels for indoor and terrace planting, and for standing empty.',
    related: ['decor', 'benches', 'wash-basins', 'mirrors'],
  },
  {
    slug: 'bar-furniture',
    label: 'Bar Furniture',
    singular: 'bar unit',
    match: ['Bar Unit', 'Bar Stool', 'Tea Bar'],
    blurb:
      'Bar units, tea bars and bar stools — self-contained serving architecture for kitchens, dining rooms and entertaining spaces.',
    related: ['dining-tables', 'chairs', 'console-tables', 'desks'],
  },
  {
    slug: 'chest-of-drawers',
    label: 'Chests of Drawers',
    singular: 'chest of drawers',
    match: ['Chest of Drawers', 'Storage Console'],
    blurb:
      'Chests of drawers and storage consoles with marble carcasses and fluted wooden fronts — bedroom and hallway storage built like cabinetry-scale sculpture.',
    related: ['console-tables', 'side-tables', 'mirrors', 'bookshelves'],
  },
  {
    slug: 'sculptures',
    label: 'Sculptures & Collectibles',
    singular: 'sculpture',
    match: ['Collectible Sculpture', 'Sculptural Totem'],
    blurb:
      'Limited-edition collectible sculptures and totems — the purely sculptural end of the studio, including the Monster Collectibles made with Arjun Rathi.',
    related: ['decor', 'planters-vases', 'floor-lamps', 'mirrors'],
  },
  {
    slug: 'decor',
    label: 'Décor & Objects',
    singular: 'décor piece',
    match: [
      'Collectible Sculpture',
      'Sculptural Totem',
      'Vase',
      'Planter',
      'Mirror',
      'Rug',
      'Partition Screen',
      'Décor Piece',
    ],
    blurb:
      'Designer home décor and art objects — mirrors, vases, planters, rugs, screens and collectible sculpture, for finishing a room once the furniture is in.',
    related: ['sculptures', 'planters-vases', 'mirrors', 'partition-screens'],
  },
  {
    slug: 'partition-screens',
    label: 'Partition Screens',
    singular: 'partition screen',
    match: ['Partition Screen', 'Shelving Unit'],
    blurb:
      'Partition screens and room dividers that separate without closing — perforated, carved and open-framed panels used as freestanding architecture.',
    related: ['bookshelves', 'decor', 'console-tables', 'sculptures'],
  },
];


/**
 * Room category -> the type pages worth surfacing on it.
 * Hand-kept so client components can link out without pulling the catalogue into the bundle.
 */
export const ROOM_TYPES = {
  'Living Room': ['center-tables', 'coffee-tables', 'side-tables', 'console-tables', 'benches', 'sofas', 'chairs', 'decor'],
  'Dining Room': ['dining-tables', 'dining-chairs', 'chairs', 'bar-furniture'],
  Bedroom: ['side-tables', 'chest-of-drawers', 'console-tables', 'mirrors', 'benches'],
  Bathroom: ['wash-basins', 'bathtubs', 'mirrors'],
  'Office & Study': ['desks', 'bookshelves', 'chairs', 'console-tables'],
  'Kitchen & Bar': ['bar-furniture', 'chairs', 'dining-tables'],
  Lighting: ['floor-lamps', 'table-lamps', 'chandeliers'],
  Decors: ['decor', 'sculptures', 'planters-vases', 'mirrors', 'partition-screens'],
};

// Every definition must resolve to at least one product; a type that empties out stops being published,
// which also keeps this client-safe list in step with what the server actually generates.
export const MIN_ITEMS = 1;

export function getTypePath(page) {
  return `/furniture/${typeof page === 'string' ? page : page.slug}`;
}
