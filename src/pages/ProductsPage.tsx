import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../components/ui/SectionHeader';
import ProductCard from '../components/ui/ProductCard';
import { vaultProducts } from '../utils/data';

const sortOptions = ['Latest', 'Price: Low to High', 'Price: High to Low', 'Best Rating'];

function ProductsPage() {
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState(sortOptions[0]);
  const [category, setCategory] = useState('All');

  const filteredProducts = useMemo(() => {
    let products = vaultProducts;
    if (search) {
      products = products.filter((item) => item.title.toLowerCase().includes(search.toLowerCase()));
    }
    if (category !== 'All') {
      products = products.filter((item) => item.category === category);
    }
    if (sort === 'Price: Low to High') products = products.slice().sort((a, b) => a.price - b.price);
    if (sort === 'Price: High to Low') products = products.slice().sort((a, b) => b.price - a.price);
    if (sort === 'Best Rating') products = products.slice().sort((a, b) => b.rating - a.rating);
    return products;
  }, [search, sort, category]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <SectionHeader title="Explore the collection" subtitle="Search, filter and sort premium products with ease." badge="Shop" />
      <div className="mb-10 grid gap-4 md:grid-cols-[1fr_280px]">
        <div className="rounded-[32px] border border-white/10 bg-white/5 p-5 shadow-soft backdrop-blur-xs">
          <div className="flex items-center gap-3 rounded-3xl border border-white/10 bg-slate-950/90 p-4">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search luxury products"
              className="w-full bg-transparent outline-none text-white placeholder:text-slate-500"
            />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-3xl border border-white/10 bg-slate-950/90 px-4 py-4 text-sm text-white outline-none">
            {sortOptions.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="rounded-3xl border border-white/10 bg-slate-950/90 px-4 py-4 text-sm text-white outline-none">
            {['All', 'Wearables', 'Audio', 'Travel', 'Home'].map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filteredProducts.map((product) => (
          <motion.div key={product.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <ProductCard product={product} />
          </motion.div>
        ))}
      </div>
      {filteredProducts.length === 0 ? <p className="mt-10 text-center text-slate-400">No products match your search. Try another filter.</p> : null}
    </div>
  );
}

export default ProductsPage;
