'use client';

import React from 'react';
import Image from 'next/image';

const socialStyle: React.CSSProperties = {
  width: 32,
  height: 32,
  borderRadius: '50%',
  background: '#ffffff',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  textDecoration: 'none',
  boxShadow: '0 1px 4px rgba(0,0,0,0.12)',
  flexShrink: 0,
};

export default function Footer() {
  return (
    <footer style={{ width: '100%', background: '#1a1a35', fontFamily: 'Inter, sans-serif' }}>
      <div style={{ maxWidth: 1440, margin: '0 auto', padding: '48px clamp(24px, 6vw, 100px) 40px' }}>

        {/* Logo Row - BT text logo matching brand */}
        <div style={{ marginBottom: 40 }}>
          <div style={{ lineHeight: 1 }}>
            <div style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: 42,
              fontWeight: 900,
              fontStyle: 'italic',
              color: '#ffffff',
              letterSpacing: '-3px',
              textTransform: 'uppercase',
              textShadow: '3px 3px 0px rgba(0,0,0,0.4)',
            }}>
              BT
            </div>
            <div style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: 11,
              fontWeight: 700,
              fontStyle: 'italic',
              color: '#ffffff',
              letterSpacing: '3px',
              textTransform: 'uppercase',
              marginTop: 2,
            }}>
              BABA TRADERS
            </div>
          </div>
        </div>

        {/* 4-Column Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '32px',
        }}>

          {/* Column 1: My Account */}
          <div>
            <h3 style={{ color: '#ffffff', fontSize: 20, fontWeight: 700, marginBottom: 20, marginTop: 0 }}>My Account</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
              {['Profile', 'Order History', 'Subscriptions', 'Returns'].map(item => (
                <li key={item}>
                  <a href="#" style={{ color: '#a0a0c8', fontSize: 14, textDecoration: 'none', fontWeight: 400 }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
                    onMouseLeave={e => (e.currentTarget.style.color = '#a0a0c8')}>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Customer Service */}
          <div>
            <h3 style={{ color: '#ffffff', fontSize: 20, fontWeight: 700, marginBottom: 20, marginTop: 0 }}>Customer Service</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
              {['Privacy Policy', 'Terms & Conditions', 'Advanced Search'].map(item => (
                <li key={item}>
                  <a href="#" style={{ color: '#a0a0c8', fontSize: 14, textDecoration: 'none', fontWeight: 400 }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
                    onMouseLeave={e => (e.currentTarget.style.color = '#a0a0c8')}>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Service */}
          <div>
            <h3 style={{ color: '#ffffff', fontSize: 20, fontWeight: 700, marginBottom: 20, marginTop: 0 }}>Service</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
              {['Specials', 'Offers', 'About Us'].map(item => (
                <li key={item}>
                  <a href="#" style={{ color: '#a0a0c8', fontSize: 14, textDecoration: 'none', fontWeight: 400 }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
                    onMouseLeave={e => (e.currentTarget.style.color = '#a0a0c8')}>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h3 style={{ color: '#ffffff', fontSize: 20, fontWeight: 700, marginBottom: 20, marginTop: 0 }}>Contact Info</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 14 }}>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                {/* Map Pin */}
                <svg width="16" height="18" viewBox="0 0 16 18" fill="none" style={{ flexShrink: 0, marginTop: 2 }}>
                  <path d="M8 0C5.24 0 3 2.24 3 5c0 4.25 5 10 5 10s5-5.75 5-10c0-2.76-2.24-5-5-5zm0 6.5A1.5 1.5 0 118 3.5 1.5 1.5 0 018 6.5z" fill="#a0a0c8"/>
                </svg>
                <span style={{ color: '#a0a0c8', fontSize: 14, lineHeight: 1.5 }}>KALWACHERLA, OPP IOC PETROL PUMP</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                {/* Email */}
                <svg width="17" height="13" viewBox="0 0 17 13" fill="none" style={{ flexShrink: 0 }}>
                  <path d="M15.5 0h-14A1.5 1.5 0 000 1.5v10A1.5 1.5 0 001.5 13h14a1.5 1.5 0 001.5-1.5v-10A1.5 1.5 0 0015.5 0zm0 1.5L8.5 7 1.5 1.5h14zM1.5 11.5v-9l7 5 7-5v9h-14z" fill="#a0a0c8"/>
                </svg>
                <span style={{ color: '#a0a0c8', fontSize: 14 }}>Spare@Gmail.Com</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                {/* Phone */}
                <svg width="15" height="15" viewBox="0 0 15 15" fill="none" style={{ flexShrink: 0 }}>
                  <path d="M3.2 1C2 1 1 2 1 3.2c0 6 4.8 10.8 10.8 10.8 1.2 0 2.2-1 2.2-2.2v-1.7c0-.5-.3-.9-.7-1.1L11 7.6c-.4-.2-.9-.1-1.2.2L9 8.6c-.8-.4-2.2-1.8-2.6-2.6l.8-.8c.3-.3.4-.8.2-1.2L6.2 1.7C6 1.3 5.6 1 5.1 1H3.2z" fill="#a0a0c8"/>
                </svg>
                <span style={{ color: '#a0a0c8', fontSize: 14 }}>9133817337</span>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div style={{ background: '#c8cad4', padding: '14px clamp(24px, 6vw, 100px)' }}>
        <div style={{ maxWidth: 1440, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 13, color: '#3a3a5a', fontWeight: 500 }}>@2024 BabaTraders. All rights reserved.</span>
          <div style={{ display: 'flex', gap: 10 }}>
            {/* Facebook */}
            <a href="#" style={socialStyle}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#3a3a5a">
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
              </svg>
            </a>
            {/* Google */}
            <a href="#" style={socialStyle}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#3a3a5a">
                <path d="M12 11h8.5c.14.7.21 1.44.21 2.2 0 5.42-3.64 9.3-8.72 9.3A9.5 9.5 0 012.5 13 9.5 9.5 0 0112 3.5c2.57 0 4.72.94 6.37 2.48l-2.59 2.48C14.76 7.48 13.46 7 12 7A6 6 0 006 13a6 6 0 006 6c3.07 0 5.16-1.75 5.66-4.22H12v-3.78z"/>
              </svg>
            </a>
            {/* Instagram */}
            <a href="#" style={socialStyle}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3a3a5a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
            </a>
            {/* X / Twitter */}
            <a href="#" style={socialStyle}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#3a3a5a">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
            {/* YouTube */}
            <a href="#" style={socialStyle}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#3a3a5a">
                <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 001.46 6.42 29 29 0 001 12a29 29 0 00.46 5.58 2.78 2.78 0 001.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.96A29 29 0 0023 12a29 29 0 00-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
