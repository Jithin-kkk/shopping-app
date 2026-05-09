import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Heart, Star } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { Product } from '../../types';
import { addItem } from '../../store/features/cartSlice';
import { toggleWishlist } from '../../store/features/wishlistSlice';
import { formatCurrency } from '../../utils/formatCurrency';
import { RootState } from '../../store';

interface QuickViewModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function QuickViewModal({ product, isOpen, onClose }: QuickViewModalProps) {
  const dispatch = useDispatch();
  const wishlistItems = useSelector((state: RootState) => state.wishlist.items);
  const isWishlisted = product ? wishlistItems.some((item) => item.id === product.id) : false;

  const handleAddToCart = () => {
    if (product) {
      dispatch(addItem({ ...product, quantity: 1 }));
      onClose();
    }
  };

  const handleToggleWishlist = () => {
    if (product) {
      dispatch(toggleWishlist(product));
    }
  };

  if (!product) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[110] bg-[#020617]/90 backdrop-blur-md"
          />
          <div className="fixed inset-0 z-[111] flex items-center justify-center overflow-y-auto p-4 sm:p-6 lg:p-8 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-[32px] border border-white/10 bg-[#020617] shadow-2xl md:flex-row pointer-events-auto"
            >
              <button
                onClick={onClose}
                className="absolute right-4 top-4 z-10 rounded-full bg-white/10 p-2 text-white backdrop-blur-md transition-colors hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="h-64 w-full md:h-auto md:w-1/2">
                <img src={product.image} alt={product.title} className="h-full w-full object-cover" />
              </div>

              <div className="flex flex-col p-8 md:w-1/2">
                <div className="flex items-center gap-3 mb-2">
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium uppercase tracking-wider text-slate-300">
                    {product.category}
                  </span>
                  <div className="flex items-center gap-1 text-amber-400">
                    <Star className="h-4 w-4 fill-amber-400" />
                    <span className="text-sm font-medium">{product.rating}</span>
                  </div>
                </div>

                <h2 className="text-3xl font-bold text-white">{product.title}</h2>
                <p className="mt-4 text-2xl font-light text-violet-300">{formatCurrency(product.price)}</p>
                
                <p className="mt-6 flex-1 text-base leading-relaxed text-slate-300">
                  {product.description}
                </p>

                <div className="mt-8 flex gap-4">
                  <button
                    onClick={handleAddToCart}
                    className="flex flex-1 items-center justify-center gap-2 rounded-full bg-white px-6 py-4 text-sm font-semibold text-[#020617] transition-all hover:bg-slate-200 active:scale-95"
                  >
                    <ShoppingBag className="h-5 w-5" />
                    Add to Cart
                  </button>
                  <button
                    onClick={handleToggleWishlist}
                    className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-all hover:bg-white/10 active:scale-95"
                  >
                    <Heart className={`h-5 w-5 transition-colors ${isWishlisted ? 'fill-rose-500 text-rose-500' : 'text-white'}`} />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
