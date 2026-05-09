import { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, Heart, ShieldCheck, ShoppingBag, Star } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { vaultProducts } from '../utils/data';
import SectionHeader from '../components/ui/SectionHeader';
import { addItem } from '../store/features/cartSlice';
import { toggleWishlist } from '../store/features/wishlistSlice';
import { formatCurrency } from '../utils/formatCurrency';
import { RootState } from '../store';

function ProductDetailsPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const product = useMemo(() => vaultProducts.find((item) => item.id === id), [id]);
  const wishlistItems = useSelector((state: RootState) => state.wishlist.items);
  const isWishlisted = product ? wishlistItems.some((item) => item.id === product.id) : false;

  if (!product) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center text-slate-300">
        <p className="text-xl font-semibold text-white">Product not found.</p>
        <Link to="/products" className="mt-6 inline-flex rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm text-white transition hover:bg-white/10">
          Back to shop
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    dispatch(addItem({ ...product, quantity: 1 }));
  };

  const handleToggleWishlist = () => {
    dispatch(toggleWishlist(product));
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <SectionHeader title={product.title} subtitle={product.description} badge={product.category} />
      <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-start mt-8">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="rounded-[36px] border border-white/10 bg-white/5 p-6 shadow-soft backdrop-blur-xs">
          <img src={product.image} alt={product.title} className="h-[520px] w-full rounded-[32px] object-cover border border-white/5" />
        </motion.div>
        
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6 rounded-[36px] border border-white/10 bg-white/5 p-8 shadow-soft backdrop-blur-xs">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-4xl font-semibold text-violet-300">{formatCurrency(product.price)}</p>
              <p className="mt-2 text-sm text-slate-400">Secure checkout with Stripe / Razorpay UI flows.</p>
            </div>
            <div className="flex items-center gap-2 rounded-full bg-slate-950/80 px-4 py-2 text-slate-300 border border-white/5">
              <Star className="h-4 w-4 text-amber-300 fill-amber-300" /> {product.rating}
            </div>
          </div>
          
          <div className="space-y-4 text-slate-300">
            <p className="leading-relaxed text-lg font-light">{product.description}</p>
            <div className="grid gap-3 sm:grid-cols-2 mt-4">
              <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5">
                <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Delivery</p>
                <p className="mt-2 text-sm font-medium text-white">Fast shipping in 2-3 days.</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5">
                <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Returns</p>
                <p className="mt-2 text-sm font-medium text-white">Simple, premium order protection.</p>
              </div>
            </div>
          </div>
          
          <div className="grid gap-4 sm:grid-cols-2 mt-8">
            <button 
              onClick={handleAddToCart}
              className="flex items-center justify-center gap-2 rounded-[24px] bg-white px-6 py-4 text-sm font-semibold text-[#020617] transition hover:bg-slate-200 active:scale-95"
            >
              <ShoppingBag className="h-4 w-4" />
              Add to cart
            </button>
            <button 
              onClick={handleToggleWishlist}
              className="flex items-center justify-center gap-2 rounded-[24px] border border-white/10 bg-white/5 px-6 py-4 text-sm font-semibold text-white transition hover:bg-white/10 active:scale-95"
            >
              <Heart className={`h-4 w-4 transition-colors ${isWishlisted ? 'fill-rose-500 text-rose-500' : ''}`} />
              {isWishlisted ? 'Saved to wishlist' : 'Add to wishlist'}
            </button>
          </div>
          
          <div className="grid gap-3 rounded-[28px] border border-white/10 bg-slate-950/80 p-5 mt-6">
            <div className="flex items-center gap-3 text-slate-300">
              <ShieldCheck className="h-5 w-5 text-emerald-400" />
              <p className="text-sm">Secure payments with integrated Stripe and Razorpay UI support.</p>
            </div>
          </div>
          
          <div className="mt-8 pt-6 border-t border-white/10">
            <Link to="/products" className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition-colors hover:text-white">
              <ChevronLeft className="h-4 w-4" /> Back to products
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default ProductDetailsPage;
