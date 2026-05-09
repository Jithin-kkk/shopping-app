import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { RootState } from '../store';
import { removeItem, updateQuantity, clearCart } from '../store/features/cartSlice';
import SectionHeader from '../components/ui/SectionHeader';
import { formatCurrency } from '../utils/formatCurrency';

function CartPage() {
  const dispatch = useDispatch();
  const cart = useSelector((state: RootState) => state.cart.items);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const gst = subtotal * 0.18; // 18% GST
  const total = subtotal + gst;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <SectionHeader title="Shopping Cart" subtitle="Review items, adjust quantities, and checkout with confidence." badge="Checkout" />
      
      <div className="mt-8 grid gap-10 lg:grid-cols-[1.4fr_0.8fr]">
        <div className="space-y-6">
          <AnimatePresence mode="popLayout">
            {cart.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center rounded-[32px] border border-white/5 bg-white/[0.02] p-16 text-center shadow-soft backdrop-blur-md"
              >
                <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-white/5">
                  <ShoppingBag className="h-10 w-10 text-slate-500" />
                </div>
                <p className="text-xl font-semibold text-white">Your cart is empty.</p>
                <p className="mt-2 text-slate-400">Discover our premium collection to get started.</p>
                <Link to="/products" className="mt-8 inline-flex items-center justify-center rounded-full bg-white px-8 py-4 text-sm font-semibold text-[#020617] transition hover:bg-slate-200">
                  Explore Products
                </Link>
              </motion.div>
            ) : (
              cart.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
                  className="group relative flex gap-6 rounded-[32px] border border-white/5 bg-white/[0.02] p-6 shadow-soft backdrop-blur-md transition-colors hover:border-white/10 hover:bg-white/[0.04]"
                >
                  <img src={item.image} alt={item.title} className="h-32 w-32 rounded-[24px] object-cover border border-white/5" />
                  <div className="flex flex-1 flex-col justify-between py-2">
                    <div className="flex justify-between gap-4">
                      <div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">{item.category}</span>
                        <h3 className="mt-1 text-xl font-semibold text-white">{item.title}</h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => dispatch(removeItem(item.id))}
                        className="flex h-8 w-8 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-rose-500/10 hover:text-rose-400"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center rounded-full border border-white/10 bg-white/5 p-1">
                        <button
                          type="button"
                          onClick={() => dispatch(updateQuantity({ id: item.id, quantity: Math.max(1, item.quantity - 1) }))}
                          className="flex h-8 w-8 items-center justify-center rounded-full text-slate-300 hover:bg-white/10 hover:text-white"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-10 text-center font-medium text-white">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}
                          className="flex h-8 w-8 items-center justify-center rounded-full text-slate-300 hover:bg-white/10 hover:text-white"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                      
                      <p className="text-xl font-semibold text-violet-300">{formatCurrency(item.price * item.quantity)}</p>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>

        {cart.length > 0 && (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="sticky top-32 h-fit rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-soft backdrop-blur-md"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">Order Summary</p>
            
            <div className="mt-8 space-y-4">
              <div className="flex items-center justify-between text-slate-300">
                <span>Subtotal ({cart.length} items)</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between text-slate-300">
                <span>GST (18%)</span>
                <span>{formatCurrency(gst)}</span>
              </div>
              <div className="flex items-center justify-between text-slate-300">
                <span>Shipping</span>
                <span className="text-emerald-400">Complimentary</span>
              </div>
              
              <div className="my-6 h-px w-full bg-white/10" />
              
              <div className="flex items-end justify-between">
                <span className="text-lg font-semibold text-white">Total</span>
                <div className="text-right">
                  <span className="text-3xl font-bold text-white">{formatCurrency(total)}</span>
                  <p className="text-xs text-slate-500">Includes all applicable taxes</p>
                </div>
              </div>
            </div>

            <Link 
              to="/checkout" 
              className="mt-10 flex w-full items-center justify-center rounded-full bg-violet-600 px-6 py-4 font-semibold text-white transition hover:bg-violet-500 hover:shadow-[0_0_20px_rgba(139,92,246,0.3)]"
            >
              Secure Checkout
            </Link>
            
            <button
              type="button"
              onClick={() => dispatch(clearCart())}
              className="mt-4 flex w-full items-center justify-center rounded-full border border-white/10 bg-transparent px-6 py-4 font-semibold text-slate-400 transition hover:bg-white/5 hover:text-white"
            >
              Clear Cart
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default CartPage;
