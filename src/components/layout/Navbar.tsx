import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Menu, Search, ShoppingBag, Heart, User, X } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import ThemeToggle from './ThemeToggle';
import MagneticButton from '../ui/MagneticButton';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { RootState } from '../../store';
import { toggleCartDrawer } from '../../store/features/cartSlice';

const navItems = [
  { label: 'Shop', path: '/products' },
  { label: 'Collections', path: '/collections' },
  { label: 'Editorial', path: '/editorial' }
];

function Navbar() {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const cartItemsCount = useSelector((state: RootState) => state.cart.items.length);
  const wishlistItemsCount = useSelector((state: RootState) => state.wishlist.items.length);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 100, damping: 20, delay: 0.5 }}
        className={twMerge(
          'fixed top-0 z-50 w-full transition-all duration-500',
          scrolled ? 'py-4' : 'py-6'
        )}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className={twMerge(
            'flex items-center justify-between rounded-full border border-white/5 transition-all duration-500',
            scrolled ? 'bg-[#020617]/70 px-6 py-3 shadow-soft backdrop-blur-xl' : 'bg-transparent px-4 py-2'
          )}>
            <div className="flex items-center gap-8">
              <Link to="/" className="logo-glow text-xl font-bold tracking-widest text-white">
                LUXMALL
              </Link>
              
              <nav className="hidden items-center gap-2 md:flex">
                {navItems.map((item) => (
                  <MagneticButton key={item.path}>
                    <NavLink
                      to={item.path}
                      className={({ isActive }) =>
                        clsx(
                          'rounded-full px-4 py-2 text-sm font-medium transition-colors',
                          isActive 
                            ? 'bg-white/10 text-white' 
                            : 'text-slate-300 hover:bg-white/5 hover:text-white'
                        )
                      }
                    >
                      {item.label}
                    </NavLink>
                  </MagneticButton>
                ))}
              </nav>
            </div>

            <div className="hidden items-center gap-2 md:flex">
              <MagneticButton>
                <div className="group relative flex items-center overflow-hidden rounded-full border border-white/10 bg-white/5 px-4 py-2 transition-colors hover:bg-white/10">
                  <Search className="mr-2 h-4 w-4 text-slate-300 group-hover:text-white" />
                  <input
                    placeholder="Search..."
                    className="w-32 bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
                  />
                </div>
              </MagneticButton>
              
              <div className="ml-2 flex items-center gap-1">
                <MagneticButton>
                  <Link
                    to="/wishlist"
                    className="relative flex h-10 w-10 items-center justify-center rounded-full text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    <Heart className="h-5 w-5" />
                    <AnimatePresence>
                      {wishlistItemsCount > 0 && (
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          exit={{ scale: 0 }}
                          className="absolute right-0 top-0 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white"
                        >
                          {wishlistItemsCount}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </Link>
                </MagneticButton>
                
                <MagneticButton>
                  <Link
                    to="/login"
                    className="flex h-10 w-10 items-center justify-center rounded-full text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    <User className="h-5 w-5" />
                  </Link>
                </MagneticButton>

                <MagneticButton>
                  <button
                    onClick={() => dispatch(toggleCartDrawer(true))}
                    className="relative flex h-10 w-10 items-center justify-center rounded-full text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    <ShoppingBag className="h-5 w-5" />
                    <AnimatePresence>
                      {cartItemsCount > 0 && (
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          exit={{ scale: 0 }}
                          className="absolute right-0 top-0 flex h-4 w-4 items-center justify-center rounded-full bg-violet-500 text-[10px] font-bold text-white"
                        >
                          {cartItemsCount}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </MagneticButton>
              </div>
            </div>

            <button
              onClick={() => setOpen(!open)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white/20 md:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <motion.div
        initial={false}
        animate={open ? { opacity: 1, pointerEvents: 'auto' } : { opacity: 0, pointerEvents: 'none' }}
        className="fixed inset-0 z-40 bg-[#020617]/95 backdrop-blur-2xl md:hidden"
      >
        <div className="flex h-full flex-col justify-center px-8">
          <nav className="flex flex-col gap-6 text-4xl font-light tracking-tight text-white">
            {navItems.map((item, i) => (
              <motion.div
                key={item.path}
                initial={{ x: -50, opacity: 0 }}
                animate={open ? { x: 0, opacity: 1 } : { x: -50, opacity: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Link to={item.path} onClick={() => setOpen(false)} className="hover:text-violet-400">
                  {item.label}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={open ? { x: 0, opacity: 1 } : { x: -50, opacity: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-8 flex gap-6"
            >
              <Link to="/wishlist" className="relative flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/5">
                <Heart className="h-6 w-6" />
                {wishlistItemsCount > 0 && <span className="absolute right-0 top-0 flex h-5 w-5 items-center justify-center rounded-full bg-rose-500 text-xs font-bold text-white">{wishlistItemsCount}</span>}
              </Link>
              <button onClick={() => { setOpen(false); dispatch(toggleCartDrawer(true)); }} className="relative flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white">
                <ShoppingBag className="h-6 w-6" />
                {cartItemsCount > 0 && <span className="absolute right-0 top-0 flex h-5 w-5 items-center justify-center rounded-full bg-violet-500 text-xs font-bold text-white">{cartItemsCount}</span>}
              </button>
              <Link to="/login" className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/5">
                <User className="h-6 w-6" />
              </Link>
            </motion.div>
          </nav>
        </div>
      </motion.div>
    </>
  );
}

export default Navbar;
