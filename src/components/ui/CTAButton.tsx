import type { ReactNode } from 'react';

function CTAButton({ children, href }: { children: ReactNode; href: string }) {
  return (
    <a
      href={href}
      className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-violet-500 via-sky-500 to-cyan-400 px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:scale-[1.01]"
    >
      {children}
    </a>
  );
}

export default CTAButton;
