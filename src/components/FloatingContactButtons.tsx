'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { useSiteContact } from './ContactProvider';

export default function FloatingContactButtons() {
  const pathname = usePathname();
  const { phoneHref, emailHref, telegramUrl, ready } = useSiteContact();

  if (!ready || pathname?.startsWith('/admin')) {
    return null;
  }

  const socials = [
    {
      name: 'Email',
      image: '/assets/email-icon.svg',
      fallbackImg: '/assets/email-icon.png',
      url: emailHref,
      delay: '0s',
    },
    {
      name: 'Telegram',
      icon: (
        <svg viewBox="0 0 448 512" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '20px', height: '20px' }}>
          <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.81-.245-1.474-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" fill="white" />
        </svg>
      ),
      url: telegramUrl,
      background: '#229ED9',
      delay: '0.2s',
    },
    {
      name: 'Phone',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '20px', height: '20px' }}>
          <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" fill="white" />
        </svg>
      ),
      url: phoneHref,
      background: '#007bff',
      delay: '0.4s',
    },
  ];

  return (
    <>
      <style jsx global>{`
        @keyframes floatBounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-8px);
          }
        }
      `}</style>
      <div
        className="social-icons-container"
        style={{
          position: 'fixed',
          bottom: '1.5rem',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'row',
          gap: '1rem',
          zIndex: 99999,
          pointerEvents: 'auto',
        }}
      >
        {socials.map((social, index) => (
          <a
            key={index}
            href={social.url}
            target={social.name === 'Email' ? '_self' : '_blank'}
            rel="noopener noreferrer"
            title={social.name}
            className="social-icon"
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 14px rgba(0,0,0,0.4), 0 0 0 2px rgba(194, 167, 78,0.3)',
              cursor: 'pointer',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              animation: `floatBounce 2s infinite ease-in-out ${social.delay}`,
              overflow: 'hidden',
              backgroundColor: social.background || '#ffffff',
              textDecoration: 'none',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.22)';
              e.currentTarget.style.boxShadow = '0 6px 18px rgba(194, 167, 78,0.5)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.boxShadow = '0 4px 14px rgba(0,0,0,0.4), 0 0 0 2px rgba(194, 167, 78,0.3)';
            }}
          >
            {social.icon ? (
              social.icon
            ) : (
              <img
                src={social.image}
                alt={social.name}
                style={{
                  width: social.name === 'Email' ? '65%' : '100%',
                  height: social.name === 'Email' ? '65%' : '100%',
                  objectFit: social.name === 'Email' ? 'contain' : 'cover',
                  padding: social.name === 'Email' ? '2px' : '0',
                  display: 'block',
                }}
                onError={(e) => {
                  if (social.fallbackImg) {
                    (e.target as HTMLImageElement).src = social.fallbackImg;
                  }
                }}
              />
            )}
          </a>
        ))}
      </div>
    </>
  );
}
