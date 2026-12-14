import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/app/components/Navbar';
import Footer from '@/app/components/Footer';
import { BRAND, SITE_URL, categorySlug } from '@/lib/seo';
import { categoryList } from '@/app/utils/categories';
import {
  getPublishedTypePages,
  getTypeMaterials,
  getTypePath,
  getTypeProducts,
} from '@/lib/productTypes';

const URL = `${SITE_URL}/furniture`;

export const metadata = {
  title: 'Luxury Designer Furniture in India – Shop by Type',
  description:
    'Browse luxury designer furniture by type: side tables, benches, console tables, dining tables, center tables, chairs, desks, mirrors, wash basins, lighting and décor. Handcrafted to order in Mumbai.',
  keywords: [
    'luxury furniture India',
    'designer furniture Mumbai',
    'luxury side tables',
    'designer benches',
    'marble dining table',
    'designer console table',
    'luxury center table',
    'designer chairs India',
    'marble wash basin',
    'designer lighting India',
    'handcrafted furniture India',
    BRAND,
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: 'Luxury Designer Furniture by Type | Karan Desai Home',
    description:
      'Side tables, benches, consoles, dining tables, chairs, desks, mirrors, basins, lighting and décor — handcrafted to order in Mumbai.',
    url: URL,
    siteName: 'Karan Desai Home',
    type: 'website',
  },
};

export default function FurnitureIndexPage() {
  const pages = getPublishedTypePages().map((page) => {
    const items = getTypeProducts(page);
    return {
      ...page,
      items,
      image: items.find((p) => p.images?.[0]?.filePath)?.images?.[0]?.filePath || null,
      materials: getTypeMaterials(items, 2),
    };
  });

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      '@id': URL,
      url: URL,
      name: 'Luxury Designer Furniture by Type',
      description: metadata.description,
      isPartOf: { '@type': 'WebSite', name: BRAND, url: SITE_URL },
      mainEntity: {
        '@type': 'ItemList',
        name: 'Furniture types',
        numberOfItems: pages.length,
        itemListElement: pages.map((page, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: page.label,
          url: `${SITE_URL}${getTypePath(page)}`,
        })),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Furniture', item: URL },
      ],
    },
  ];

  return (
    <>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className='min-h-screen flex flex-col bg-white dark:bg-black'>
        <Navbar arrow={false} home={false} />

        <header className='w-full pt-32 pb-8 px-6 md:px-12 border-b border-gray-200 dark:border-white/10'>
          <nav aria-label='Breadcrumb' className='mb-6 text-[10px] uppercase tracking-widest text-gray-500'>
            <Link href='/' className='hover:text-black dark:hover:text-white transition-colors'>Home</Link>
            <span className='mx-2 text-gray-300 dark:text-gray-700'>/</span>
            <span className='text-gray-900 dark:text-gray-300'>Furniture</span>
          </nav>
          <h1 className='text-3xl md:text-5xl font-light uppercase tracking-[0.2em] text-gray-900 dark:text-white'>
            Furniture
          </h1>
          <p className='mt-5 max-w-3xl text-xs md:text-sm font-light leading-relaxed tracking-wide text-gray-600 dark:text-gray-400'>
            Every piece {BRAND} makes, sorted by what it is. Marble and carved-wood furniture,
            lighting and décor designed in Mumbai by architect Karan Desai and handcrafted to order
            in limited numbers. To browse by room instead, start from the{' '}
            <Link href='/categories' className='underline underline-offset-4 hover:text-black dark:hover:text-white'>
              room categories
            </Link>
            , or by series from the{' '}
            <Link href='/collections' className='underline underline-offset-4 hover:text-black dark:hover:text-white'>
              collections
            </Link>
            .
          </p>
        </header>

        <main className='grid grid-cols-2 lg:grid-cols-4 2xl:grid-cols-5 w-full'>
          {pages.map((page, index) => {
            const isAlternate4 = (Math.floor(index / 4) + (index % 4)) % 2 !== 0;
            const isAlternate2 = (Math.floor(index / 2) + (index % 2)) % 2 !== 0;
            const isAlternate5 = (Math.floor(index / 5) + (index % 5)) % 2 !== 0;
            const bgColor = [
              isAlternate2 ? 'bg-gray-100 dark:bg-[#1a1a1a]' : 'bg-gray-200 dark:bg-[#121212]',
              isAlternate4 ? 'lg:bg-gray-100 lg:dark:bg-[#1a1a1a]' : 'lg:bg-gray-200 lg:dark:bg-[#121212]',
              isAlternate5 ? '2xl:bg-gray-100 2xl:dark:bg-[#1a1a1a]' : '2xl:bg-gray-200 2xl:dark:bg-[#121212]',
            ].join(' ');

            return (
              <Link
                key={page.slug}
                href={getTypePath(page)}
                className={`relative flex flex-col justify-between h-[280px] md:h-[450px] lg:h-[500px] p-4 md:p-8 md:py-6 group ${bgColor} transition-colors duration-500 hover:bg-gray-300 dark:hover:bg-[#222]`}
              >
                <div className='flex-grow flex items-center justify-center overflow-hidden mb-8'>
                  <div className='relative w-full h-full transform transition-transform duration-700 ease-out group-hover:scale-105'>
                    {page.image && (
                      <Image
                        src={page.image}
                        alt={`Luxury designer ${page.label.toLowerCase()} by ${BRAND}`}
                        fill
                        className='object-contain'
                        sizes='(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 20vw'
                      />
                    )}
                  </div>
                </div>
                <div className='flex flex-col items-start text-left z-10'>
                  <h2 className='text-sm md:text-xl font-medium uppercase tracking-widest mb-1 text-gray-900 dark:text-gray-200'>
                    {page.label}
                  </h2>
                  <p className='text-[10px] md:text-xs uppercase tracking-widest font-light text-gray-700 dark:text-gray-400'>
                    {page.items.length} piece{page.items.length === 1 ? '' : 's'}
                    {page.materials.length ? ` · ${page.materials.join(' · ')}` : ''}
                  </p>
                </div>
              </Link>
            );
          })}
        </main>

        <section className='px-6 md:px-12 py-16 md:py-20 border-t border-gray-200 dark:border-white/10'>
          <h2 className='text-[10px] uppercase tracking-widest text-gray-500 pb-3 border-b border-gray-200 dark:border-white/10 max-w-5xl'>
            Shop by room
          </h2>
          <ul className='mt-5 flex flex-wrap gap-x-8 gap-y-3 max-w-5xl'>
            {categoryList.map((c) => (
              <li key={c.name}>
                <Link
                  href={`/categories/${encodeURIComponent(categorySlug(c.name))}`}
                  className='text-xs uppercase tracking-widest text-gray-700 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors'
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <Footer />
      </div>
    </>
  );
}
