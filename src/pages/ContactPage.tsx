import { Mail, MapPin, Phone } from 'lucide-react';
import SectionHeader from '../components/ui/SectionHeader';

function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <SectionHeader title="Contact us" subtitle="We’re here to help with orders, product questions, and premium support." badge="Contact" />
      <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
        <div className="space-y-6 rounded-[36px] border border-white/10 bg-white/5 p-8 shadow-soft backdrop-blur-xs">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Get in touch</p>
            <h2 className="text-3xl font-semibold text-white">A boutique support experience for every shopper.</h2>
          </div>
          <div className="space-y-4 text-slate-300">
            <div className="flex items-center gap-3 rounded-3xl border border-white/10 bg-slate-950/90 p-4">
              <Mail className="h-5 w-5 text-violet-300" /> <span>support@luxmall.shop</span>
            </div>
            <div className="flex items-center gap-3 rounded-3xl border border-white/10 bg-slate-950/90 p-4">
              <Phone className="h-5 w-5 text-sky-300" /> <span>+1 (555) 012-3456</span>
            </div>
            <div className="flex items-center gap-3 rounded-3xl border border-white/10 bg-slate-950/90 p-4">
              <MapPin className="h-5 w-5 text-emerald-300" /> <span>Online boutique HQ</span>
            </div>
          </div>
        </div>
        <form className="space-y-5 rounded-[36px] border border-white/10 bg-white/5 p-8 shadow-soft backdrop-blur-xs">
          <label className="block text-sm text-slate-300">
            <span className="mb-2 block">Name</span>
            <input type="text" placeholder="Your name" className="w-full rounded-3xl border border-white/10 bg-slate-950/90 px-4 py-4 text-white outline-none" />
          </label>
          <label className="block text-sm text-slate-300">
            <span className="mb-2 block">Email</span>
            <input type="email" placeholder="Your email" className="w-full rounded-3xl border border-white/10 bg-slate-950/90 px-4 py-4 text-white outline-none" />
          </label>
          <label className="block text-sm text-slate-300">
            <span className="mb-2 block">Message</span>
            <textarea rows={5} placeholder="Tell us about your request" className="w-full rounded-3xl border border-white/10 bg-slate-950/90 px-4 py-4 text-white outline-none" />
          </label>
          <button type="submit" className="inline-flex w-full justify-center rounded-3xl bg-violet-500 px-6 py-4 text-sm font-semibold text-white transition hover:bg-violet-400">
            Send message
          </button>
        </form>
      </div>
    </div>
  );
}

export default ContactPage;
