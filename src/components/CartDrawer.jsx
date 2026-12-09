import { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';
import { getProducts } from '../services/shopify/products';
import PaymentIcons from './PaymentIcons';
import { CandyStripeBar } from './ChristmasDecor';
import { motion, AnimatePresence } from 'framer-motion';

export default function CartDrawer({ open, onClose }) {
  const { cartItems, cartTotal, addItem, updateQty, removeItem, checkoutUrl, loading } = useCart();
  const { formatPrice } = useCurrency();

  const FREE_SHIPPING = 50;
  const FREE_GIFT_TIER = 85;
  const progress = Math.min((cartTotal / FREE_GIFT_TIER) * 100, 100);
  const remainingShipping = Math.max(FREE_SHIPPING - cartTotal, 0);
  const remainingGift = Math.max(FREE_GIFT_TIER - cartTotal, 0);

  // Kaching-style cart reservation countdown (10 minutes)
  const [secondsLeft, setSecondsLeft] = useState(599);
  useEffect(() => {
    if (!open || cartItems.length === 0) return;
    const timer = setInterval(() => {
      setSecondsLeft(prev => (prev > 0 ? prev - 1 : 599));
    }, 1000);
    return () => clearInterval(timer);
  }, [open, cartItems.length]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  // In-cart upsells
  const [upsells, setUpsells] = useState([]);
  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    async function loadUpsells() {
      try {
        const all = await getProducts();
        if (cancelled || !Array.isArray(all)) return;
        const inCartTitles = new Set(cartItems.map(ci => (ci.title || '').toLowerCase()));
        const inCartIds = new Set(cartItems.map(ci => ci.variantId).filter(Boolean));
        const filtered = all
          .filter(p => {
            if (!p) return false;
            const firstVar = p.variants?.[0]?.id;
            return !inCartTitles.has((p.title || '').toLowerCase()) && (!firstVar || !inCartIds.has(firstVar));
          })
          .slice(0, 3);
        setUpsells(filtered);
      } catch {
        // Ignore upsell fetch errors
      }
    }
    loadUpsells();
    return () => { cancelled = true; };
  }, [open, cartItems]);

  // Order note toggle
  const [showNote, setShowNote] = useState(false);
  const [orderNote, setOrderNote] = useState('');

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-ink/40 backdrop-blur-sm z-[2000]"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed top-0 right-0 h-full w-[95vw] max-w-[440px] bg-canvas z-[2001] shadow-2xl flex flex-col border-l-2 border-pine"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
          >
            <CandyStripeBar />
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b-2 border-ink bg-canvas z-10">
              <div className="flex items-center gap-2">
                <span className="font-display text-xl sm:text-2xl font-bold text-ink">Your Bag 🛍️</span>
                {cartItems.length > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-holly text-white font-display font-bold text-xs border border-ink">
                    {cartItems.reduce((sum, i) => sum + (Number(i.qty) || 1), 0)}
                  </span>
                )}
              </div>
              <button
                className="w-9 h-9 rounded-full hover:bg-[#EAE5D9] flex items-center justify-center transition-colors"
                onClick={onClose}
                aria-label="Close cart"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Reservation Countdown Banner */}
            {cartItems.length > 0 && (
              <div className="px-4 py-2 bg-marigold/35 border-b border-ink/15 text-center text-xs font-bold text-ink flex items-center justify-center gap-1.5">
                <span className="material-symbols-outlined text-sm text-coral">timer</span>
                <span>Your cart is reserved for <strong className="font-display text-holly">{mins}:{secs}</strong></span>
              </div>
            )}

            {/* Tiered Reward Progress Bar */}
            <div className="px-4 py-3 bg-pine/10 border-b-2 border-pine flex flex-col gap-2">
              <p className="text-xs sm:text-sm font-bold text-ink text-center">
                {remainingShipping > 0
                  ? `Add ${formatPrice(remainingShipping)} more for FREE shipping 🚚`
                  : remainingGift > 0
                    ? `Free shipping unlocked! Add ${formatPrice(remainingGift)} for VIP Gift Wrap 🎁`
                    : '🎉 All rewards unlocked: Free Shipping + VIP Gift Wrap!'}
              </p>
              <div className="relative h-2.5 bg-pine/20 rounded-full overflow-hidden border border-pine/30">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  className="h-full bg-pine rounded-full"
                />
              </div>
              <div className="flex justify-between text-[10px] font-bold text-ink-muted">
                <span>$0</span>
                <span className={remainingShipping === 0 ? 'text-pine font-extrabold' : ''}>🚚 $50 Free Ship</span>
                <span className={remainingGift === 0 ? 'text-pine font-extrabold' : ''}>🎁 $85 Gift Wrap</span>
              </div>
            </div>

            {/* Scrollable Items + Upsells */}
            <div className={`flex-1 overflow-y-auto p-4 sm:p-5 flex flex-col gap-4 ${loading ? 'opacity-50 pointer-events-none' : ''}`}>
              {cartItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-ink/60 gap-3 py-10">
                  <span className="material-symbols-outlined text-6xl opacity-50">shopping_bag</span>
                  <p className="font-display text-xl font-bold text-ink">Your bag is empty</p>
                  <p className="text-sm text-center">Add some screen-free toys to unlock free shipping!</p>
                  <button
                    onClick={onClose}
                    className="christmas-btn-glow mt-2 px-6 py-3 rounded-full bg-holly hover:bg-pine text-white font-display font-bold transition-all border-2 border-ink"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                <>
                  {cartItems.map((item, i) => (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.04 }}
                      key={item.id}
                      className="flex gap-3.5 p-3.5 bg-white rounded-2xl border-2 border-ink shadow-[3px_3px_0px_#1E2A38]"
                    >
                      <div className="w-20 h-20 rounded-xl bg-[#F4F1EA] overflow-hidden border-2 border-ink flex-shrink-0">
                        <img className="w-full h-full object-cover" src={item.thumbnail || item.image} alt={item.title || item.name} />
                      </div>
                      <div className="flex flex-col flex-1 min-w-0">
                        <div className="flex justify-between items-start gap-2">
                          <p className="font-display font-bold text-ink text-sm leading-tight truncate">{item.title || item.name}</p>
                          <button onClick={() => removeItem(item.id)} className="text-ink/50 hover:text-coral transition-colors shrink-0" aria-label="Remove">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M18 6 6 18M6 6l12 12" />
                            </svg>
                          </button>
                        </div>
                        {item.variantTitle && item.variantTitle !== 'Default Title' && (
                          <p className="text-xs text-ink/60 mt-0.5 truncate">{item.variantTitle}</p>
                        )}
                        <div className="mt-auto pt-2 flex items-center justify-between">
                          <div className="flex items-center gap-2 bg-[#F4F1EA] border-2 border-ink rounded-full px-2 py-0.5">
                            <button
                              className="w-5 h-5 flex items-center justify-center rounded-full hover:bg-white text-ink transition-colors font-bold text-sm"
                              onClick={() => updateQty(item.id, (Number(item.qty) || 1) - 1)}
                              aria-label="Decrease quantity"
                            >
                              −
                            </button>
                            <span className="text-xs font-bold w-4 text-center">{Math.max(Number(item.qty) || 1, 1)}</span>
                            <button
                              className="w-5 h-5 flex items-center justify-center rounded-full hover:bg-white text-ink transition-colors font-bold text-sm"
                              onClick={() => updateQty(item.id, (Number(item.qty) || 1) + 1)}
                              aria-label="Increase quantity"
                            >
                              +
                            </button>
                          </div>
                          <div className="font-display font-bold text-base text-ink">
                            {formatPrice((Number(item.price) || 0) * Math.max(Number(item.qty) || 1, 1))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}

                  {/* Order / Gift Note */}
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => setShowNote(prev => !prev)}
                      className="text-xs font-bold text-ink-muted hover:text-ink flex items-center gap-1.5 transition-colors"
                    >
                      <span className="material-symbols-outlined text-sm">edit_note</span>
                      <span>{showNote ? 'Hide gift / order note' : 'Add gift or order note'}</span>
                    </button>
                    {showNote && (
                      <textarea
                        rows={2}
                        value={orderNote}
                        onChange={e => setOrderNote(e.target.value)}
                        placeholder="Write a gift message or delivery note..."
                        className="mt-2 w-full rounded-xl border-2 border-ink/25 focus:border-ink bg-white px-3 py-2 text-xs text-ink outline-none resize-none"
                      />
                    )}
                  </div>
                </>
              )}

              {/* In-Cart Upsells */}
              {upsells.length > 0 && (
                <div className="pt-3 border-t border-ink/15">
                  <p className="font-display font-extrabold text-xs uppercase tracking-wider text-ink mb-2.5 flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-coral text-sm">auto_awesome</span>
                    Complete Your Playroom
                  </p>
                  <div className="space-y-2">
                    {upsells.map(up => (
                      <div
                        key={up.id || up.handle}
                        className="flex items-center gap-3 p-2.5 rounded-2xl bg-white border-2 border-ink/15 hover:border-ink transition-colors"
                      >
                        <img
                          src={up.thumbnail || up.images?.[0]}
                          alt={up.title}
                          className="w-12 h-12 rounded-xl object-cover border border-ink/15 shrink-0 bg-[#F4F1EA]"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-display font-bold text-xs text-ink truncate">{up.title}</p>
                          <p className="text-xs font-extrabold text-coral">{formatPrice(up.price)}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => addItem(up, 1)}
                          className="px-3 py-1.5 rounded-xl bg-pine hover:bg-holly border-2 border-ink font-display font-bold text-xs text-white shadow-[2px_2px_0px_#1E2A38] active:shadow-none active:translate-x-0.5 active:translate-y-0.5 transition-all shrink-0"
                        >
                          + Add
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-4 sm:p-5 border-t-2 border-ink bg-canvas space-y-3">
              <div className="flex justify-between items-center">
                <span className="font-bold text-ink text-base sm:text-lg">Subtotal</span>
                <span className="font-display font-black text-xl sm:text-2xl text-ink">{formatPrice(cartTotal)}</span>
              </div>

              <div className="flex flex-col gap-2">
                {cartItems.length > 0 && checkoutUrl ? (
                  <a
                    href={checkoutUrl}
                    className={`christmas-btn-glow w-full py-3.5 bg-holly hover:bg-pine text-white rounded-2xl font-display font-bold text-base sm:text-lg border-2 border-ink hover:translate-x-0.5 hover:translate-y-0.5 active:translate-x-1 active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2 ${loading ? 'opacity-50 pointer-events-none' : ''}`}
                  >
                    {loading ? 'Updating...' : 'Secure Checkout'} <span className="material-symbols-outlined text-xl">arrow_forward</span>
                  </a>
                ) : (
                  <button
                    disabled
                    className="w-full py-3.5 bg-ink/10 text-ink/40 rounded-2xl font-display font-bold text-base sm:text-lg border-2 border-ink/20 flex items-center justify-center"
                  >
                    Secure Checkout
                  </button>
                )}
              </div>

              <PaymentIcons className="pt-0.5" />
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
