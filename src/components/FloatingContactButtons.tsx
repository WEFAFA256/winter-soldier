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
      image: '/assets/tele.png',
      url: telegramUrl,
      background: '#229ED9',
      delay: '0.2s',
    },
    {
      name: 'Phone',
      image: '/assets/phone.jpg',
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
          </a>
        ))}
      </div>
    </>
  );
}
