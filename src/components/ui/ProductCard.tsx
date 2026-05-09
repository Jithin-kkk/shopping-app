import { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Star, ShoppingBag, Heart, Eye } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import type { Product } from '../../types';
import MagneticButton from './MagneticButton';
import QuickViewModal from './QuickViewModal';
import { addItem } from '../../store/features/cartSlice';
import { toggleWishlist } from '../../store/features/wishlistSlice';
import { RootState } from '../../store';
import { formatCurrency } from '../../utils/formatCurrency';

function ProductCard({ product }: { product: Product }) {
  const dispatch = useDispatch();
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const wishlistItems = useSelector((state: RootState) => state.wishlist.items);
  
  const isWishlisted = wishlistItems.some((item) => item.id === product.id);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['7.5deg', '-7.5deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-7.5deg', '7.5deg']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(addItem({ ...product, quantity: 1 }));
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(toggleWishlist(product));
  };

  return (
    <>
      <motion.article
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="group relative flex h-full flex-col overflow-hidden rounded-[32px] border border-white/5 bg-white/[0.02] p-5 shadow-soft backdrop-blur-md transition-colors hover:border-white/10 hover:bg-white/[0.04]"
      >
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-violet-500/5 via-transparent to-sky-500/5 opacity-0 transition-opacity group-hover:opacity-100" />
        
        <div 
          className="relative overflow-hidden rounded-[24px] cursor-pointer"
          style={{ transform: 'translateZ(50px)' }}
          onClick={() => setIsQuickViewOpen(true)}
          data-cursor="text"
          data-cursor-text="View"
        >
          <div className="absolute inset-x-0 top-4 z-10 flex justify-between px-4">
            {product.badge ? (
              <span className="rounded-full border border-violet-500/20 bg-violet-500/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-violet-200 backdrop-blur-md">
                {product.badge}
              </span>
            ) : null}
            {product.discount ? (
              <span className="rounded-full border border-sky-500/20 bg-sky-500/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-sky-200 backdrop-blur-md">
                -{product.discount}%
              </span>
            ) : null}
          </div>
          
          <div className="absolute inset-0 z-10 bg-[#020617]/20 opacity-0 transition-opacity group-hover:opacity-100" />
          
          <div className="absolute inset-0 z-20 flex items-center justify-center gap-3 opacity-0 transition-all duration-300 group-hover:opacity-100">
            <MagneticButton>
              <button 
                onClick={handleAddToCart}
                className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-slate-950 shadow-glow transition-transform hover:scale-110 active:scale-95"
              >
                <ShoppingBag className="h-5 w-5" />
              </button>
            </MagneticButton>
            <MagneticButton>
              <button 
                onClick={handleToggleWishlist}
                className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition-transform hover:scale-110 hover:bg-white/20 active:scale-95"
              >
                <Heart className={`h-5 w-5 transition-colors ${isWishlisted ? 'fill-rose-500 text-rose-500' : 'text-white'}`} />
              </button>
            </MagneticButton>
            <MagneticButton>
              <button 
                onClick={(e) => { e.stopPropagation(); setIsQuickViewOpen(true); }}
                className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition-transform hover:scale-110 hover:bg-white/20 active:scale-95"
              >
                <Eye className="h-5 w-5" />
              </button>
            </MagneticButton>
          </div>

          <motion.img 
            src={product.image} 
            alt={product.title} 
            className="h-[280px] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110" 
          />
        </div>

        <div className="mt-6 flex flex-1 flex-col space-y-4" style={{ transform: 'translateZ(30px)' }}>
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs uppercase tracking-[0.2em] text-slate-400">{product.category}</span>
            <div className="flex items-center gap-1 text-amber-400">
              <Star className="h-4 w-4 fill-amber-400" /> 
              <span className="text-sm font-medium">{product.rating}</span>
            </div>
          </div>
          
          <div className="flex-1">
            <Link to={`/product/${product.id}`} className="group/link">
              <h3 className="text-xl font-semibold text-white transition-colors group-hover/link:text-violet-400">
                {product.title}
              </h3>
            </Link>
            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-400">
              {product.description}
            </p>
          </div>
          
          <div className="flex items-end justify-between pt-4">
            <div className="space-y-1">
              <p className="text-sm text-slate-500">Price</p>
              <p className="text-2xl font-semibold tracking-tight text-white">{formatCurrency(product.price)}</p>
            </div>
          </div>
        </div>
      </motion.article>

      <QuickViewModal 
        product={product} 
        isOpen={isQuickViewOpen} 
        onClose={() => setIsQuickViewOpen(false)} 
      />
    </>
  );
}

export default ProductCard;
