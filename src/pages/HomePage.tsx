import { motion } from 'framer-motion';
import HeroSection from '../components/sections/HeroSection';
import Marquee from '../components/sections/Marquee';
import AICarousel from '../components/sections/AICarousel';
import SectionHeader from '../components/ui/SectionHeader';
import CategoryCard from '../components/ui/CategoryCard';
import ProductCard from '../components/ui/ProductCard';
import { categories, trendingProducts, testimonials } from '../utils/data';

function HomePage() {
  return (
    <div className="-mt-20"> {/* Offset the padding from App.tsx for full bleed Hero */}
      <HeroSection />
      
      <Marquee />

      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <section id="categories">
          <SectionHeader 
            title="Shop by category" 
            subtitle="Curated storefront experiences for every lifestyle." 
            badge="Collections" 
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category, i) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <CategoryCard category={category} />
              </motion.div>
            ))}
          </div>
        </section>
      </div>

      <AICarousel />

      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <section id="trending">
          <SectionHeader 
            title="New Arrivals" 
            subtitle="The latest pieces chosen by our luxury-conscious community." 
            badge="Just Dropped" 
          />
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {trendingProducts.slice(0, 6).map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </section>

        <section className="mt-32">
          <SectionHeader 
            title="The Experience" 
            subtitle="Testimonials that reflect the quality of our service." 
            badge="Reviews" 
          />
          <div className="grid gap-6 lg:grid-cols-3">
            {testimonials.map((testimony, i) => (
              <motion.div
                key={testimony.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="rounded-[32px] border border-white/5 bg-white/[0.02] p-8 shadow-soft backdrop-blur-md transition-colors hover:border-white/10"
              >
                <p className="text-lg leading-relaxed text-slate-300">"{testimony.message}"</p>
                <div className="mt-8 flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-violet-500/20 to-sky-500/20 flex items-center justify-center font-bold text-white">
                    {testimony.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-white">{testimony.name}</p>
                    <p className="text-sm text-slate-400">{testimony.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default HomePage;
