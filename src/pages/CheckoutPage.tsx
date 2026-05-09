import { useState } from 'react';
import { motion } from 'framer-motion';
import { useSelector } from 'react-redux';
import SectionHeader from '../components/ui/SectionHeader';
import { RootState } from '../store';
import { formatCurrency } from '../utils/formatCurrency';

function CheckoutPage() {
  const [payment, setPayment] = useState('stripe');
  
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const gst = subtotal * 0.18;
  const total = subtotal + gst;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <SectionHeader title="Checkout" subtitle="Secure payment and order tracking for your premium purchase." badge="Payment" />
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] mt-8">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-[36px] border border-white/10 bg-white/5 p-8 shadow-soft backdrop-blur-xs">
          <h3 className="text-lg font-semibold text-white">Shipping details</h3>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <input placeholder="Full name" className="rounded-3xl border border-white/10 bg-slate-950/90 px-4 py-4 text-white outline-none focus:border-violet-500/50 transition-colors" />
            <input placeholder="Email address" className="rounded-3xl border border-white/10 bg-slate-950/90 px-4 py-4 text-white outline-none focus:border-violet-500/50 transition-colors" />
            <input placeholder="Street address" className="rounded-3xl border border-white/10 bg-slate-950/90 px-4 py-4 text-white outline-none focus:border-violet-500/50 transition-colors" />
            <input placeholder="City, State" className="rounded-3xl border border-white/10 bg-slate-950/90 px-4 py-4 text-white outline-none focus:border-violet-500/50 transition-colors" />
          </div>
          <div className="mt-10 rounded-[32px] border border-white/10 bg-slate-950/80 p-6">
            <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Payment method</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                { id: 'stripe', label: 'Stripe' },
                { id: 'razorpay', label: 'Razorpay' }
              ].map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setPayment(option.id)}
                  className={`rounded-3xl border px-5 py-4 text-left text-sm transition ${payment === option.id ? 'border-violet-400 bg-violet-500/10 text-white' : 'border-white/10 bg-slate-950/90 text-slate-300'}`}
                >
                  <p className="font-semibold">{option.label}</p>
                  <p className="mt-1 text-xs text-slate-400">Secure payment UX with branding-aware checkout.</p>
                </button>
              ))}
            </div>
          </div>
          <div className="mt-8 flex items-center gap-4 text-sm text-slate-300">
            <div className="rounded-3xl bg-white/5 p-4 text-violet-300">✓</div>
            <p>Secure payments, intelligent order tracking, and seamless confirmation pages.</p>
          </div>
        </motion.div>
        
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="h-fit rounded-[36px] border border-white/10 bg-white/5 p-8 shadow-soft backdrop-blur-xs">
          <h3 className="text-lg font-semibold text-white">Order summary</h3>
          <div className="mt-6 space-y-4 text-slate-300">
            <div className="rounded-3xl border border-white/10 bg-slate-950/90 p-4">
              <div className="flex items-center justify-between text-sm text-slate-400">
                <span>Items</span>
                <span className="font-medium text-white">{totalItems}</span>
              </div>
              <div className="mt-3 text-sm text-slate-400">Total products in cart and delivery options are displayed here.</div>
            </div>
            
            <div className="space-y-3 rounded-3xl border border-white/10 bg-slate-950/90 p-5">
              <div className="flex items-center justify-between text-sm text-slate-400">
                <span>Subtotal</span>
                <span className="text-white font-medium">{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between text-sm text-slate-400">
                <span>Estimated GST (18%)</span>
                <span className="text-white font-medium">{formatCurrency(gst)}</span>
              </div>
              <div className="flex items-center justify-between text-sm text-slate-400">
                <span>Shipping</span>
                <span className="text-emerald-400 font-medium">Free</span>
              </div>
              
              <div className="my-4 h-px w-full bg-white/10" />
              
              <div className="flex items-center justify-between text-base font-semibold text-white">
                <span>Total</span>
                <span className="text-2xl text-violet-300">{formatCurrency(total)}</span>
              </div>
            </div>
          </div>
          
          <button type="button" className="mt-6 inline-flex w-full justify-center rounded-3xl bg-violet-500 px-6 py-4 text-sm font-semibold text-white transition hover:bg-violet-400 active:scale-95">
            Confirm payment • {formatCurrency(total)}
          </button>
        </motion.div>
      </div>
    </div>
  );
}

export default CheckoutPage;
