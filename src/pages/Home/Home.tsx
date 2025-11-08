import { FC } from 'react';
import { Footer } from '../../components/Footer';
import { CallToAction } from '../../components/CallToAction';
import { Categories } from '../../components/Categories';
import { Testimonials } from '../../components/Testimonials';
import { FeaturedProducts } from '../../components/FeaturedProducts';
import { Hero } from '../../components/Hero';
import { Header } from '../../components/Header';

export const Home: FC = () => {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-background-light font-display text-gray-800 dark:bg-background-dark dark:text-gray-200">
      <Header />
      <main className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <Hero />
        <FeaturedProducts />
        <Categories />
        <Testimonials />
        <CallToAction />
      </main>
      <Footer />
    </div>
  );
};