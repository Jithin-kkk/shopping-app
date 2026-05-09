import { Facebook, Instagram, Linkedin, Mail, Phone, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/80 py-10 text-slate-400 backdrop-blur-xl">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-4">
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-white">LuxMall</h3>
          <p className="max-w-sm text-sm leading-6 text-slate-400">
            A premium ecommerce experience built for modern brands. Smooth interactions, luxury styling and engaging shopping journeys.
          </p>
          <div className="flex items-center gap-3 text-slate-300">
            <Phone className="h-4 w-4" /> <span>+1 (555) 012-3456</span>
          </div>
          <div className="flex items-center gap-3 text-slate-300">
            <Mail className="h-4 w-4" /> <span>hello@luxmall.shop</span>
          </div>
        </div>
        <div className="space-y-4">
          <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-300">Explore</h4>
          <div className="space-y-2 text-sm">
            <Link className="block hover:text-white" to="/products">Products</Link>
            <Link className="block hover:text-white" to="/about">About</Link>
            <Link className="block hover:text-white" to="/contact">Contact</Link>
            <Link className="block hover:text-white" to="/dashboard">Dashboard</Link>
          </div>
        </div>
        <div className="space-y-4">
          <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-300">Support</h4>
          <div className="space-y-2 text-sm">
            <Link className="block hover:text-white" to="/orders">Order Status</Link>
            <Link className="block hover:text-white" to="/wishlist">Wishlist</Link>
            <Link className="block hover:text-white" to="/checkout">Checkout</Link>
            <a className="block hover:text-white" href="#newsletter">Newsletter</a>
          </div>
        </div>
        <div className="space-y-4">
          <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-300">Follow us</h4>
          <div className="flex items-center gap-3 text-slate-300">
            <a aria-label="Twitter" href="#">
              <Twitter className="h-5 w-5 transition hover:text-white" />
            </a>
            <a aria-label="Instagram" href="#">
              <Instagram className="h-5 w-5 transition hover:text-white" />
            </a>
            <a aria-label="Facebook" href="#">
              <Facebook className="h-5 w-5 transition hover:text-white" />
            </a>
            <a aria-label="LinkedIn" href="#">
              <Linkedin className="h-5 w-5 transition hover:text-white" />
            </a>
          </div>
        </div>
      </div>
      <div className="mt-10 border-t border-white/10 pt-6 text-center text-sm text-slate-500">
        © 2026 LuxMall. Crafted for premium D2C shopping.
      </div>
    </footer>
  );
}

export default Footer;
