'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSiteContact } from './ContactProvider';

export default function FloatingContactButtons() {
  const pathname = usePathname();
  const { phoneHref, telegramUrl, ready } = useSiteContact();

  if (!ready || pathname?.startsWith('/admin')) {
    return null;
  }

  const socials = [
    {
      name: 'Book Now',
      icon: 'fas fa-calendar-check',
      url: '/booking',
      background: '#c2a74e',
      iconColor: '#0e1317',
      isInternal: true,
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
        {socials.map((social, index) => {
          const sharedStyle: React.CSSProperties = {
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
          };

          const content = social.icon ? (
            <i className={social.icon} style={{ color: social.iconColor || '#ffffff', fontSize: '15px' }} />
          ) : (
            <img
              src={social.image}
              alt={social.name}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
            />
          );

          if (social.isInternal) {
            return (
              <Link
                key={index}
                href={social.url}
                title={social.name}
                aria-label={social.name}
                className="social-icon"
                style={sharedStyle}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.22)';
                  e.currentTarget.style.boxShadow = '0 6px 18px rgba(194, 167, 78,0.5)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.boxShadow = '0 4px 14px rgba(0,0,0,0.4), 0 0 0 2px rgba(194, 167, 78,0.3)';
                }}
              >
                {content}
              </Link>
            );
          }

          return (
            <a
              key={index}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              title={social.name}
              aria-label={social.name}
              className="social-icon"
              style={sharedStyle}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.22)';
                e.currentTarget.style.boxShadow = '0 6px 18px rgba(194, 167, 78,0.5)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = '0 4px 14px rgba(0,0,0,0.4), 0 0 0 2px rgba(194, 167, 78,0.3)';
              }}
            >
              {content}
            </a>
          );
        })}
      </div>
    </>
  );
}
