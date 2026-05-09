import { motion } from 'framer-motion';
import SectionHeader from '../components/ui/SectionHeader';

const orders = [
  { id: '8423', status: 'Delivered', date: 'May 2, 2026', total: '$129.00' },
  { id: '8398', status: 'In transit', date: 'Apr 29, 2026', total: '$297.00' },
  { id: '8351', status: 'Processing', date: 'Apr 26, 2026', total: '$76.00' }
];

function OrdersPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <SectionHeader title="Order history" subtitle="Track your past purchases and delivery status with easy order details." badge="Orders" />
      <div className="space-y-4">
        {orders.map((order) => (
          <motion.article whileHover={{ y: -4 }} key={order.id} className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-soft backdrop-blur-xs">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Order #{order.id}</p>
                <p className="mt-2 text-lg font-semibold text-white">{order.status}</p>
              </div>
              <div className="text-sm text-slate-300">
                <p>{order.date}</p>
                <p className="mt-2 text-white">{order.total}</p>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}

export default OrdersPage;
