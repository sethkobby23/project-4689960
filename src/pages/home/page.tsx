import { useState, useEffect } from 'react';
import Hero from './components/Hero';
import FeaturedCollections from './components/FeaturedCollections';
import ShopByCategory from './components/ShopByCategory';
import TrustedBenefits from './components/TrustedBenefits';
import NewArrivals from './components/NewArrivals';
import BundlesDeals from './components/BundlesDeals';
import FAQ from './components/FAQ';
import CustomerReviews from './components/CustomerReviews';
import AboutContact from './components/AboutContact';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navbar isScrolled={isScrolled} />
      <Hero />
      <FeaturedCollections />
      <ShopByCategory />
      <TrustedBenefits />
      <NewArrivals />
      <BundlesDeals />
      <FAQ />
      <CustomerReviews />
      <AboutContact />
      <Footer />
    </div>
  );
}
