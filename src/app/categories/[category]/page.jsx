'use client';
import React, { useState, useEffect, useRef, useMemo } from 'react';
import gsap from 'gsap';
import { useParams, useRouter } from 'next/navigation';
import Navbar from '@/app/components/Navbar';
import Footer from '@/app/components/Footer';
import { products } from '@/app/components/products';
import Image from 'next/image';
import Link from 'next/link';
import { HoverBorderGradient } from '@/components/ui/hover-border-gradient';
import { deriveCategory } from '@/app/utils/categories';
import { formatTitle } from '@/lib/utils';
import { getProductPath } from '@/lib/seo';
import { ROOM_TYPES, TYPE_PAGES, getTypePath } from '@/lib/typePageDefs';
const ProductCardV2 = ({ product, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  // 4 columns logic (lg: screens)
  const isAlternate4 = (Math.floor(index / 4) + (index % 4)) % 2 !== 0;
  const bgDesktop = isAlternate4 
    ? 'lg:bg-gray-100 lg:dark:bg-[#1a1a1a]'
    : 'lg:bg-gray-200 lg:dark:bg-[#121212]';

  // 2 columns logic (default for mobile & tablet)
  const isAlternate2 = (Math.floor(index / 2) + (index % 2)) % 2 !== 0;
  const bgMobile = isAlternate2 
    ? 'bg-gray-100 dark:bg-[#1a1a1a]'
    : 'bg-gray-200 dark:bg-[#121212]';

  // 5 columns logic (2xl: screens)
  const isAlternate5 = (Math.floor(index / 5) + (index % 5)) % 2 !== 0;
  const bg2xl = isAlternate5 
    ? '2xl:bg-gray-100 2xl:dark:bg-[#1a1a1a]'
    : '2xl:bg-gray-200 2xl:dark:bg-[#121212]';

  const bgColor = `${bgMobile} ${bgDesktop} ${bg2xl}`;

  const primaryImage = product.images?.[0]?.filePath || '';
  const title = formatTitle(product.title) || '';
  const collectionName = product.group?.replace('_', ' ') || '';
  
  // Custom Hover Image logic
  let hoverImageIndex = 1; // default 2nd image
  if (product.group === 'jina_shilp') {
    const titleLower = title.toLowerCase();
    if (titleLower.includes('coffee table')) hoverImageIndex = 1; // 2nd image
    else if (titleLower.includes('totem')) hoverImageIndex = 3; // 4th image
    else if (titleLower.includes('dining table')) hoverImageIndex = 1; // 2nd image
    else if (titleLower.includes('mirror')) hoverImageIndex = 2; // 3rd image
    else if (titleLower.includes('pillar bench')) hoverImageIndex = 1; // 2nd image
  } else if (product.group === 'monster_4.0') {
    const titleLower = title.toLowerCase();
    if (titleLower.includes('yodaa')) hoverImageIndex = 1; // 2nd image
    else if (titleLower.includes('mearr')) hoverImageIndex = 1; // 2nd image
    else if (titleLower.includes('monster rug')) hoverImageIndex = 1; // 2nd image
  } else if (product.group === 'monster_3.0') {
    const titleLower = title.toLowerCase();
    if (titleLower.includes('chandelier')) hoverImageIndex = 5; // 6th image
    else if (titleLower.includes('coffee table')) hoverImageIndex = 3; // 4th image
    else if (titleLower.includes('ottoman')) hoverImageIndex = 8; // 9th image
    else if (titleLower.includes('dining kids chair')) hoverImageIndex = 5; // 6th image
    else if (titleLower.includes('dining chair')) hoverImageIndex = 3; // 4th image
    else if (titleLower.includes('chardwood chair')) hoverImageIndex = 3; // 4th image
    else if (titleLower.includes('gattoo chair')) hoverImageIndex = 5; // 6th image
    else if (titleLower.includes('dining table')) hoverImageIndex = 6; // 7th image
    else if (titleLower.includes('console')) hoverImageIndex = 6; // 7th image
    else if (titleLower.includes('planter')) hoverImageIndex = 7; // 8th image
    else if (titleLower.includes('library art edition')) hoverImageIndex = 5; // 6th image
    else if (titleLower.includes('library')) hoverImageIndex = 5; // 6th image
    else if (titleLower.includes('bench')) hoverImageIndex = 5; // 6th image
  } else if (product.group === 'matilda_2024') {
    const titleLower = title.toLowerCase();
    if (titleLower.includes('pendant light')) hoverImageIndex = 7; // 8th image
    else if (titleLower.includes('partition')) hoverImageIndex = 8; // 9th image
    else if (titleLower.includes('center table 1')) hoverImageIndex = 6; // 7th image
    else if (titleLower.includes('center table 2')) hoverImageIndex = 7; // 8th image
    else if (titleLower.includes('u-table')) hoverImageIndex = 5; // 6th image
    else if (titleLower.includes('console')) hoverImageIndex = 5; // 6th image
    else if (titleLower.includes('coffee table')) hoverImageIndex = 3; // 4th image
    else if (titleLower.includes('floor lamp')) hoverImageIndex = 9; // 10th image
    else if (titleLower.includes('library')) hoverImageIndex = 6; // 7th image
    else if (titleLower.includes('planter')) hoverImageIndex = 6; // 7th image
    else if (titleLower.includes('dining table')) hoverImageIndex = 4; // 5th image
    else if (titleLower.includes('flower vase')) hoverImageIndex = 6; // 7th image
    else if (titleLower.includes('table lamp')) hoverImageIndex = 6; // 7th image
    else if (titleLower.includes('basin')) hoverImageIndex = 5; // 6th image
    else if (titleLower.includes('side table')) hoverImageIndex = 6; // 7th image
  } else if (product.group === 'monster_2.0') {
    const titleLower = title.toLowerCase();
    if (titleLower.includes('gatto')) hoverImageIndex = 9; // 10th image
    else if (titleLower.includes('yodaa')) hoverImageIndex = 2; // 3rd image
  } else if (product.group === 'monster_collectibles') {
    const titleLower = title.toLowerCase();
    if (titleLower.includes('gum')) hoverImageIndex = 6; // 7th image
    else if (titleLower.includes('gattoofer') || titleLower.includes('gattooffer')) hoverImageIndex = 6; // 7th image
    else if (titleLower.includes('squinty')) hoverImageIndex = 8; // 9th image
    else if (titleLower.includes('grumpy')) hoverImageIndex = 6; // 7th image
    else if (titleLower.includes('brainy')) hoverImageIndex = 7; // 8th image
    else if (titleLower.includes('binty')) hoverImageIndex = 5; // 6th image
    else if (titleLower.includes('buddha')) hoverImageIndex = 1; // 2nd image
    else if (titleLower.includes('guard')) hoverImageIndex = 5; // 6th image
  } else if (product.group === 'serafini' || product.group === 'samaveta') {
    const titleLower = title.toLowerCase();
    if (titleLower.includes('bench')) hoverImageIndex = 6; // 7th image
    else if (titleLower.includes('console')) hoverImageIndex = 5; // 6th image
  } else if (product.group === 'monster_1.0') {
    const titleLower = title.toLowerCase();
    if (titleLower.includes('basin')) hoverImageIndex = 8; // 9th image
    else if (titleLower.includes('bathtub')) hoverImageIndex = 4; // 5th image
    else if (titleLower.includes('console')) hoverImageIndex = 5; // 6th image
  } else if (product.group === 'matilda_2022') {
    const titleLower = title.toLowerCase();
    
    if (titleLower.includes('chest of drawer') || titleLower.includes('marble console') || titleLower.includes('teabar') || titleLower.includes('tea bar') || titleLower.includes('teabear')) {
      if (product.images && product.images.length > 0) {
        hoverImageIndex = product.images.length - 1;
      }
    } else if (titleLower.includes('bed side table')) hoverImageIndex = 4; // 5th image
    else if (titleLower.includes('side table')) hoverImageIndex = 4; // 5th image
    else if (titleLower.includes('console')) hoverImageIndex = 5; // 6th image
  } else if (product.group === 'monster_3.1') {
    const titleLower = title.toLowerCase();
    if (titleLower.includes('burnt ombr')) hoverImageIndex = 4; // 5th image
    else if (titleLower.includes('upholstered')) hoverImageIndex = 6; // 7th image
    else if (titleLower.includes('round dining table')) hoverImageIndex = 4; // 5th image
    else if (titleLower.includes('dining table')) hoverImageIndex = 5; // 6th image
    else if (titleLower.includes('center table')) hoverImageIndex = 4; // 5th image
    else if (titleLower.includes('coffee table')) hoverImageIndex = 3; // 4th image
    else if (titleLower.includes('console storage') || titleLower.includes('consolestorage')) hoverImageIndex = 4; // 5th image
    else if (titleLower.includes('console')) hoverImageIndex = 6; // 7th image
    else if (titleLower.includes('desk')) hoverImageIndex = 4; // 5th image
    else if (titleLower.includes('floor lamp') || titleLower.includes('floorlamp')) hoverImageIndex = 3; // 4th image
    else if (titleLower.includes('mirror')) hoverImageIndex = 4; // 5th image
    else if (titleLower.includes('shelv')) hoverImageIndex = 4; // 5th image
    else if (titleLower.includes('side table')) hoverImageIndex = 4; // 5th image
  } else if (product.group === 'matilda_2026' || product.group === 'matilda_2025' || product.group === 'matilda_2023') {
    if (product.images && product.images.length > 0) {
      hoverImageIndex = product.images.length - 1; // last image
    }
  }
  let hoverImage = product.images?.[hoverImageIndex]?.filePath || product.images?.[1]?.filePath || primaryImage;

  if (product.group === 'matilda_2024') {
    const titleLower = title.toLowerCase();
    if (titleLower.includes('center table 3') && product.marbleImages?.bothbanswara?.[3]) {
      hoverImage = product.marbleImages.bothbanswara[3];
    } else if (titleLower.includes('bathtub') && product.images && product.images.length > 0) {
      hoverImage = product.images[product.images.length - 1].filePath || hoverImage;
    }
  }

  return (
    <Link
      href={getProductPath(product)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative flex flex-col justify-between h-[280px] md:h-[450px] lg:h-[500px] p-4 md:p-8 md:py-6 group cursor-pointer ${bgColor} transition-colors duration-500 hover:bg-gray-300 dark:hover:bg-[#222] overflow-hidden`}
    >
      {/* Default Content */}
      <div className={`flex-grow flex items-center justify-center overflow-hidden mb-8 transition-opacity duration-700 ${isHovered ? 'opacity-0' : 'opacity-100'}`}>
        <div className='relative w-full h-full transform transition-transform duration-700 ease-out group-hover:scale-105'>
          {primaryImage && (
            primaryImage.includes('http') ? (
              <img
                src={primaryImage}
                alt={title}
                className='object-contain w-full h-full absolute inset-0 '
              />
            ) : (
              <Image
                src={primaryImage}
                alt={title}
                fill
                className='object-contain '
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              />
            )
          )}
        </div>
      </div>

      <div className={`flex flex-col items-start text-left z-10 transition-opacity duration-700 ${isHovered ? 'opacity-0' : 'opacity-100'}`}>
        <h2 className={`text-sm md:text-xl font-medium uppercase tracking-widest mb-1 line-clamp-1 text-gray-900 dark:text-gray-200`}>
          {title}
        </h2>
        
        <p className={`text-[10px] md:text-sm uppercase tracking-widest font-light line-clamp-2 min-h-[2rem] md:min-h-[2.5rem] leading-tight md:leading-normal mb-2 md:mb-4 text-gray-700 dark:text-gray-400`}>
          {collectionName}
        </p>
      </div>

      {/* Hover Overlay Content */}
      <div 
        className={`absolute inset-0 z-20 flex items-end justify-center pb-8 md:pb-12 transition-all duration-700 ease-out ${isHovered ? '[clip-path:inset(0_0_0_0)]' : '[clip-path:inset(0_100%_0_0)]'}`}
      >
        <div className="absolute inset-0 bg-black/15 z-10 transition-opacity duration-700"></div>
        {hoverImage && (
          hoverImage.includes('http') ? (
            <img
              src={hoverImage}
              alt={`${title} hover`}
              className='absolute inset-0 w-full h-full object-cover z-0 transform transition-transform duration-1000 scale-100 group-hover:scale-105'
            />
          ) : (
            <Image
              src={hoverImage}
              alt={`${title} hover`}
              fill
              className='absolute inset-0 object-cover z-0 transform transition-transform duration-1000 scale-100 group-hover:scale-105'
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            />
          )
        )}
        <div className="relative z-20 transition-opacity duration-500 delay-100 opacity-0 group-hover:opacity-100">
          <HoverBorderGradient
            containerClassName="mt-2"
            className="bg-black/20 flex items-center justify-center text-[8px] font-medium uppercase tracking-widest text-gray-300 group-hover:text-white transition-colors duration-300 px-4 py-[4px]"
            as="div"
          >
            <span className="mb-[-2px]">View Details</span>
          </HoverBorderGradient>
        </div>
      </div>
    </Link>
  );
};

const CategoryProductsPage = () => {
  const { category } = useParams();
  const pageRef = useRef(null);
  const headerRef = useRef(null);
  const gridRef = useRef(null);

  // Computed during render (not in an effect) so the product grid is in the server-rendered HTML
  const filteredProducts = useMemo(() => {
    // Decode the slug to get the display name
    const categoryName = decodeURIComponent(category).replace(/-/g, ' ');

    // Filter products whose derived category matches (case insensitive)
    return products.filter((p) => {
      const derivedArray = deriveCategory(p.title);
      return derivedArray.some(d => d.toLowerCase() === categoryName.toLowerCase());
    });
  }, [category]);

  // GSAP entrance animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        pageRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1 }
      );

      if (headerRef.current) {
        const revealEls = headerRef.current.querySelectorAll('.gsap-reveal');
        if (revealEls.length) {
          tl.fromTo(
            revealEls,
            { clipPath: 'inset(100% 0% 0% 0%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 0.9,
              stagger: 0.12,
              ease: 'power2.inOut',
            },
            0.2
          );
        }
      }

      const cards = gridRef.current?.children;
      if (cards?.length) {
        tl.fromTo(
          cards,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.07,
            ease: 'power2.out',
          },
          0.4
        );
      }
    });

    return () => ctx.revert();
  }, [filteredProducts]);

  const displayCategory = decodeURIComponent(category).replace(/-/g, ' ');

  // Links through to the product-type landing pages, so 'living room' also feeds 'side tables'
  const roomKey = Object.keys(ROOM_TYPES).find(
    (k) => k.toLowerCase() === displayCategory.toLowerCase()
  );
  const typeLinks = (ROOM_TYPES[roomKey] || [])
    .map((slug) => TYPE_PAGES.find((t) => t.slug === slug))
    .filter(Boolean);

  return (
    <div
      ref={pageRef}
      style={{ opacity: 0 }}
      className={`min-h-screen flex flex-col bg-white dark:bg-black`}
    >
      <div className='min-h-screen grid grid-rows-[1fr_auto]'>
        <Navbar arrow={false} home={false} />

        <div ref={headerRef} className='pt-28'>
          <div className='w-full text-center flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8'>
            <h1 className={`gsap-reveal text-2xl md:text-4xl font-medium pb-6 border-b uppercase w-full md:max-w-3xl tracking-widest text-gray-900 border-gray-200 dark:text-gray-200 dark:border-gray-800`}>
              {displayCategory}
            </h1>

            {typeLinks.length > 0 && (
              <nav
                aria-label='Shop by product type'
                className='gsap-reveal mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 max-w-3xl'
              >
                {typeLinks.map((t) => (
                  <Link
                    key={t.slug}
                    href={getTypePath(t)}
                    className='text-[10px] md:text-xs uppercase tracking-widest text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors'
                  >
                    {t.label}
                  </Link>
                ))}
              </nav>
            )}
          </div>

          <div className='flex justify-center items-center mt-12 w-full'>
            {filteredProducts.length > 0 ? (
              <main
                ref={gridRef}
                className='grid grid-cols-2 lg:grid-cols-4 2xl:grid-cols-5 w-full flex-grow'
              >
                {filteredProducts.map((product, index) => (
                  <ProductCardV2
                    product={product}
                    index={index}
                    key={index}
                  />
                ))}
              </main>
            ) : (
              <div className="flex-grow flex items-center justify-center py-20 text-gray-500 tracking-widest uppercase">
                No products found in this category
              </div>
            )}
          </div>
        </div>

        <Footer />
      </div>
    </div>
  );
};

export default CategoryProductsPage;
