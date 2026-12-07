import React from 'react';

export default function PaymentIcons({ className = '' }) {
  return (
    <div
      className={`flex flex-wrap items-center justify-center gap-1.5 ${className}`}
      aria-label="Accepted payment methods"
    >
      {/* American Express */}
      <svg viewBox="0 0 38 24" width="38" height="24" role="img" aria-label="American Express" className="rounded shadow-2xs">
        <rect width="38" height="24" rx="3" fill="#016FD0" />
        <path
          d="M6.2 11.2h2.3l.6-1.4.6 1.4h4.7v-.9l.4.9h2.2l.4-.9v.9h8.2v-1l.5 1h2.4l-1.4-2.1 1.4-2.1h-2.4l-.5 1v-1h-2.1v1l-.5-1H18v.9l-.4-.9h-2.7l-.7 1.6-.7-1.6h-2.7v.9l-.4-.9H8.1L6.2 11.2zm14.9 6.3h6.4v-1.2h-4.7v-.8h4.5v-1.2h-4.5v-.8h4.7v-1.2h-6.4v5.2zm-10.4 0h1.7v-1.7h1.4c1.3 0 2.1-.6 2.1-1.7 0-1.1-.8-1.8-2.1-1.8h-3.1v5.2zm6.1 0h1.8v-1.8h.5l1.2 1.8h2.1l-1.4-2c.8-.3 1.2-.9 1.2-1.6 0-1-.8-1.6-2.1-1.6h-3.3v5.2z"
          fill="#fff"
        />
      </svg>

      {/* Apple Pay */}
      <svg viewBox="0 0 38 24" width="38" height="24" role="img" aria-label="Apple Pay" className="rounded shadow-2xs">
        <rect x="0.5" y="0.5" width="37" height="23" rx="2.5" fill="#fff" stroke="#D1D5DB" />
        <path
          d="M11.7 8.4c-.3.4-.8.7-1.3.7-.1-.5.2-1 .5-1.3.3-.4.9-.7 1.3-.7.1.5-.1 1-.5 1.3zm.5.8c-.7 0-1.3.4-1.7.4-.4 0-.9-.4-1.5-.4-.8 0-1.5.5-1.9 1.2-.8 1.4-.2 3.5.6 4.6.4.6.8 1.2 1.4 1.2.6 0 .8-.4 1.5-.4s.9.4 1.5.4c.6 0 1-.6 1.4-1.1.4-.6.6-1.2.6-1.3 0 0-1.2-.5-1.2-1.8 0-1.1.9-1.7 1-1.7-.5-.8-1.4-.9-1.7-.9z"
          fill="#111"
        />
        <path
          d="M17.2 8.9c1.3 0 2.1.9 2.1 2.1 0 1.2-.9 2.1-2.2 2.1h-1.4v2.2h-.9V8.9h2.4zm-1.5 3.4h1.2c.9 0 1.4-.5 1.4-1.3 0-.8-.5-1.3-1.4-1.3h-1.2v2.6zm4.3 1.6c0-.8.6-1.3 1.7-1.4l1.2-.1v-.3c0-.5-.4-.9-1-.9-.6 0-.9.3-1 .7h-.8c.1-.8.8-1.4 1.9-1.4 1.1 0 1.8.6 1.8 1.6v3.2h-.8v-.8h-.1c-.3.5-.9.9-1.5.9-.9 0-1.4-.6-1.4-1.5zm2.9-.4v-.4l-1.1.1c-.6 0-.9.3-.9.7 0 .4.4.7.8.7.7 0 1.2-.5 1.2-1.1zm2.2 3.5v-.7h.4c.5 0 .7-.2.9-.7l.1-.3-1.7-4.6h1l1.2 3.7h.1l1.2-3.7h.9l-1.7 4.9c-.4 1.1-.8 1.4-1.8 1.4h-.6z"
          fill="#111"
        />
      </svg>

      {/* Discover */}
      <svg viewBox="0 0 38 24" width="38" height="24" role="img" aria-label="Discover" className="rounded shadow-2xs">
        <rect x="0.5" y="0.5" width="37" height="23" rx="2.5" fill="#fff" stroke="#D1D5DB" />
        <path d="M23.5 23.5h12c1.1 0 2-.9 2-2v-9c-4.2 5-8.9 8.7-14 11z" fill="#F47216" />
        <circle cx="19.3" cy="11.8" r="2.6" fill="#F47216" />
        <text x="4.2" y="13.5" fill="#111" fontSize="5.2" fontWeight="800" fontFamily="Arial, sans-serif">
          DISC
        </text>
        <text x="22.4" y="13.5" fill="#111" fontSize="5.2" fontWeight="800" fontFamily="Arial, sans-serif">
          VER
        </text>
      </svg>

      {/* Google Pay */}
      <svg viewBox="0 0 38 24" width="38" height="24" role="img" aria-label="Google Pay" className="rounded shadow-2xs">
        <rect x="0.5" y="0.5" width="37" height="23" rx="2.5" fill="#fff" stroke="#D1D5DB" />
        <path d="M13.5 12.1c0-.3 0-.6-.1-.8H9.7v1.6h2.1c-.1.5-.4.9-.8 1.2v1h1.3c.8-.7 1.2-1.8 1.2-3z" fill="#4285F4" />
        <path d="M9.7 16c1.1 0 2-.4 2.6-1l-1.3-1c-.4.2-.8.4-1.3.4-1 0-1.9-.7-2.2-1.6H6.2v1c.6 1.3 2 2.2 3.5 2.2z" fill="#34A853" />
        <path d="M7.5 12.8c-.1-.2-.1-.5-.1-.8s0-.6.1-.8v-1H6.2c-.3.6-.4 1.2-.4 1.8s.1 1.2.4 1.8l1.3-1z" fill="#FBBC05" />
        <path d="M9.7 9.6c.6 0 1.1.2 1.5.6l1.1-1.1C11.7 8.4 10.8 8 9.7 8 8.2 8 6.8 8.9 6.2 10.2l1.3 1c.3-.9 1.2-1.6 2.2-1.6z" fill="#EA4335" />
        <text x="15.8" y="14.6" fill="#5F6368" fontSize="7.4" fontWeight="600" fontFamily="Arial, sans-serif">
          Pay
        </text>
      </svg>

      {/* Klarna */}
      <svg viewBox="0 0 38 24" width="38" height="24" role="img" aria-label="Klarna" className="rounded shadow-2xs">
        <rect width="38" height="24" rx="3" fill="#FFB3C7" />
        <text x="19" y="14.5" textAnchor="middle" fill="#0B051D" fontSize="8.2" fontWeight="900" fontFamily="Arial, sans-serif">
          Klarna.
        </text>
      </svg>

      {/* Mastercard */}
      <svg viewBox="0 0 38 24" width="38" height="24" role="img" aria-label="Mastercard" className="rounded shadow-2xs">
        <rect width="38" height="24" rx="3" fill="#141414" />
        <circle cx="15" cy="12" r="6" fill="#EB001B" />
        <circle cx="23" cy="12" r="6" fill="#F79E1B" />
        <path d="M19 7.3a6 6 0 0 0 0 9.4 6 6 0 0 0 0-9.4z" fill="#FF5F00" />
      </svg>

      {/* PayPal */}
      <svg viewBox="0 0 38 24" width="38" height="24" role="img" aria-label="PayPal" className="rounded shadow-2xs">
        <rect x="0.5" y="0.5" width="37" height="23" rx="2.5" fill="#fff" stroke="#D1D5DB" />
        <text x="6.5" y="14.8" fill="#003087" fontSize="7.4" fontWeight="900" fontStyle="italic" fontFamily="Arial, sans-serif">
          Pay
        </text>
        <text x="19.5" y="14.8" fill="#0079C1" fontSize="7.4" fontWeight="900" fontStyle="italic" fontFamily="Arial, sans-serif">
          Pal
        </text>
      </svg>

      {/* Shop Pay */}
      <svg viewBox="0 0 38 24" width="38" height="24" role="img" aria-label="Shop Pay" className="rounded shadow-2xs">
        <rect width="38" height="24" rx="3" fill="#5A31F4" />
        <text x="19" y="14.8" textAnchor="middle" fill="#fff" fontSize="9.2" fontWeight="800" fontFamily="Arial, sans-serif">
          shop
        </text>
      </svg>

      {/* UnionPay */}
      <svg viewBox="0 0 38 24" width="38" height="24" role="img" aria-label="UnionPay" className="rounded shadow-2xs">
        <rect x="0.5" y="0.5" width="37" height="23" rx="2.5" fill="#fff" stroke="#D1D5DB" />
        <path d="M6 19l3-14h9l-3 14H6z" fill="#E21836" />
        <path d="M14 19l3-14h9l-3 14h-9z" fill="#00447C" />
        <path d="M22 19l3-14h7l-3 14h-7z" fill="#007B84" />
        <text x="19" y="13.8" textAnchor="middle" fill="#fff" fontSize="5.2" fontWeight="800" fontFamily="Arial, sans-serif">
          UnionPay
        </text>
      </svg>

      {/* Visa */}
      <svg viewBox="0 0 38 24" width="38" height="24" role="img" aria-label="Visa" className="rounded shadow-2xs">
        <rect width="38" height="24" rx="3" fill="#1A1F71" />
        <text x="19" y="15.2" textAnchor="middle" fill="#fff" fontSize="9.2" fontWeight="900" fontStyle="italic" fontFamily="Arial, sans-serif">
          VISA
        </text>
      </svg>
    </div>
  );
}
