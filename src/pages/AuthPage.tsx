import { ShieldCheck, User, Lock, Mail, Chrome, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import SectionHeader from '../components/ui/SectionHeader';
import CTAButton from '../components/ui/CTAButton';

function AuthPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeader title="Login or create an account" subtitle="Access your dashboard, wishlist and faster checkout experience." badge="Authentication" />
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} className="rounded-[36px] border border-white/10 bg-white/5 p-8 shadow-soft backdrop-blur-xs">
          <div className="space-y-6">
            <div className="rounded-[28px] border border-white/10 bg-slate-950/90 p-6">
              <div className="mb-5 flex items-center gap-3 text-slate-300">
                <Mail className="h-5 w-5" /> <span>Continue with Google</span>
              </div>
              <button className="inline-flex w-full items-center justify-center gap-3 rounded-3xl bg-slate-900 px-5 py-4 text-sm font-semibold text-white transition hover:bg-slate-800">
                <Chrome className="h-4 w-4" /> Continue with Google
              </button>
            </div>
            <form className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm text-slate-300">
                  <span className="mb-2 block">Email</span>
                  <input type="email" placeholder="you@example.com" className="w-full rounded-3xl border border-white/10 bg-slate-950/90 px-4 py-4 text-white outline-none" />
                </label>
                <label className="block text-sm text-slate-300">
                  <span className="mb-2 block">Password</span>
                  <input type="password" placeholder="********" className="w-full rounded-3xl border border-white/10 bg-slate-950/90 px-4 py-4 text-white outline-none" />
                </label>
              </div>
              <button type="submit" className="inline-flex w-full justify-center rounded-3xl bg-violet-500 px-6 py-4 text-sm font-semibold text-white transition hover:bg-violet-400">
                Sign in
              </button>
            </form>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} className="rounded-[36px] border border-white/10 bg-white/5 p-8 shadow-soft backdrop-blur-xs">
          <div className="space-y-5">
            <div className="flex items-center gap-3 rounded-3xl border border-white/10 bg-slate-950/90 p-5">
              <User className="h-5 w-5 text-emerald-300" />
              <div>
                <p className="text-white">New here?</p>
                <p className="text-sm text-slate-400">Create an account to unlock faster checkout and order tracking.</p>
              </div>
            </div>
            <div className="space-y-4 text-sm text-slate-300">
              <div className="flex items-center gap-3">
                <MessageCircle className="h-5 w-5 text-violet-300" /> <span>Real-time support for purchase questions</span>
              </div>
              <div className="flex items-center gap-3">
                <Lock className="h-5 w-5 text-sky-300" /> <span>JWT-ready authentication UI with secure session flow</span>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-5 w-5 text-emerald-300" /> <span>Modern account experiences with profile, orders, and saved lists.</span>
              </div>
            </div>
            <CTAButton href="/dashboard">Continue to dashboard</CTAButton>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default AuthPage;
