import React from 'react';

const PAYMENT_METHODS = [
  { name: 'American Express', src: '/images/payments/amex.svg' },
  { name: 'Apple Pay', src: '/images/payments/apple-pay.svg' },
  { name: 'Discover', src: '/images/payments/discover.svg' },
  { name: 'Google Pay', src: '/images/payments/google-pay.svg' },
  { name: 'Klarna', src: '/images/payments/klarna.svg' },
  { name: 'Mastercard', src: '/images/payments/mastercard.svg' },
  { name: 'PayPal', src: '/images/payments/paypal.svg' },
  { name: 'Shop Pay', src: '/images/payments/shop-pay.svg' },
  { name: 'UnionPay', src: '/images/payments/unionpay.svg' },
  { name: 'Visa', src: '/images/payments/visa.svg' },
];

export default function PaymentIcons({ className = '' }) {
  return (
    <div
      className={`flex flex-wrap items-center justify-center gap-1.5 ${className}`}
      aria-label="Accepted payment methods"
    >
      {PAYMENT_METHODS.map((pm) => (
        <img
          key={pm.name}
          src={pm.src}
          alt={pm.name}
          title={pm.name}
          width={38}
          height={24}
          loading="lazy"
          className="h-6 w-auto rounded shadow-2xs"
        />
      ))}
    </div>
  );
}
