import { useState, useEffect, useRef, useCallback, memo } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { gsap } from '@/lib/gsap';

const NavLink = memo(function NavLink({ to, children, active, onClick }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={[
        'text-sm font-medium tracking-wide transition-colors duration-200',
        active
          ? 'text-teal-400'
          : 'text-gray-400 hover:text-gray-100',
      ].join(' ')}
    >
      {children}
    </Link>
  );
});

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef(null);
  const drawerRef = useRef(null);
  const overlayRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  const closeMobile = useCallback(() => {
    if (!drawerRef.current || !overlayRef.current) {
      setMobileOpen(false);
      return;
    }
    gsap.to(drawerRef.current, { x: '100%', duration: 0.3, ease: 'power2.in' });
    gsap.to(overlayRef.current, {
      opacity: 0, duration: 0.3, ease: 'power2.in',
      onComplete: () => setMobileOpen(false),
    });
  }, []);

  const openMobile = useCallback(() => {
    setMobileOpen(true);
    setTimeout(() => {
      if (!drawerRef.current || !overlayRef.current) return;
      gsap.fromTo(drawerRef.current, { x: '100%' }, { x: 0, duration: 0.4, ease: 'power3.out' });
      gsap.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: 'power2.out' });
    }, 10);
  }, []);

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Entrance animation
  useEffect(() => {
    if (!navRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(navRef.current, {
        y: -20, opacity: 0, duration: 0.6, ease: 'power3.out', delay: 0.1,
      });
    }, navRef);
    return () => ctx.revert();
  }, []);

  // Close on location change
  useEffect(() => {
    if (mobileOpen) closeMobile();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  const handleNavClick = () => closeMobile();

  return (
    <>
      <nav
        ref={navRef}
        className={[
          'fixed top-0 left-0 right-0 z-50',
          'flex items-center justify-between',
          'px-4 sm:px-6 md:px-16 py-3 md:py-4',
          'transition-all duration-300',
          scrolled ? 'glass shadow-xl' : 'bg-transparent',
        ].join(' ')}
      >
        {/* Logo */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 group cursor-pointer"
          aria-label="CekNarasi.id — kembali ke beranda"
        >
          <div className="w-7 h-7 md:w-8 md:h-8 rounded-lg bg-teal-400 flex items-center justify-center flex-shrink-0 transition-all duration-200 group-hover:bg-teal-200">
            <svg width="16" height="16" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 2L15.5 5.5V12.5L9 16L2.5 12.5V5.5L9 2Z" stroke="#1A1A18" strokeWidth="1.5" strokeLinejoin="round"/>
              <path d="M6 9L8 11L12 7" stroke="#1A1A18" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className="font-medium text-white text-xs sm:text-sm tracking-wide">
            CekNarasi<span className="text-teal-400">.id</span>
          </span>
        </button>

        {/* Nav links (desktop) */}
        <div className="hidden md:flex items-center gap-8">
          <NavLink to="/" active={location.pathname === '/'}>Beranda</NavLink>
          <NavLink to="/result" active={location.pathname === '/result'}>Hasil Cek</NavLink>
        </div>

        {/* CTA (desktop) */}
        <button
          onClick={() => navigate('/')}
          className="hidden md:inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-teal-400 border border-teal-400/30 rounded-xl hover:bg-teal-400/10 transition-all duration-200"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse-slow" />
          Cek Narasi
        </button>

        {/* Mobile burger */}
        <button
          className="md:hidden p-2 text-gray-400 hover:text-white"
          aria-label="Menu"
          onClick={mobileOpen ? closeMobile : openMobile}
        >
          {mobileOpen ? (
            <svg width="20" height="20" fill="none" viewBox="0 0 14 14">
              <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          ) : (
            <svg width="20" height="20" fill="none" viewBox="0 0 20 20">
              <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile drawer */}
      {mobileOpen && (
        <>
          <div
            ref={overlayRef}
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm md:hidden"
            onClick={closeMobile}
          />
          <div
            ref={drawerRef}
            className="fixed top-0 right-0 z-[70] h-full w-[280px] bg-gray-900 border-l border-white/10 md:hidden flex flex-col"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
              <span className="text-white text-sm font-medium">Menu</span>
              <button onClick={closeMobile} className="p-1 text-gray-500 hover:text-white">
                <svg width="16" height="16" fill="none" viewBox="0 0 14 14">
                  <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </button>
            </div>
            <div className="flex-1 flex flex-col gap-1 px-4 py-6">
              <Link
                to="/"
                onClick={handleNavClick}
                className={[
                  'px-4 py-3 rounded-lg text-sm font-medium transition-colors',
                  location.pathname === '/'
                    ? 'text-teal-400 bg-teal-400/10'
                    : 'text-gray-400 hover:text-white hover:bg-white/5',
                ].join(' ')}
              >
                Beranda
              </Link>
              <Link
                to="/result"
                onClick={handleNavClick}
                className={[
                  'px-4 py-3 rounded-lg text-sm font-medium transition-colors',
                  location.pathname === '/result'
                    ? 'text-teal-400 bg-teal-400/10'
                    : 'text-gray-400 hover:text-white hover:bg-white/5',
                ].join(' ')}
              >
                Hasil Cek
              </Link>
            </div>
            <div className="px-4 py-6 border-t border-white/10">
              <button
                onClick={() => { closeMobile(); navigate('/'); }}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 text-xs font-medium text-teal-400 border border-teal-400/30 rounded-xl hover:bg-teal-400/10 transition-all"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse-slow" />
                Cek Narasi
              </button>
            </div>
          </div>
        </>
      )}
    </>
  );
}
