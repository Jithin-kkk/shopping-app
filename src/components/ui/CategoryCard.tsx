import { motion } from 'framer-motion';
import { type Category } from '../../types';
import { ArrowRight } from 'lucide-react';

function CategoryCard({ category }: { category: Category }) {
  return (
    <motion.article
      whileHover={{ y: -8 }}
      className="group overflow-hidden rounded-[30px] border border-white/10 bg-white/5 p-6 shadow-soft backdrop-blur-xs"
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-violet-500/10 text-violet-200">
        <span className="text-lg">{category.icon}</span>
      </div>
      <div className="mt-6 space-y-3">
        <h3 className="text-xl font-semibold text-white">{category.title}</h3>
        <p className="text-sm leading-6 text-slate-400">{category.subtitle}</p>
        <div className="flex items-center gap-2 text-sm font-medium text-slate-200">
          <span>Explore</span>
          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
        </div>
      </div>
    </motion.article>
  );
}

export default CategoryCard;
