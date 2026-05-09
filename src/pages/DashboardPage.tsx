import { motion } from 'framer-motion';
import SectionHeader from '../components/ui/SectionHeader';

function DashboardPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <SectionHeader title="Your profile dashboard" subtitle="A centralized home for your orders, wishlist and account activity." badge="Dashboard" />
      <div className="grid gap-8 lg:grid-cols-[1.3fr_0.9fr]">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 rounded-[36px] border border-white/10 bg-white/5 p-8 shadow-soft backdrop-blur-xs">
          <div className="flex flex-col gap-3 rounded-[32px] border border-white/10 bg-slate-950/90 p-6">
            <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Welcome back</p>
            <h2 className="text-3xl font-semibold text-white">Aadhya, your shopping dashboard is ready.</h2>
            <p className="text-slate-400">Track orders, view recommendations and manage your wishlist from one elegant interface.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <article className="rounded-[28px] border border-white/10 bg-slate-950/90 p-6">
              <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Orders</p>
              <p className="mt-3 text-3xl font-semibold text-white">8</p>
              <p className="mt-2 text-sm text-slate-500">Recent purchases and order tracking history.</p>
            </article>
            <article className="rounded-[28px] border border-white/10 bg-slate-950/90 p-6">
              <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Wishlist</p>
              <p className="mt-3 text-3xl font-semibold text-white">12</p>
              <p className="mt-2 text-sm text-slate-500">Keep your favorite products ready for checkout.</p>
            </article>
          </div>
          <div className="rounded-[32px] border border-white/10 bg-slate-950/90 p-6">
            <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Recommendations</p>
            <p className="mt-4 text-base leading-7 text-slate-300">AI-driven picks for you based on recent activity and premium curation.</p>
          </div>
        </motion.div>
        <motion.aside initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 rounded-[36px] border border-white/10 bg-white/5 p-8 shadow-soft backdrop-blur-xs">
          <div className="rounded-[28px] border border-white/10 bg-slate-950/90 p-6">
            <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Account</p>
            <p className="mt-4 text-lg font-semibold text-white">Premium member</p>
            <p className="mt-3 text-sm text-slate-400">JWT-ready experience with secure profile session and quick sign-in.</p>
          </div>
          <div className="rounded-[28px] border border-white/10 bg-slate-950/90 p-6">
            <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Notifications</p>
            <ul className="mt-4 space-y-3 text-slate-300">
              <li>Order #8423 shipped</li>
              <li>New premium drop available</li>
              <li>Wishlist item back in stock</li>
            </ul>
          </div>
        </motion.aside>
      </div>
    </div>
  );
}

export default DashboardPage;
