import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navbar from '@/app/components/Navbar';
import Footer from '@/app/components/Footer';
import ProductCardV2 from '@/app/components/ProductCardV2';
import { SITE_URL, categorySlug, getProductName, getProductPath } from '@/lib/seo';
import { getCollectionName } from '@/lib/utils';
import {
  findTypePage,
  getPublishedTypePages,
  getTypeFaqs,
  getTypePageJsonLd,
  getTypePageSeo,
  getTypePath,
  getTypeUrl,
} from '@/lib/productTypes';

export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedTypePages().map((p) => ({ type: p.slug }));
}

export async function generateMetadata({ params }) {
  const page = findTypePage(params.type);
  if (!page) return {};

  const { items, title, description, keywords } = getTypePageSeo(page);
  const url = getTypeUrl(page);
  const images = items
    .slice(0, 4)
    .map((p) => p.images?.[0]?.filePath)
    .filter(Boolean)
    .map((path) => ({ url: `${SITE_URL}${path}`, alt: title }));

  return {
    title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: 'Karan Desai Home',
      images,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: images.map((i) => i.url),
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-snippet': -1,
        'max-image-preview': 'large',
      },
    },
  };
}

export default function FurnitureTypePage({ params }) {
  const page = findTypePage(params.type);
  if (!page) notFound();

  const { items, intro, materials, rooms } = getTypePageSeo(page);
  const faqs = getTypeFaqs(page);
  const related = page.related
    .map((slug) => getPublishedTypePages().find((p) => p.slug === slug))
    .filter(Boolean);

  // group -> display name, paired off the actual items so the two never drift apart
  const collectionLinks = [...new Map(
    items
      .filter((p) => p.group)
      .map((p) => [p.group, { group: p.group, name: getCollectionName(p).split(' | ')[0] }])
  ).values()];

  return (
    <>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getTypePageJsonLd(page)) }}
      />

      <div className='min-h-screen flex flex-col bg-white dark:bg-black'>
        <Navbar arrow={false} home={false} />

        {/* Header */}
        <header className='w-full pt-32 pb-8 px-6 md:px-12 border-b border-gray-200 dark:border-white/10'>
          <nav aria-label='Breadcrumb' className='mb-6 text-[10px] uppercase tracking-widest text-gray-500 dark:text-gray-500'>
            <Link href='/' className='hover:text-black dark:hover:text-white transition-colors'>Home</Link>
            <span className='mx-2 text-gray-300 dark:text-gray-700'>/</span>
            <Link href='/furniture' className='hover:text-black dark:hover:text-white transition-colors'>Furniture</Link>
            <span className='mx-2 text-gray-300 dark:text-gray-700'>/</span>
            <span className='text-gray-900 dark:text-gray-300'>{page.label}</span>
          </nav>

          <h1 className='text-3xl md:text-5xl font-light uppercase tracking-[0.2em] text-gray-900 dark:text-white'>
            {page.label}
          </h1>
          <p className='mt-5 max-w-3xl text-xs md:text-sm font-light leading-relaxed tracking-wide text-gray-600 dark:text-gray-400'>
            {page.blurb}
          </p>
          <p className='mt-4 text-[10px] uppercase tracking-widest text-gray-500 dark:text-gray-500'>
            {items.length} piece{items.length === 1 ? '' : 's'}
            {materials.length ? ` · ${materials.join(' · ')}` : ''}
          </p>
        </header>

        {/* Grid */}
        <main className='grid grid-cols-2 lg:grid-cols-4 2xl:grid-cols-5 w-full'>
          {items.map((product, index) => (
            <ProductCardV2 product={product} index={index} key={getProductPath(product)} />
          ))}
        </main>

        {/* Editorial copy — the crawlable substance of the page */}
        <section className='px-6 md:px-12 py-16 md:py-24 border-t border-gray-200 dark:border-white/10'>
          <div className='max-w-3xl'>
            <h2 className='text-xl md:text-2xl font-light uppercase tracking-[0.2em] text-gray-900 dark:text-white'>
              Designer {page.label} by Karan Desai Home
            </h2>
            {intro.map((para, i) => (
              <p
                key={i}
                className='mt-5 text-xs md:text-sm font-light leading-relaxed tracking-wide text-gray-600 dark:text-gray-400'
              >
                {para}
              </p>
            ))}
          </div>

          {/* Each piece, named and described: the detail a listing grid can't carry */}
          <div className='mt-16 max-w-4xl'>
            <h2 className='text-sm md:text-base font-light uppercase tracking-[0.2em] text-gray-900 dark:text-white pb-4 border-b border-gray-200 dark:border-white/10'>
              The {page.label.toLowerCase()}
            </h2>
            <ul className='divide-y divide-gray-200 dark:divide-white/10'>
              {items.map((product) => (
                <li key={`desc-${getProductPath(product)}`} className='py-6'>
                  <Link href={getProductPath(product)} className='group block'>
                    <h3 className='text-sm md:text-base font-medium uppercase tracking-widest text-gray-900 dark:text-gray-200 group-hover:text-gray-500 dark:group-hover:text-white transition-colors'>
                      {getProductName(product)}
                    </h3>
                    {product.material && (
                      <p className='mt-1 text-[10px] uppercase tracking-widest text-gray-500 dark:text-gray-500'>
                        {product.material}
                        {product.dimensions ? ` · ${product.dimensions}` : ''}
                      </p>
                    )}
                    {product.description && (
                      <p className='mt-3 text-xs md:text-sm font-light leading-relaxed tracking-wide text-gray-600 dark:text-gray-400'>
                        {product.description}
                      </p>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* FAQ — mirrors the FAQPage schema above */}
          <div className='mt-20 max-w-3xl'>
            <h2 className='text-sm md:text-base font-light uppercase tracking-[0.2em] text-gray-900 dark:text-white pb-4 border-b border-gray-200 dark:border-white/10'>
              {page.label} — questions
            </h2>
            <dl className='divide-y divide-gray-200 dark:divide-white/10'>
              {faqs.map((faq) => (
                <div key={faq.q} className='py-6'>
                  <dt className='text-xs md:text-sm font-medium tracking-wide text-gray-900 dark:text-gray-200'>
                    {faq.q}
                  </dt>
                  <dd className='mt-3 text-xs md:text-sm font-light leading-relaxed tracking-wide text-gray-600 dark:text-gray-400'>
                    {faq.a}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Internal links out: sibling types, collections, rooms */}
          <div className='mt-20 grid gap-12 md:grid-cols-3 max-w-5xl'>
            {related.length > 0 && (
              <div>
                <h2 className='text-[10px] uppercase tracking-widest text-gray-500 dark:text-gray-500 pb-3 border-b border-gray-200 dark:border-white/10'>
                  Also browse
                </h2>
                <ul className='mt-4 space-y-2'>
                  {related.map((r) => (
                    <li key={r.slug}>
                      <Link
                        href={getTypePath(r)}
                        className='text-xs uppercase tracking-widest text-gray-700 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors'
                      >
                        {r.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {rooms.length > 0 && (
              <div>
                <h2 className='text-[10px] uppercase tracking-widest text-gray-500 dark:text-gray-500 pb-3 border-b border-gray-200 dark:border-white/10'>
                  Shop by room
                </h2>
                <ul className='mt-4 space-y-2'>
                  {rooms.map((room) => (
                    <li key={room}>
                      <Link
                        href={`/categories/${encodeURIComponent(categorySlug(room))}`}
                        className='text-xs uppercase tracking-widest text-gray-700 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors'
                      >
                        {room}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {collectionLinks.length > 0 && (
              <div>
                <h2 className='text-[10px] uppercase tracking-widest text-gray-500 dark:text-gray-500 pb-3 border-b border-gray-200 dark:border-white/10'>
                  From the collections
                </h2>
                <ul className='mt-4 space-y-2'>
                  {collectionLinks.map(({ group, name }) => (
                    <li key={group}>
                      <Link
                        href={`/collections/${group}`}
                        className='text-xs uppercase tracking-widest text-gray-700 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors'
                      >
                        {name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}
