import { TYPE_PAGES, MIN_ITEMS, ROOM_TYPES, getTypePath } from './typePageDefs';
import { products as allProducts } from '@/app/components/altproducts';
import {
  BRAND,
  SITE_URL,
  getProductType,
  getProductName,
  getProductPath,
  getProductUrl,
  getProductCategories,
  categorySlug,
  toTitleCase,
} from './seo';
import { getCollectionName } from './utils';

export function getTypeProducts(page) {
  if (!page) return [];
  return allProducts.filter((p) => page.match.includes(getProductType(p)));
}

/** Only pages with enough pieces to stand as a real page get published. */
export function getPublishedTypePages() {
  return TYPE_PAGES.filter((page) => getTypeProducts(page).length >= MIN_ITEMS);
}

export function findTypePage(slug) {
  const decoded = decodeURIComponent(slug || '').toLowerCase();
  return getPublishedTypePages().find((p) => p.slug === decoded);
}

export function getTypeUrl(page) {
  return `${SITE_URL}${getTypePath(page)}`;
}

/** The type page a given product belongs on, for "see more like this" links. */
export function getTypePageForProduct(product) {
  const type = getProductType(product);
  return getPublishedTypePages().find((p) => p.match[0] === type)
    || getPublishedTypePages().find((p) => p.match.includes(type));
}

function uniq(arr) {
  return [...new Set(arr.filter(Boolean))];
}

/** Materials named across a set, e.g. ["Marble", "Charred Wood"] — read off the data, never invented. */
export function getTypeMaterials(items, max = 5) {
  const canonical = [
    'marble',
    'onyx',
    'granite',
    'stone',
    'brass',
    'gold metal',
    'metal',
    'charred wood',
    'burnt wood',
    'wood',
    'teak',
    'walnut',
    'glass',
    'leather',
    'fur fabric',
    'fabric',
    'lacquer',
    'resin',
  ];
  const blob = items.map((p) => (p.material || '').toLowerCase()).join(' | ');
  const found = canonical.filter((m) => blob.includes(m));
  // drop the generic word when a more specific one already matched ("charred wood" beats "wood")
  const pruned = found.filter(
    (m) => !found.some((other) => other !== m && other.endsWith(` ${m}`))
  );
  return pruned.slice(0, max).map(toTitleCase);
}

export function getTypeCollections(items) {
  return uniq(items.map((p) => getCollectionName(p).split(' | ')[0]));
}

export function getTypeRooms(items) {
  return uniq(items.flatMap((p) => getProductCategories(p)));
}

/**
 * The material to put in a title tag — only when most of the set is actually made of it,
 * so "Marble Side Tables" is never claimed over a set that is mostly wood.
 */
export function getDominantMaterial(items) {
  // Only materials people actually search alongside a product type.
  // "Burnt Wood Chairs" is accurate but nobody types it; "Marble Side Tables" is a real query.
  const SEARCHABLE = ['Marble', 'Onyx', 'Granite', 'Teak', 'Walnut', 'Brass', 'Wood', 'Glass', 'Stone'];
  const material = getTypeMaterials(items, 6).find((m) => SEARCHABLE.includes(m));
  if (!material) return null;
  const needle = material.toLowerCase();
  const share = items.filter((p) => (p.material || '').toLowerCase().includes(needle)).length;
  return share * 2 > items.length ? material : null;
}

function list(arr, conj = 'and') {
  if (arr.length === 0) return '';
  if (arr.length === 1) return arr[0];
  return `${arr.slice(0, -1).join(', ')} ${conj} ${arr[arr.length - 1]}`;
}

function truncate(str, max) {
  if (!str || str.length <= max) return str;
  return str.slice(0, max - 1).replace(/\s+\S*$/, '') + '…';
}

