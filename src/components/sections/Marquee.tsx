import { Star } from 'lucide-react';

export default function Marquee() {
  const items = [
    'Free express delivery on orders over $500',
    <Star className="h-4 w-4 text-violet-400" key="s1" />,
    'New spring collection available now',
    <Star className="h-4 w-4 text-sky-400" key="s2" />,
    'Apple Pay & Google Pay accepted',
    <Star className="h-4 w-4 text-violet-400" key="s3" />,
    '24/7 Premium customer support',
    <Star className="h-4 w-4 text-sky-400" key="s4" />
  ];

  return (
    <div className="relative flex w-full overflow-hidden border-y border-white/10 bg-[#020617]/50 py-4 backdrop-blur-md">
      <div className="animate-marquee whitespace-nowrap flex min-w-full shrink-0 items-center justify-around gap-12 px-6">
        {items.map((item, i) => (
          <span key={i} className="flex items-center text-sm font-medium uppercase tracking-[0.2em] text-slate-300">
            {item}
          </span>
        ))}
      </div>
      <div className="animate-marquee whitespace-nowrap flex min-w-full shrink-0 items-center justify-around gap-12 px-6" aria-hidden="true">
        {items.map((item, i) => (
          <span key={`clone-${i}`} className="flex items-center text-sm font-medium uppercase tracking-[0.2em] text-slate-300">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
