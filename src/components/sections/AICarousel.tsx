import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, FreeMode } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/free-mode';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { trendingProducts } from '../../utils/data';
import ProductCard from '../ui/ProductCard';

export default function AICarousel() {
  return (
    <section className="relative w-full overflow-hidden py-24">
      {/* Decorative Glow */}
      <div className="absolute left-1/2 top-1/2 -z-10 h-[300px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/20 blur-[120px]" />

      <div className="mx-auto mb-12 flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-violet-400" />
            <span className="text-sm uppercase tracking-[0.2em] text-violet-400">AI Powered</span>
          </div>
          <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">Curated for You</h2>
        </div>
      </div>

      <div className="pl-4 sm:pl-6 lg:pl-8">
        <Swiper
          modules={[Autoplay, FreeMode]}
          spaceBetween={24}
          slidesPerView="auto"
          freeMode={true}
          speed={3000}
          autoplay={{
            delay: 0,
            disableOnInteraction: true,
            pauseOnMouseEnter: true,
          }}
          className="!overflow-visible"
        >
          {trendingProducts.map((product, index) => (
            <SwiperSlide key={product.id} className="!w-[320px] sm:!w-[380px]">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <ProductCard product={product} />
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
