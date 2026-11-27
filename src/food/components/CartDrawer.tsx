import { useState } from 'react';
import { CheckCircle2, Minus, Plus, Trash2, X } from 'lucide-react';
import type { CartEntry, CartTotals } from '../foodData';

interface CartDrawerProps {
  isOpen: boolean;
  entries: CartEntry[];
  totals: CartTotals;
  activePromoCode: string | null;
  onClose: () => void;
  onUpdateQty: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onApplyPromo: (code: string | null) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  entries,
  totals,
  activePromoCode,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onApplyPromo,
  onClearCart,
}: CartDrawerProps) {
  const [promoInput, setPromoInput] = useState<string>(activePromoCode ?? '');
  const [confirmedOrderId, setConfirmedOrderId] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleApplyPromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = promoInput.trim().toUpperCase();
    onApplyPromo(cleaned || null);
  };

  const handlePlaceOrder = () => {
    if (entries.length === 0) return;
    const orderNum = `FD-${2040 + totals.itemCount * 7}`;
    setConfirmedOrderId(orderNum);
    onClearCart();
  };

  const handleClose = () => {
    setConfirmedOrderId(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-zinc-950/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Order Cart"
    >
      <div className="w-full max-w-md bg-white h-full flex flex-col border-l border-zinc-200 shadow-2xl">
        <div className="px-6 py-4 border-b border-zinc-200 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-zinc-900">Your Order Bag</h2>
            <p className="text-xs text-zinc-500 tabular-nums">
              {totals.itemCount} {totals.itemCount === 1 ? 'item' : 'items'} selected
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close order bag"
            className="p-2 text-zinc-500 hover:text-zinc-900 rounded-lg hover:bg-zinc-100 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {confirmedOrderId ? (
            <div className="py-10 text-center space-y-4">
              <CheckCircle2
                className="w-12 h-12 text-emerald-600 mx-auto"
                aria-hidden="true"
              />
              <h3 className="text-xl font-bold text-zinc-900">
                Order #{confirmedOrderId} Confirmed
              </h3>
              <p className="text-sm text-zinc-600 max-w-xs mx-auto leading-relaxed">
                Your fresh meal is being prepared now. Estimated delivery time is 25–30 minutes.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-[#E5483F] hover:bg-[#C93830] rounded-lg transition-colors cursor-pointer"
              >
                Continue Browsing
              </button>
            </div>
          ) : entries.length === 0 ? (
            <div className="py-12 text-center space-y-3">
              <p className="text-base font-semibold text-zinc-900">
                Your order bag is empty
              </p>
              <p className="text-sm text-zinc-600 max-w-xs mx-auto">
                Add signature dishes from the Popular Menu section to calculate live discounts and delivery.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-2 px-4 py-2 text-sm font-semibold text-[#E5483F] hover:underline cursor-pointer"
              >
                Browse Menu Items
              </button>
            </div>
          ) : (
            <>
              <ul className="divide-y divide-zinc-200">
                {entries.map(({ item, quantity }) => (
                  <li key={item.id} className="py-4 first:pt-0 flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-xs text-zinc-500">{item.restaurantName}</p>
                      <p className="text-sm font-semibold text-zinc-900">{item.name}</p>
                      <p className="text-sm font-mono tabular-nums text-zinc-700 mt-1">
                        ₹{item.price * quantity}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <div className="inline-flex items-center border border-zinc-200 rounded-lg">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="p-1.5 text-zinc-600 hover:text-zinc-900 cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <span className="px-2.5 text-xs font-mono font-semibold tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="p-1.5 text-zinc-600 hover:text-zinc-900 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="p-1.5 text-zinc-400 hover:text-red-600 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              <form onSubmit={handleApplyPromoSubmit} className="pt-4 border-t border-zinc-200 space-y-2">
                <label htmlFor="cart-promo-input" className="block text-xs font-semibold text-zinc-700">
                  Promo Code (Try WELCOME30 or FRIDAY15)
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="cart-promo-input"
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Enter promo code"
                    className="flex-1 px-3 py-2 text-sm font-mono uppercase border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E5483F]"
                  />
                  <button
                    type="submit"
                    className="px-3.5 py-2 text-sm font-semibold text-zinc-800 bg-zinc-100 hover:bg-zinc-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {activePromoCode && (
                  <p className="text-xs text-emerald-700">
                    Active code: <strong className="font-mono">{activePromoCode}</strong>
                    {totals.discount > 0 ? ` (Saved ₹${totals.discount})` : ' (Minimum order applies)'}
                  </p>
                )}
              </form>
            </>
          )}
        </div>

        {entries.length > 0 && !confirmedOrderId && (
          <div className="p-6 border-t border-zinc-200 bg-zinc-50 space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-zinc-600">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums">₹{totals.subtotal}</span>
              </div>
              {totals.discount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Promo Discount</span>
                  <span className="font-mono tabular-nums">-₹{totals.discount}</span>
                </div>
              )}
              <div className="flex justify-between text-zinc-600">
                <span>Delivery Fee</span>
                <span className="font-mono tabular-nums">
                  {totals.deliveryFee === 0 ? 'FREE' : `₹${totals.deliveryFee}`}
                </span>
              </div>
              <div className="flex justify-between text-base font-bold text-zinc-900 pt-2 border-t border-zinc-200">
                <span>Total (Cash / UPI on Delivery)</span>
                <span className="font-mono tabular-nums">₹{totals.total}</span>
              </div>
            </div>

            {!totals.freeDeliveryQualified && (
              <p className="text-xs text-zinc-500 tabular-nums">
                Add ₹{Math.max(0, 499 - totals.subtotal)} more to unlock free delivery.
              </p>
            )}

            <button
              type="button"
              onClick={handlePlaceOrder}
              className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#E5483F] hover:bg-[#C93830] rounded-lg transition-colors cursor-pointer"
            >
              Place Order · ₹{totals.total}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
