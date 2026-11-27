import { ShoppingBag } from 'lucide-react';

interface FoodHeaderProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { href: '#categories', label: 'Categories' },
  { href: '#restaurants', label: 'Restaurants' },
  { href: '#menu', label: 'Menu' },
  { href: '#offers', label: 'Offers' },
  { href: '#order-form', label: 'Order' },
];

export function FoodHeader({ cartCount, onOpenCart }: FoodHeaderProps) {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-zinc-900 focus:text-white focus:rounded-lg focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-zinc-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
          <a
            href="#top"
            className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#E5483F] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5483F] rounded-sm"
          >
            Foodie
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-zinc-600 hover:text-[#E5483F] transition-colors whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open order cart with ${cartCount} items`}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#E5483F] hover:bg-[#C93830] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5483F]"
            >
              <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="tabular-nums">Cart ({cartCount})</span>
            </button>
          </div>
        </div>

        {/* Compact mobile navigation row */}
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-zinc-100 px-4 overflow-x-auto"
        >
          <div className="flex items-center gap-5 min-w-max py-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-medium text-zinc-600 hover:text-[#E5483F] whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      </header>
    </>
  );
}
