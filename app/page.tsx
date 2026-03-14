import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryCards from './components/CategoryCards';
import QualityBanner from './components/QualityBanner';
import FeaturedProduct from './components/FeaturedProduct';
import NewArrivalsBanner from './components/NewArrivalsBanner';
import ProductScroller from './components/ProductScroller';
import Footer from './components/Footer';

const TRENDING_SPARES = [
  {
    id: 1,
    name: 'High Performance Brake Pad',
    price: '31.32',
    image: '/images/products/brake_pad_red.png',
    rating: 5,
  },
  {
    id: 2,
    name: 'Pro Series Coilover',
    price: '330.50',
    image: '/images/products/coilover_red.png',
    rating: 5,
  },
  {
    id: 3,
    name: 'Automotive V8 Engine Block',
    price: '330.50',
    image: '/images/products/automotive_engine.png',
    rating: 5,
  },
  {
    id: 4,
    name: 'Nissan Spec Brake Caliper',
    price: '215.00',
    image: '/images/products/brake_caliper_nissan.png',
    rating: 5,
  }
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white flex flex-col pt-[84px]">
      <Navbar />
      <Hero />
      <div className="flex flex-col gap-[80px] pt-16 pb-24">
        <CategoryCards />
        <QualityBanner />
        
        {/* New Arrivals Section */}
        <div className="flex flex-col gap-[130px]">
          <NewArrivalsBanner />
          <ProductScroller 
            title="Trending Spares"
            viewAllLink="/spare-parts"
            viewAllText="View All Spares"
            products={TRENDING_SPARES}
          />
        </div>

        <FeaturedProduct />
      </div>
      <Footer />
    </main>
  );
}

