'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Spare Parts', href: '/spare-parts-soon' },
  { name: 'Service', href: '/service' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' }
];

export default function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        background: 'rgba(255, 255, 255, 0.8)', 
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(0, 0, 0, 0.05)',
      }}>
        <div style={{
          maxWidth: '1440px', margin: '0 auto',
          padding: '0 clamp(24px, 4vw, 80px)',
          height: '84px',
        }} className="flex items-center justify-between gap-6">

          {/* Logo */}
          <Link href="/" className="flex items-center shrink-0">
            <Image 
              src="/bt_logo.png" 
              alt="Baba Traders Logo" 
              width={72} 
              height={36} 
              style={{ objectFit: 'contain' }}
              priority
            />
          </Link>

          {/* Desktop Nav links */}
          <div className="desktop-nav-links" style={{ display: 'flex', alignItems: 'center', gap: '40px', flexShrink: 0 }}>
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  style={{
                    fontSize: '15px',
                    fontWeight: isActive ? 700 : 500,
                    color: isActive ? '#0d0d1a' : '#64748b',
                    textDecoration: 'none',
                    position: 'relative',
                    padding: '8px 0',
                    transition: 'color 0.3s ease',
                  }}
                >
                  {link.name}
                  {isActive && (
                    <div style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      height: '2px',
                      background: '#0d0d1a',
                      borderRadius: '2px'
                    }} />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Desktop Right icons */}
          <div className="desktop-nav-icons" style={{ display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 }}>
            {/* Search pill */}
            <div style={{
              background: '#f8fafc',
              border: '1px solid #f1f5f9', borderRadius: '100px',
              padding: '8px 18px', gap: '10px', cursor: 'pointer',
              transition: 'all 0.3s ease',
            }} className="flex items-center">
              <span style={{ fontSize: '14px', color: '#94a3b8', fontWeight: 400 }}>Search</span>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
            </div>
            
            {/* Action Buttons */}
            <div className="flex gap-2">
              {[
                { icon: (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 2 3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" x2="21" y1="6" y2="6"/><path d="M16 10a4 4 0 01-8 0"/>
                  </svg>
                )},
                { icon: (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
                  </svg>
                )},
                { icon: (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/>
                  </svg>
                )}
              ].map((btn, i) => (
                <button key={i} style={{ 
                  width:'42px', height:'42px', borderRadius:'50%', 
                  border:'1px solid #f1f5f9', display:'flex', alignItems:'center', justifyContent:'center', 
                  background:'white', cursor:'pointer', color: '#334155',
                  transition: 'all 0.3s ease',
                }}>
                  {btn.icon}
                </button>
              ))}
            </div>
          </div>

          {/* Mobile Hamburger Icon */}
          <button 
            className="mobile-hamburger-btn"
            style={{ display: 'none', alignItems: 'center', justifyContent: 'center', padding: '8px', color: '#0d0d1a', background: 'transparent', border: 'none', cursor: 'pointer' }}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Sidebar Backdrop */}
      {isMobileMenuOpen && (
        <div 
          className="mobile-sidebar-backdrop"
          style={{ position: 'fixed', inset: 0, zIndex: 40, background: 'rgba(0,0,0,0.5)', animation: 'fadeIn 0.3s ease forwards' }}
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      {isMobileMenuOpen && (
        <div 
          className="mobile-sidebar-menu"
          style={{ 
            position: 'fixed', top: 0, right: 0, bottom: 0, width: '280px', 
            background: 'white', zIndex: 50, display: 'flex', flexDirection: 'column', 
            padding: '24px', boxShadow: '-8px 0 24px rgba(0,0,0,0.1)',
            animation: 'slideInRight 0.3s ease forwards',
            overflowY: 'auto'
          }}
        >
          {/* Close Button & Logo */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px' }}>
            <span style={{ fontSize: '18px', fontWeight: 800, color: '#0d0d1a', letterSpacing: '-0.02em' }}>MENU</span>
            <button 
              onClick={() => setIsMobileMenuOpen(false)}
              style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              <X size={24} color="#0d0d1a" />
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  style={{
                    fontSize: '20px',
                    fontWeight: 700,
                    textDecoration: 'none',
                    color: isActive ? '#0d0d1a' : '#64748b',
                    transition: 'color 0.2s',
                  }}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>
          
          <div style={{ marginTop: 'auto', paddingTop: '32px', borderTop: '1px solid #f1f5f9', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{
              background: '#f8fafc',
              border: '1px solid #f1f5f9', borderRadius: '100px',
              padding: '12px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            }}>
              <span style={{ fontSize: '15px', color: '#94a3b8', fontWeight: 400 }}>Search</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
            </div>
            
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginTop: '16px' }}>
              {[
                { icon: (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 2 3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" x2="21" y1="6" y2="6"/><path d="M16 10a4 4 0 01-8 0"/>
                  </svg>
                )},
                { icon: (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
                  </svg>
                )},
                { icon: (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/>
                  </svg>
                )}
              ].map((btn, i) => (
                <button key={i} style={{ 
                  width:'44px', height:'44px', borderRadius:'50%', 
                  border:'1px solid #f1f5f9', display:'flex', alignItems:'center', justifyContent:'center', 
                  background:'white', color: '#334155', cursor: 'pointer',
                }}>
                  {btn.icon}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(100%); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @media (min-width: 1024px) {
          .mobile-sidebar-backdrop, .mobile-sidebar-menu { display: none !important; }
        }
      `}} />
    </>
  );
}

