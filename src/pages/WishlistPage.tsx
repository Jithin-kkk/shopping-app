import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ShoppingBag, X } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import SectionHeader from '../components/ui/SectionHeader';
import { RootState } from '../store';
import { removeFromWishlist } from '../store/features/wishlistSlice';
import { addItem } from '../store/features/cartSlice';
import { formatCurrency } from '../utils/formatCurrency';

function WishlistPage() {
  const dispatch = useDispatch();
  const wishlistItems = useSelector((state: RootState) => state.wishlist.items);

  const handleMoveToCart = (item: any) => {
    dispatch(addItem({ ...item, quantity: 1 }));
    dispatch(removeFromWishlist(item.id));
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <SectionHeader title="Wishlist" subtitle="Keep your favorite premium finds saved and ready for your next checkout." badge="Saved Items" />
      
      <div className="mt-8">
        <AnimatePresence mode="popLayout">
          {wishlistItems.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center rounded-[32px] border border-white/5 bg-white/[0.02] p-16 text-center shadow-soft backdrop-blur-md"
            >
              <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-rose-500/10">
                <Heart className="h-10 w-10 text-rose-400" />
              </div>
              <p className="text-xl font-semibold text-white">Your wishlist is empty</p>
              <p className="mt-2 text-slate-400">Save items you love and they will appear here.</p>
              <Link to="/products" className="mt-8 inline-flex items-center justify-center rounded-full bg-white px-8 py-4 text-sm font-semibold text-[#020617] transition hover:bg-slate-200">
                Explore Products
              </Link>
            </motion.div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {wishlistItems.map((product) => (
                <motion.article 
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  whileHover={{ y: -8 }} 
                  key={product.id} 
                  className="group relative flex flex-col justify-between overflow-hidden rounded-[32px] border border-white/5 bg-white/[0.02] p-6 shadow-soft backdrop-blur-xs transition-colors hover:border-white/10"
                >
                  <button
                    onClick={() => dispatch(removeFromWishlist(product.id))}
                    className="absolute right-6 top-6 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-slate-300 backdrop-blur-md transition-colors hover:bg-rose-500/20 hover:text-rose-400"
                  >
                    <X className="h-4 w-4" />
                  </button>

                  <div className="flex gap-4">
                    <img src={product.image} alt={product.title} className="h-24 w-24 rounded-[20px] object-cover border border-white/5" />
                    <div className="flex flex-1 flex-col justify-center">
                      <p className="font-semibold text-white">{product.title}</p>
                      <p className="mt-1 text-sm font-medium text-violet-300">{formatCurrency(product.price)}</p>
                    </div>
                  </div>
                  
                  <div className="mt-6 flex items-center justify-between gap-4">
                    <Link
                      to={`/product/${product.id}`}
                      className="flex-1 rounded-full border border-white/10 bg-transparent px-4 py-3 text-center text-sm font-medium text-white transition hover:bg-white/5"
                    >
                      View Details
                    </Link>
                    <button 
                      onClick={() => handleMoveToCart(product)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-full bg-white px-4 py-3 text-sm font-semibold text-[#020617] transition hover:bg-slate-200 active:scale-95"
                    >
                      <ShoppingBag className="h-4 w-4" />
                      Add to Cart
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default WishlistPage;
