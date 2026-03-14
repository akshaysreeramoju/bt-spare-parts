'use client';

import Image from 'next/image';
import { Inter } from 'next/font/google';
import ProductScroller from '../components/ProductScroller';
import { ShoppingBag, Search, Filter, ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const inter = Inter({ subsets: ['latin'] });

const categories = [
  {
    id: 1,
    name: "Engine Components",
    count: "1,240 Products",
    image: "/images/categories/category_engine.png",
    color: "bg-blue-50"
  },
  {
    id: 2,
    name: "Suspension & Steering",
    count: "850 Products",
    image: "/images/categories/category_suspension.png",
    color: "bg-red-50"
  },
  {
    id: 3,
    name: "Braking System",
    count: "620 Products",
    image: "/images/categories/category_braking.png", // Use placeholder if not found
    color: "bg-amber-50"
  },
  {
    id: 4,
    name: "Electrical Parts",
    count: "430 Products",
    image: "/images/categories/category_electrical.png", // Use placeholder if not found
    color: "bg-emerald-50"
  }
];

const trendingSpares = [
  {
    id: 1,
    name: "Brake Pad",
    price: "31.32",
    image: "/images/products/brake_pad_red.png",
    rating: 4.5
  },
  {
    id: 2,
    name: "Coilover",
    price: "330.50",
    image: "/images/products/coilover_red.png",
    rating: 5
  },
  {
    id: 3,
    name: "Automotive Engine",
    price: "330.50",
    image: "/images/products/automotive_engine.png",
    rating: 5
  },
  {
    id: 4,
    name: "Nissan Brake Caliper",
    price: "330.50",
    image: "/images/products/brake_caliper_nissan.png",
    rating: 5
  }
];

export default function SparePartsPage() {
  return (
    <main className={`min-h-screen bg-white ${inter.className}`}>
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-[#f8f9fa]">
        <div className="max-w-[1440px] mx-auto px-[clamp(24px,6vw,100px)]">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="max-w-2xl">
              <h1 className="text-[clamp(48px,6vw,72px)] font-bold text-[#141423] leading-[1.1] mb-8">
                Premium Spare <span className="text-gray-400">Parts</span> for Your Ride
              </h1>
              <div className="relative max-w-md">
                <input 
                  type="text" 
                  placeholder="Search for parts..."
                  className="w-full h-16 pl-14 pr-6 rounded-2xl bg-white border border-gray-200 outline-none focus:border-[#141423] transition-all"
                />
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" size={24} />
              </div>
            </div>
            <div className="relative w-full md:w-1/2 aspect-video rounded-[40px] overflow-hidden shadow-2xl">
               <div className="absolute inset-0 bg-gradient-to-tr from-[#141423] to-transparent opacity-20"></div>
               {/* Replace with a representative image if available */}
               <div className="w-full h-full bg-white flex items-center justify-center p-12">
                  <Image 
                    src="/images/products/automotive_engine.png"
                    alt="Hero Spark"
                    width={500}
                    height={500}
                    className="object-contain"
                  />
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-[clamp(24px,6vw,100px)]">
          <div className="flex items-center justify-between mb-16">
            <h2 className="text-4xl font-bold text-[#141423]">Shop by Category</h2>
            <div className="flex gap-4">
               <button className="flex items-center gap-2 text-gray-500 font-medium hover:text-[#141423]">
                 <Filter size={20} /> Filter
               </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {categories.map((cat) => (
              <div key={cat.id} className="group cursor-pointer">
                <div className={`${cat.color} rounded-[40px] p-8 aspect-[4/5] flex flex-col justify-between transition-all duration-500 group-hover:shadow-2xl group-hover:-translate-y-2`}>
                   <div>
                     <h3 className="text-2xl font-bold text-[#141423] mb-2">{cat.name}</h3>
                     <p className="text-gray-500 font-medium">{cat.count}</p>
                   </div>
                   <div className="relative h-48 w-full">
                     <Image 
                       src={cat.image}
                       alt={cat.name}
                       fill
                       className="object-contain transition-transform duration-700 group-hover:scale-110"
                       onError={(e) => {
                         // Fallback for missing images due to quota
                         (e.target as any).src = "https://placehold.co/400x400/f8f9fa/141423?text=" + cat.name;
                       }}
                     />
                   </div>
                   <div className="flex justify-end">
                     <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm group-hover:bg-[#141423] group-hover:text-white transition-all">
                        <ArrowRight size={20} />
                     </div>
                   </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Spares Section */}
      <div className="bg-white">
        <ProductScroller 
          title="Trending Spares"
          viewAllLink="/spare-parts"
          viewAllText="View All Spares"
          products={trendingSpares}
        />
      </div>

      {/* Footer CTA */}
      <section className="py-24 bg-[#141423] text-white overflow-hidden relative">
        <div className="max-w-[1440px] mx-auto px-[clamp(24px,6vw,100px)] relative z-10 text-center">
           <h2 className="text-[clamp(40px,5vw,64px)] font-bold mb-8 leading-tight">
             Can't find what you're looking for?
           </h2>
           <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
             Contact our specialists for custom parts sourcing and technical support.
           </p>
           <button className="px-12 py-6 bg-white text-[#141423] rounded-full font-bold text-lg hover:bg-gray-100 transition-all">
             Contact Support
           </button>
        </div>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white opacity-5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
      </section>
      <Footer />
    </main>
  );
}
