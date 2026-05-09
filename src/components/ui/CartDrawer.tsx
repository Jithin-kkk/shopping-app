import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { RootState } from '../../store';
import { toggleCartDrawer, removeItem, updateQuantity } from '../../store/features/cartSlice';
import { formatCurrency } from '../../utils/formatCurrency';

export default function CartDrawer() {
  const dispatch = useDispatch();
  const { items, isDrawerOpen } = useSelector((state: RootState) => state.cart);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => dispatch(toggleCartDrawer(false))}
            className="fixed inset-0 z-[100] bg-[#020617]/80 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 z-[101] flex w-full flex-col border-l border-white/10 bg-[#020617]/95 shadow-2xl backdrop-blur-xl sm:max-w-md"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 p-6">
              <div className="flex items-center gap-3">
                <ShoppingBag className="h-5 w-5 text-violet-400" />
                <h2 className="text-lg font-semibold text-white">Your Cart</h2>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-xs font-medium text-white">
                  {items.length}
                </span>
              </div>
              <button
                onClick={() => dispatch(toggleCartDrawer(false))}
                className="rounded-full p-2 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white/5">
                    <ShoppingBag className="h-8 w-8 text-slate-500" />
                  </div>
                  <p className="text-lg font-medium text-white">Your cart is empty</p>
                  <p className="mt-2 text-sm text-slate-400">Looks like you haven't added anything yet.</p>
                  <button
                    onClick={() => dispatch(toggleCartDrawer(false))}
                    className="mt-8 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {items.map((item) => (
                    <motion.div layout key={item.id} className="flex gap-4">
                      <img src={item.image} alt={item.title} className="h-24 w-24 rounded-2xl object-cover border border-white/5" />
                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <div className="flex justify-between gap-2">
                            <h3 className="line-clamp-2 text-sm font-medium text-white">{item.title}</h3>
                            <button
                              onClick={() => dispatch(removeItem(item.id))}
                              className="text-slate-500 hover:text-rose-400 transition-colors"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                          <p className="mt-1 text-sm font-semibold text-violet-300">{formatCurrency(item.price)}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="flex items-center rounded-full border border-white/10 bg-white/5">
                            <button
                              onClick={() => dispatch(updateQuantity({ id: item.id, quantity: Math.max(1, item.quantity - 1) }))}
                              className="p-2 text-slate-300 hover:text-white"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-8 text-center text-sm font-medium text-white">{item.quantity}</span>
                            <button
                              onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}
                              className="p-2 text-slate-300 hover:text-white"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-white/10 bg-[#020617]/95 p-6">
                <div className="mb-6 space-y-3 text-sm">
                  <div className="flex justify-between text-slate-400">
                    <span>Subtotal</span>
                    <span className="text-white">{formatCurrency(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Shipping</span>
                    <span className="text-white">Calculated at checkout</span>
                  </div>
                </div>
                <Link
                  to="/cart"
                  onClick={() => dispatch(toggleCartDrawer(false))}
                  className="flex w-full items-center justify-center rounded-full bg-white px-6 py-4 text-sm font-semibold text-[#020617] transition-colors hover:bg-slate-200"
                >
                  View full cart
                </Link>
                <Link
                  to="/checkout"
                  onClick={() => dispatch(toggleCartDrawer(false))}
                  className="mt-3 flex w-full items-center justify-center rounded-full bg-violet-600 px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-violet-500"
                >
                  Checkout
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
