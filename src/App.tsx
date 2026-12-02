/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TrustBar } from './components/TrustBar';
import { ProductsSection } from './components/ProductsSection';
import { TechExcellenceSection } from './components/TechExcellenceSection';
import { ProcessSection } from './components/ProcessSection';
import { GallerySection } from './components/GallerySection';
import { QuoteFormSection } from './components/QuoteFormSection';
import { Footer } from './components/Footer';
import { MobileActionBar } from './components/MobileActionBar';
import { QuoteCategory } from './data/beoplastData';

export default function App() {
  const [selectedCategories, setSelectedCategories] = useState<QuoteCategory[]>([]);

  const scrollToQuote = useCallback(() => {
    const el = document.getElementById('ponuda');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectProductCategory = useCallback(
    (category: QuoteCategory) => {
      setSelectedCategories((prev) =>
        prev.includes(category) ? prev : [...prev, category]
      );
      scrollToQuote();
    },
    [scrollToQuote]
  );

  const handleToggleCategory = useCallback((category: QuoteCategory) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((item) => item !== category)
        : [...prev, category]
    );
  }, []);

  const handleResetCategories = useCallback(() => {
    setSelectedCategories([]);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0D1117]">
      <Header onOpenQuote={scrollToQuote} />

      <main className="flex-1">
        <Hero onOpenQuote={scrollToQuote} />
        <TrustBar />
        <ProductsSection onSelectProductCategory={handleSelectProductCategory} />
        <TechExcellenceSection />
        <ProcessSection />
        <GallerySection />
        <QuoteFormSection
          selectedCategories={selectedCategories}
          onToggleCategory={handleToggleCategory}
          onResetCategories={handleResetCategories}
        />
      </main>

      <Footer onSelectProductCategory={handleSelectProductCategory} />
      <MobileActionBar onOpenQuote={scrollToQuote} />
    </div>
  );
}
