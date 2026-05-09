import { motion } from 'framer-motion';
import SectionHeader from '../components/ui/SectionHeader';

function AdminPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <SectionHeader title="Admin dashboard" subtitle="Manage products, orders and brand campaigns from a premium admin workspace." badge="Admin" />
      <div className="grid gap-8 lg:grid-cols-3">
        {[
          { label: 'Total revenue', value: '$76.4k' },
          { label: 'Pending orders', value: '12' },
          { label: 'New signups', value: '104' }
        ].map((item) => (
          <motion.div key={item.label} whileHover={{ y: -6 }} className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-soft backdrop-blur-xs">
            <p className="text-sm uppercase tracking-[0.28em] text-slate-400">{item.label}</p>
            <p className="mt-4 text-3xl font-semibold text-white">{item.value}</p>
          </motion.div>
        ))}
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <motion.div whileHover={{ y: -6 }} className="rounded-[36px] border border-white/10 bg-white/5 p-8 shadow-soft backdrop-blur-xs">
          <h3 className="text-lg font-semibold text-white">Sales insights</h3>
          <p className="mt-3 text-slate-400">Track top products, revenue trends and inventory health with modern analytics visuals.</p>
        </motion.div>
        <motion.div whileHover={{ y: -6 }} className="rounded-[36px] border border-white/10 bg-white/5 p-8 shadow-soft backdrop-blur-xs">
          <h3 className="text-lg font-semibold text-white">Order fulfillment</h3>
          <p className="mt-3 text-slate-400">Review pending shipments, manage flash sales, and publish new collections in seconds.</p>
        </motion.div>
      </div>
    </div>
  );
}

export default AdminPage;