export function getTypePageSeo(page) {
  const items = getTypeProducts(page);
  const materials = getTypeMaterials(items, 3);
  const collections = getTypeCollections(items);
  const rooms = getTypeRooms(items);
  const lower = page.label.toLowerCase();

  // Keyword first, brand appended by the layout's title template. Kept under ~60 chars with the suffix.
  const dominant = getDominantMaterial(items);
  const withMaterial = dominant ? `Luxury ${dominant} ${page.label} in India` : null;
  const title =
    withMaterial && withMaterial.length <= 42 ? withMaterial : `Luxury ${page.label} in India`;

  const description = truncate(
    `${items.length} luxury designer ${lower} by ${BRAND}, Mumbai${
      materials.length ? ` — handcrafted in ${list(materials)}` : ''
    }. Limited-edition, made to order${collections.length ? `, from the ${list(collections.slice(0, 3))} collections` : ''}.`,
    160
  );

  const keywords = uniq([
    `luxury ${lower}`,
    `designer ${lower}`,
    `${lower} India`,
    `${lower} Mumbai`,
    `buy ${lower} online India`,
    `${page.singular}`,
    `luxury ${page.singular}`,
    `designer ${page.singular} India`,
    ...materials.map((m) => `${m.toLowerCase()} ${page.singular}`),
    ...rooms.map((r) => `${r.toLowerCase()} ${lower}`),
    `handcrafted ${lower}`,
    `limited edition ${lower}`,
    `made to order ${lower}`,
    BRAND,
  ]);

  // Facts pulled straight from the catalogue. The hand-written blurb is the page's lede,
  // rendered in the header, so it is deliberately not repeated here.
  const intro = [
    `${BRAND} currently offers ${items.length} ${lower.toLowerCase()}${
      collections.length ? `, drawn from the ${list(collections)} collection${collections.length > 1 ? 's' : ''}` : ''
    }${materials.length ? `, in ${list(materials.map((m) => m.toLowerCase()))}` : ''}. Every piece is designed in Mumbai by architect Karan Desai and handcrafted to order in limited numbers.`,
    `${rooms.length ? `They are specified for ${list(rooms.map((r) => r.toLowerCase()))} interiors, residential and commercial. ` : ''}Each ${
      page.singular
    } is cut and finished by hand rather than produced in runs, so ${
      materials.some((m) => /wood|teak|walnut/i.test(m))
        ? 'stone veining and wood grain vary from piece to piece'
        : 'no two pieces carry the same veining'
    }. Dimensions, materials and finishes are listed on each product page; pricing and lead times come by enquiry, and the studio ships across India and internationally.`,
  ];

  return { items, materials, collections, rooms, title, description, keywords, intro };
}

export function getTypeFaqs(page) {
  const { items, materials, collections, rooms } = getTypePageSeo(page);
  const lower = page.label.toLowerCase();
  const faqs = [];

  faqs.push({
    q: `What ${lower} does ${BRAND} make?`,
    a: `${BRAND} makes ${items.length} ${lower}: ${list(
      items.slice(0, 8).map((p) => getProductName(p))
    )}${items.length > 8 ? ', among others' : ''}. Each is a limited-edition piece designed by architect Karan Desai in Mumbai and handcrafted to order.`,
  });

  if (materials.length) {
    faqs.push({
      q: `What materials are these ${lower} made from?`,
      a: `The ${lower} in this collection are made from ${list(
        materials.map((m) => m.toLowerCase())
      )}. Marble and stone pieces are carved from natural blocks, so the veining on every piece is unique. Marble and finish options can be specified when you enquire.`,
    });
  }

  faqs.push({
    q: `Can I buy a ${page.singular} from ${BRAND}?`,
    a: `Yes. Pieces are made to order rather than held in stock. Choose a ${page.singular} and use the enquiry form on its page, or contact the Mumbai studio, for pricing, materials and lead time. ${BRAND} ships within India and internationally.`,
  });

  if (rooms.length) {
    faqs.push({
      q: `Where do these ${lower} work best?`,
      a: `These ${lower} are specified for ${list(
        rooms.map((r) => r.toLowerCase())
      )} settings, in both residential and commercial projects. Dimensions for each piece are listed on its product page.`,
    });
  }

  if (collections.length > 1) {
    faqs.push({
      q: `Which collections include ${lower}?`,
      a: `${list(collections)} each include ${lower}. The collections differ in material language — the Matilda series centres on natural marble, while the Monster series works in charred and carved wood with collaborators including Dimensions, The Quarry and Arjun Rathi.`,
    });
  }

  return faqs;
}

export function getTypePageJsonLd(page) {
  const { items, title, description, materials } = getTypePageSeo(page);
  const url = getTypeUrl(page);

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      '@id': url,
      url,
      name: title,
      description,
      about: { '@type': 'Thing', name: page.label },
      isPartOf: { '@type': 'WebSite', name: BRAND, url: SITE_URL },
      mainEntity: {
        '@type': 'ItemList',
        name: `${page.label} by ${BRAND}`,
        numberOfItems: items.length,
        itemListElement: items.map((p, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'Product',
            name: getProductName(p),
            url: getProductUrl(p),
            image: p.images?.[0]?.filePath ? `${SITE_URL}${p.images[0].filePath}` : undefined,
            description: p.description || undefined,
            material: p.material || undefined,
            category: page.label,
            brand: { '@type': 'Brand', name: BRAND },
          },
        })),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Furniture', item: `${SITE_URL}/furniture` },
        { '@type': 'ListItem', position: 3, name: page.label, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: getTypeFaqs(page).map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ];
}

export { getProductPath, categorySlug, TYPE_PAGES, ROOM_TYPES, getTypePath };
